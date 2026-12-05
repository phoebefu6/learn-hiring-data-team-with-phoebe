/* Interview loop lab - learn-hiring-data-team-with-phoebe, by Phoebe Fu.
   HDT_ENGINE: the same maths, in the same order, as materials/hdt_reference.py.
   Composite validity of a unit-weighted composite: sum(v) / sqrt(sum of R over the chosen stages).
   Best-weighted (regression) multiple R: sqrt(v' R^-1 v).
   Bad-hire probability: bivariate-normal selection model (Taylor-Russell form), MODELLED.
   Validities: Schmidt & Hunter (1998) Table 1 and Sackett, Zhang, Berry & Lievens (2022) Table 3. */
(function (root) {
  "use strict";

  function erfcc(x) {
    var z = Math.abs(x), t = 1.0 / (1.0 + 0.5 * z);
    var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2.0 - r;
  }
  function ncdf(x) { return 0.5 * erfcc(-x / Math.sqrt(2.0)); }
  function npdf(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2.0 * Math.PI); }
  function ninv(p) {
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    var pl = 0.02425, q, r;
    if (p < pl) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    }
    if (p > 1 - pl) {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    }
    q = p - 0.5; r = q * q;
    return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q / (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
  }
  function bvnUpper(a, b, rho) {
    var lo = Math.max(a, -9.0), hi = 9.0, n = 4000, h = (hi - lo) / n;
    var s = Math.sqrt(1.0 - rho * rho), tot = 0.0;
    for (var i = 0; i <= n; i++) {
      var x = lo + i * h;
      var f = npdf(x) * (1.0 - ncdf((b - rho * x) / s));
      var w = (i === 0 || i === n) ? 1 : (i % 2 === 1 ? 4 : 2);
      tot += w * f;
    }
    return tot * h / 3.0;
  }
  function solve(A, v) {
    var n = v.length, M = [], i, j, k;
    for (i = 0; i < n; i++) { M.push(A[i].slice().concat([v[i]])); }
    for (k = 0; k < n; k++) {
      var p = k;
      for (i = k + 1; i < n; i++) { if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i; }
      var tmp = M[k]; M[k] = M[p]; M[p] = tmp;
      for (i = k + 1; i < n; i++) {
        var f = M[i][k] / M[k][k];
        for (j = k; j <= n; j++) M[i][j] -= f * M[k][j];
      }
    }
    var x = new Array(n);
    for (i = n - 1; i >= 0; i--) {
      var s = 0.0;
      for (j = i + 1; j < n; j++) s += M[i][j] * x[j];
      x[i] = (M[i][n] - s) / M[i][i];
    }
    return x;
  }

  function makeEngine(D) {
    var IDX = {}, ST = {};
    D.ids.forEach(function (s, i) { IDX[s] = i; });
    D.stages.forEach(function (s) { ST[s.id] = s; });

    function evaluate(sel, table, A, BR) {
      A = A || D.defaults.applicantsPerHire;
      BR = (BR === undefined || BR === null) ? D.defaults.baseRate : BR;
      var key = table === "sh1998" ? "v1998" : "v2022";
      var order = D.ids.filter(function (s) { return sel.indexOf(s) >= 0; });
      if (!order.length) return null;
      var v = order.map(function (s) { return ST[s][key]; });
      var R = order.map(function (a) { return order.map(function (b) { return D.R[IDX[a]][IDX[b]]; }); });
      var tot = 0.0;
      R.forEach(function (row) { var rs = 0.0; row.forEach(function (x) { rs += x; }); tot += rs; });
      var sv = 0.0; v.forEach(function (x) { sv += x; });
      var unit = sv / Math.sqrt(tot);
      var beta = solve(R, v), q = 0.0;
      for (var i = 0; i < v.length; i++) q += beta[i] * v[i];
      var reg = Math.sqrt(q);
      var entering = A, hours = 0.0;
      order.forEach(function (s) { hours += entering * ST[s].hours; entering *= ST[s].pass; });
      var SR = 1.0 / A, xc = ninv(1 - SR), yc = ninv(1 - BR);
      var success = bvnUpper(xc, yc, unit) / SR;
      var goodCut = 0.0;
      if (sel.indexOf("YE") >= 0) goodCut = A * (BR - bvnUpper(ninv(1 - ST.YE.pass), yc, ST.YE[key]));
      return { unitR: unit, regR: reg, hoursPerHire: hours, badHire: 1 - success, goodCut: goodCut };
    }

    var POOL = ["CA", "JK", "IN", "WS", "SI", "UI"];
    function combos(arr, n) {
      var out = [];
      (function rec(start, acc) {
        if (acc.length === n) { out.push(acc.slice()); return; }
        for (var i = start; i < arr.length; i++) { acc.push(arr[i]); rec(i + 1, acc); acc.pop(); }
      })(0, []);
      return out;
    }
    function round6(x) { return Math.round(x * 1e6) / 1e6; }
    function cmp(a, b) { /* python tuple compare: (unitR rounded, -hours, combo) */
      if (a[0] !== b[0]) return a[0] > b[0] ? 1 : -1;
      if (a[1] !== b[1]) return a[1] > b[1] ? 1 : -1;
      var sa = a[2].join(" "), sb = b[2].join(" ");
      for (var i = 0; i < Math.min(a[2].length, b[2].length); i++) {
        if (a[2][i] !== b[2][i]) return a[2][i] > b[2][i] ? 1 : -1;
      }
      return a[2].length === b[2].length ? 0 : (a[2].length > b[2].length ? 1 : -1);
    }
    function bestLoop(table, k, A, BR) {
      k = k || 3; var best = null;
      for (var n = 1; n <= k; n++) {
        combos(POOL, n).forEach(function (c) {
          var r = evaluate(c, table, A, BR);
          var cand = [round6(r.unitR), -r.hoursPerHire, c];
          if (best === null || cmp(cand, best) > 0) best = cand;
        });
      }
      return { stages: D.ids.filter(function (s) { return best[2].indexOf(s) >= 0; }), unitR: best[0], hoursPerHire: -best[1] };
    }

    var LADDER = [
      ["r1", "Unstructured chat only", ["UI"]],
      ["r2", "+ years-of-experience screen", ["YE", "UI"]],
      ["r3", "Structured interview", ["SI"]],
      ["r4", "+ work sample", ["SI", "WS"]],
      ["r5", "+ job knowledge test", ["SI", "WS", "JK"]],
      ["r6", "Fairlight final loop", ["JK", "WS", "SI", "RC"]],
      ["anti", "+ another unstructured round", ["UI", "U2"]]
    ];
    function ladder() {
      var out = { rungs: [], best: { sh1998: bestLoop("sh1998"), szbl2022: bestLoop("szbl2022") } };
      LADDER.forEach(function (r) {
        out.rungs.push({ id: r[0], label: r[1], stages: r[2], sh1998: evaluate(r[2], "sh1998"), szbl2022: evaluate(r[2], "szbl2022") });
      });
      return out;
    }
    return { evaluate: evaluate, bestLoop: bestLoop, ladder: ladder, LADDER: LADDER, ST: ST, ncdf: ncdf, ninv: ninv, bvnUpper: bvnUpper };
  }

  root.HDT_MAKE_ENGINE = makeEngine;
  if (root.HDT_DATA) root.HDT_ENGINE = makeEngine(root.HDT_DATA);

  /* ---------------- widget (browser only) ---------------- */
  if (typeof document === "undefined") return;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function f2(x) { return x.toFixed(2); }
  function pct(x) { return (x * 100).toFixed(1) + "%"; }
  function hrs(x) { return x.toFixed(1); }

  function mount(host) {
    var D = root.HDT_DATA, E = root.HDT_ENGINE;
    var state = { sel: ["JK", "WS", "SI", "RC"], A: D.defaults.applicantsPerHire, BR: D.defaults.baseRate, rung: "r6" };
    host.innerHTML = "";
    host.className = "hdt-bench";

    var head = el("div", "hdt-head");
    head.appendChild(el("h4", null, "Interview loop lab"));
    head.appendChild(el("p", "hdt-rail", "Computed live in your browser from two published validity tables. Validities are population-level averages across many studies: they say nothing certain about any one candidate. The interpredictor correlations marked assumed, the hours, the pass rates and the bad-hire model are MODELLED, and labelled where they appear."));
    host.appendChild(head);

    var presets = el("div", "hdt-presets");
    var btns = {};
    E.LADDER.forEach(function (r) {
      var b = el("button", "hdt-preset" + (r[0] === "anti" ? " hdt-trap" : ""), (r[0] === "anti" ? "Anti-lever: " : "") + r[1]);
      b.type = "button";
      b.setAttribute("data-rung", r[0]);
      b.addEventListener("click", function () { setRung(r[0]); });
      btns[r[0]] = b; presets.appendChild(b);
    });
    host.appendChild(el("p", "hdt-note", "Ladder: start at the top-left and walk right. The dashed buttons make the loop worse on purpose."));
    host.appendChild(presets);

    var grid = el("div", "hdt-stages");
    var checks = {};
    var thead = el("div", "hdt-srow hdt-shead");
    ["Stage", "S&H 1998", "Sackett 2022", "Hours each", "Pass rate"].forEach(function (t) { thead.appendChild(el("span", null, t)); });
    grid.appendChild(thead);
    D.stages.forEach(function (s) {
      var row = el("label", "hdt-srow");
      var name = el("span", "hdt-sname");
      var cb = el("input"); cb.type = "checkbox"; cb.setAttribute("data-stage", s.id);
      cb.addEventListener("change", function () {
        var i = state.sel.indexOf(s.id);
        if (cb.checked && i < 0) state.sel.push(s.id);
        if (!cb.checked && i >= 0) state.sel.splice(i, 1);
        state.rung = null; render();
      });
      checks[s.id] = cb;
      name.appendChild(cb);
      name.appendChild(el("span", null, s.label));
      if (s.id === "TH") name.appendChild(el("em", "hdt-flag", "assumed: no meta-analysis"));
      if (s.id === "RC") name.appendChild(el("em", "hdt-flag", "no 2022 estimate: 1998 value carried"));
      row.appendChild(name);
      row.appendChild(el("span", "hdt-v", f2(s.v1998)));
      row.appendChild(el("span", "hdt-v", f2(s.v2022)));
      row.appendChild(el("span", "hdt-v", s.hours.toFixed(2) + " h"));
      row.appendChild(el("span", "hdt-v", Math.round(s.pass * 100) + "%"));
      grid.appendChild(row);
    });
    host.appendChild(grid);

    var form = el("div", "hdt-form");
    function sel(label, opts, key) {
      var w = el("label", "hdt-field", label);
      var s = el("select");
      opts.forEach(function (o) { var op = el("option", null, o[1]); op.value = String(o[0]); s.appendChild(op); });
      s.value = String(state[key]);
      s.addEventListener("change", function () { state[key] = parseFloat(s.value); render(); });
      w.appendChild(s); return w;
    }
    form.appendChild(sel("Candidates entering the loop per hire (sets the selection ratio)", [[10, "10 (1 in 10 hired)"], [20, "20 (1 in 20 hired)"], [40, "40 (1 in 40 hired)"]], "A"));
    form.appendChild(sel("Base rate: share of those candidates who would succeed in the job", [[0.3, "30%"], [0.5, "50%"], [0.7, "70%"]], "BR"));
    host.appendChild(form);

    var out = el("div", "hdt-out");
    host.appendChild(out);
    var foot = el("p", "hdt-foot", "Composite validity = sum of stage validities / square root of the sum of their correlation matrix (equal weights, the way a panel adds scores). Best-weighted R = square root of v'R⁻¹v (regression weights, a ceiling). Correlations with cognitive ability are published (Schmidt & Hunter 1998, Table 1 notes); every other pair is ASSUMED: shared cognitive loading plus a stated overlap, because the updated matrix (Sackett et al. 2023) is not published. Bad-hire probability assumes test scores and job success follow a bivariate normal and the top 1 in N are hired: MODELLED. Hours and pass rates are a constructed Fairlight example, your numbers will differ.");
    host.appendChild(foot);

    function card(table, title, r, best) {
      var c = el("div", "hdt-card");
      c.setAttribute("data-table", table);
      c.appendChild(el("p", "hdt-ctitle", title));
      var big = el("p", "hdt-big");
      var b = el("b", "hdt-unit", f2(r.unitR)); big.appendChild(b);
      big.appendChild(el("span", null, "composite validity"));
      c.appendChild(big);
      var ul = el("ul", "hdt-list");
      var li1 = el("li"); li1.appendChild(el("b", "hdt-reg", f2(r.regR))); li1.appendChild(document.createTextNode(" best-weighted R")); ul.appendChild(li1);
      var li2 = el("li"); li2.appendChild(el("b", "hdt-bad", pct(r.badHire))); li2.appendChild(document.createTextNode(" of hires expected to fail (modelled)")); ul.appendChild(li2);
      c.appendChild(ul);
      var bl = el("p", "hdt-best");
      bl.appendChild(el("span", "hdt-clabel", "Best 3-stage loop on this table"));
      bl.appendChild(document.createTextNode(best.stages.map(function (s) { return E.ST[s].label; }).join(" + ") + " (" + f2(best.unitR) + ")"));
      c.appendChild(bl);
      return c;
    }

    function render() {
      D.stages.forEach(function (s) { checks[s.id].checked = state.sel.indexOf(s.id) >= 0; });
      Object.keys(btns).forEach(function (k) { btns[k].classList.toggle("is-on", state.rung === k); });
      out.innerHTML = "";
      if (!state.sel.length) { out.appendChild(el("p", "hdt-empty", "Pick at least one stage.")); return; }
      var r98 = E.evaluate(state.sel, "sh1998", state.A, state.BR);
      var r22 = E.evaluate(state.sel, "szbl2022", state.A, state.BR);
      var b98 = E.bestLoop("sh1998", 3, state.A, state.BR), b22 = E.bestLoop("szbl2022", 3, state.A, state.BR);
      var cards = el("div", "hdt-cards");
      cards.appendChild(card("sh1998", "Schmidt & Hunter 1998 (Table 1)", r98, b98));
      cards.appendChild(card("szbl2022", "Sackett et al. 2022 (Table 3)", r22, b22));
      out.appendChild(cards);
      var shared = el("div", "hdt-shared");
      var p1 = el("p", "hdt-pill"); p1.appendChild(el("b", "hdt-hours", hrs(r98.hoursPerHire))); p1.appendChild(document.createTextNode(" interviewer hours per hire")); shared.appendChild(p1);
      var p2 = el("p", "hdt-pill"); p2.appendChild(el("b", "hdt-hours8", hrs(r98.hoursPerHire * D.defaults.hires))); p2.appendChild(document.createTextNode(" hours for Fairlight's 8 hires")); shared.appendChild(p2);
      if (state.sel.indexOf("YE") >= 0) {
        var p3 = el("p", "hdt-pill is-warn");
        p3.appendChild(el("b", "hdt-cut", r22.goodCut.toFixed(1)));
        p3.appendChild(document.createTextNode(" would-be good candidates per hire cut by the years screen before anyone met them (Sackett 2022 value; " + r98.goodCut.toFixed(1) + " on the 1998 value)"));
        shared.appendChild(p3);
      }
      out.appendChild(shared);
      host.setAttribute("data-unit-1998", f2(r98.unitR));
      host.setAttribute("data-unit-2022", f2(r22.unitR));
    }

    function setRung(id) {
      var r = E.LADDER.filter(function (x) { return x[0] === id; })[0];
      if (!r) return;
      state.sel = r[2].slice(); state.A = D.defaults.applicantsPerHire; state.BR = D.defaults.baseRate; state.rung = id;
      form.querySelectorAll("select")[0].value = String(state.A);
      form.querySelectorAll("select")[1].value = String(state.BR);
      render();
    }

    root.HDT_BENCH = {
      setRung: setRung,
      setStages: function (arr) { state.sel = arr.slice(); state.rung = null; render(); },
      read: function () {
        return { sel: state.sel.slice(), sh1998: E.evaluate(state.sel, "sh1998", state.A, state.BR), szbl2022: E.evaluate(state.sel, "szbl2022", state.A, state.BR) };
      }
    };
    setRung("r1");
  }

  function boot() {
    var host = document.getElementById("hdt-lab");
    if (host && root.HDT_ENGINE) mount(host);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : this);
