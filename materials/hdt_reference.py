"""Python reference for the interview loop lab. Same maths, same order of operations as
assets/hdt-live.js (HDT_ENGINE). Prints the ladder as JSON for compare-ladder.py.
Run: python3 materials/hdt_reference.py > /tmp/py.json"""
import json, math, os, sys
from itertools import combinations

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "hdt_data.json")))

def erfcc(x):  # Numerical Recipes erfc, fractional error < 1.2e-7
    z = abs(x); t = 1.0 / (1.0 + 0.5 * z)
    r = t * math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))))
    return r if x >= 0 else 2.0 - r

def ncdf(x): return 0.5 * erfcc(-x / math.sqrt(2.0))
def npdf(x): return math.exp(-0.5 * x * x) / math.sqrt(2.0 * math.pi)

def ninv(p):  # Acklam
    a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00]
    b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01]
    c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00]
    d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00]
    pl = 0.02425
    if p < pl:
        q = math.sqrt(-2 * math.log(p))
        return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)
    if p > 1 - pl:
        q = math.sqrt(-2 * math.log(1 - p))
        return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)
    q = p - 0.5; r = q * q
    return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q / (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1)

def bvn_upper(a, b, rho):
    """P(X > a, Y > b) for standard bivariate normal, Simpson's rule on x in [a, 9]."""
    lo = max(a, -9.0); hi = 9.0; n = 4000; h = (hi - lo) / n
    s = math.sqrt(1.0 - rho * rho); tot = 0.0
    for i in range(n + 1):
        x = lo + i * h
        f = npdf(x) * (1.0 - ncdf((b - rho * x) / s))
        w = 1 if (i == 0 or i == n) else (4 if i % 2 == 1 else 2)
        tot += w * f
    return tot * h / 3.0

def solve(A, v):  # Gaussian elimination, partial pivoting
    n = len(v); M = [row[:] + [v[i]] for i, row in enumerate(A)]
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k]))
        M[k], M[p] = M[p], M[k]
        for i in range(k + 1, n):
            f = M[i][k] / M[k][k]
            for j in range(k, n + 1): M[i][j] -= f * M[k][j]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j] for j in range(i + 1, n))) / M[i][i]
    return x

IDX = {s: i for i, s in enumerate(D["ids"])}
ST = {s["id"]: s for s in D["stages"]}

def evaluate(sel, table, A=None, BR=None):
    A = A or D["defaults"]["applicantsPerHire"]; BR = BR if BR is not None else D["defaults"]["baseRate"]
    key = "v1998" if table == "sh1998" else "v2022"
    order = [s for s in D["ids"] if s in sel]
    v = [ST[s][key] for s in order]
    R = [[D["R"][IDX[a]][IDX[b]] for b in order] for a in order]
    tot = sum(sum(r) for r in R)
    unit = sum(v) / math.sqrt(tot)
    beta = solve(R, v)
    reg = math.sqrt(sum(beta[i] * v[i] for i in range(len(v))))
    entering = float(A); hours = 0.0
    for s in order:
        hours += entering * ST[s]["hours"]; entering *= ST[s]["pass"]
    SR = 1.0 / A; xc = ninv(1 - SR); yc = ninv(1 - BR)
    success = bvn_upper(xc, yc, unit) / SR
    good_cut = 0.0
    if "YE" in sel:
        good_cut = A * (BR - bvn_upper(ninv(1 - ST["YE"]["pass"]), yc, ST["YE"][key]))
    return {"unitR": unit, "regR": reg, "hoursPerHire": hours, "badHire": 1 - success, "goodCut": good_cut}

# Best-loop search uses only stages with a published value in BOTH tables (no take-home, no
# reference check, no experience screen, no duplicate round).
POOL = ["CA", "JK", "IN", "WS", "SI", "UI"]
def best_loop(table, k=3):
    best = None
    for n in range(1, k + 1):
        for c in combinations(POOL, n):
            r = evaluate(set(c), table)
            cand = (round(r["unitR"], 6), -r["hoursPerHire"], c)
            if best is None or cand > best: best = cand
    return {"stages": [s for s in D["ids"] if s in best[2]], "unitR": best[0], "hoursPerHire": -best[1]}

LADDER = [
    ("r1", "Unstructured chat only", ["UI"]),
    ("r2", "+ years-of-experience screen", ["YE", "UI"]),
    ("r3", "Structured interview", ["SI"]),
    ("r4", "+ work sample", ["SI", "WS"]),
    ("r5", "+ job knowledge test", ["SI", "WS", "JK"]),
    ("r6", "Fairlight final loop", ["JK", "WS", "SI", "RC"]),
    ("anti", "+ another unstructured round", ["UI", "U2"]),
]

def ladder():
    out = {"rungs": [], "best": {t: best_loop(t) for t in ("sh1998", "szbl2022")}}
    for rid, label, sel in LADDER:
        row = {"id": rid, "label": label, "stages": sel}
        for t in ("sh1998", "szbl2022"): row[t] = evaluate(set(sel), t)
        out["rungs"].append(row)
    return out

if __name__ == "__main__":
    print(json.dumps(ladder(), indent=1))
