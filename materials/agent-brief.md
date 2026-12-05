# Agent brief - shared by every fan-out page of learn-hiring-data-team-with-phoebe

You are writing ONE static HTML session page. No servers, no npm. **If your target file already
exists on disk, do not write it; report that and stop.** Write the file, return its path and one
line of coverage. No HTML in your reply.

## Read first, in this order

1. The template page. Copy its structure, classes, SVG grammar and quiz markup EXACTLY, including
   how many options each question has (4):
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-hiring-data-team-with-phoebe/courses/01-the-first-hire-decides-the-next-five.html`
   For rhythm and the bench's exact printed numbers, also skim the bench page:
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-hiring-data-team-with-phoebe/courses/04-the-interview-loop-lab.html`
2. The source map: every verified number, its evidence tier, per-session coverage, the seams. Use
   ONLY its numbers; never invent a statistic; if a fact is missing, teach the uncertainty.
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-hiring-data-team-with-phoebe/materials/official-course-map.md`
3. The stylesheet `:root` block (first 30 lines) for the palette tokens:
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-hiring-data-team-with-phoebe/assets/style.css`

## Page skeleton (keep every component)

toolbar (crumb EXACTLY "learn-hiring-data-team-with-phoebe / Session N of 6", #toggle-all,
#zoom-toggle) · masthead (eyebrow "Learn Hiring &amp; Building a Data Team with Phoebe · Session N
of 6", h1 with one `<span class="accent">`, .sub, .chip-row with the level chip (🟢 Foundations for
2, 🟡 Core for 3, 🟠 Stretch for 5, 🔴 Capstone for 6), the two audience chips and the 45 min chip
exactly as on page 1, .agenda a1-a4) · main.wrap · section#intro (Part 0: kicker, .lede, .legend
pills, .callout.win "★ What you walk out with tonight") · 3 Parts, each `section.section#part-N`
with section-kicker (klabel "Part N · covers ...", h2, `.tag.concept "5 min live"`), a `.lede`, ONE
figure, `details.card` accordions (summary: `.mode.live` or `.mode.self`, title, `.mini`, `.caret
▶`), at least one `.callout.example` with `span.ex-pill` "Real world" per Part · section#demo-1
Build-along (kicker `.tag.demo "★ 22 min · everyone builds"`, .lede, ONE figure, `.steps > .step`,
with `.prompt-box.good` carrying a `span.label` on the steps that produce an artifact; the LAST
step writes "Fairlight's hiring plan, section N" in a prompt-box) · optional `.scorecard` exactly as
on page 1 · `.callout.tip` · section#exercise Homework (ol, 4 items) · section#quiz (3 x `.quiz-q
data-answer="0-based"`, `p.qtext`, 4 `button.qopt` "A · ...", `p.qwhy`; one `p.quiz-score` after the
last; vary the correct letter) · section#official, h2 EXACTLY "What this session teaches, and where
it came from", `.covered > .covered-row` (pill solid ✓ / light ◐ + name + note), then the `.mono`
line EXACTLY "Every fact on this page, and its verification tier, is recorded in the course's source
map." · section.cheat#cheatsheet (h3 "Session N cheat sheet <span>· pin this</span>", .grid-2 of
six .cheat-item) · `.callout.next` with `.nx-pill` "Next session" · footer.pagefoot ·
`<script src="../assets/app.js?v=1"></script>`.

Head: the template's social meta block with this page's own title/description/url;
`<title>Session N · <Title> - learn hiring data team with phoebe</title>`;
`<link rel="stylesheet" href="../assets/style.css?v=1">`. Nothing else external.

First `details.card` in the FIRST Part is `open`; no other. Sentence case headings. Warm
practitioner voice, concrete, never dry. Inside prompt-boxes escape `&` `<` `>`. 450 to 650 lines
is guidance about depth, never a target: never collapse whitespace, dissolve a list into a
paragraph, or drop a component to fit.

## Hard rules (a violation is rework)

- NEVER an em dash or en dash, anywhere (prose, code, aria-labels, comments). Hyphen only.
- No meta text: never "this course", "in this course", "the course teaches", "banned here". State
  the professional norm directly with its reason. The two exact estate phrases above are the only
  self-references; "session 5" cross-references are fine.
- Attribution "by Phoebe Fu". Never "built with" a tool.
- Every number comes from the map or is labelled constructed. For constructed data print "your
  numbers will differ", never invented outputs as if run. Bench numbers: quote ONLY the strings in
  the map's "Bench canon" table (e.g. 0.73 / 0.57, 41.0 hours per hire, 328.0 for 8 hires).
- Contested or missing evidence: teach the disagreement; never resolve what the literature has not.
  Practitioner blog posts are OPINION and the page says so.
- Citations in the exact form of the map's appendix; anything marked REPORTED says "reported" on
  the page (Gaucher et al. 2011, Taylor and Small 2002, Huffcutt and Roth 1998, re:Work's internal
  Google numbers, Oh/Le/Roth and Ones/Viswesvaran).
- NEVER "lottery" or "lotteries"; say the mechanism. NEVER a cross mark of any kind (✗ ✘ ✕ ❌ ×):
  label a wrong way in words ("before", "the tool list"). Ticks ✓ only in the covered pills.
- Default to the English word. No Chinese terms.
- Light surfaces only: no dark panels except a small deep-rosewood box with white text as page 1
  does (#4E2B2B fill, `.PW` white text) for the ONE answer box at most.
- No legal claims. Where employment law touches the topic (job ads, references, offers, background
  checks) one card says it differs by country and to get local HR or legal advice.
- Titles, widget ids and class names must not collide with siblings: never use the titles "The team
  shape", "Role definition and the job description", "Structured interviews and calibration", "The
  scorecard to demand", "The offer ladder"; never use ids or classes starting `hdt-` (the bench owns
  them).
- Running case: "Constructed Fairlight example" label on every figure and prompt-box that shows
  Fairlight data. People: Tom, the head of data; the analyst. Never a real company's interview
  process quoted as if from the inside. Never Phoebe's own work, employers or clients.

## Figure grammar (hand-drawn, every figure)

Palette, ONLY these hexes (no invented greys): ink #2B1A1A · muted #6A5352 · accent #774746 ·
deep #4E2B2B · mid #94585A · soft #E0C2C1 · tint #F8EEED · faint #D8C5C3 · hairline #ECDFDD ·
gold contrast fill #E6C36A (ink text only on it, never accent or muted text) · gold tint #FBF3DE ·
gold ink #77560F · `#FFFFFF` · universal reds `#991B1B` `#FEF2F2` `#FCA5A5` only for a wrong-way
panel.

- `<figure class="zoomable">` > `<svg viewBox="0 0 880 H" xmlns="http://www.w3.org/2000/svg"
  role="img" aria-label="the data, not the shape">` > `<defs>` + `<style>` + content, then
  `<figcaption>🔍 Click to zoom - takeaway</figcaption>`. Grow H, never W.
- Prefix unique per figure, used for every class and id: s<session><letter>, e.g. s2a, s2b, s2c,
  s2d (the build-along figure is the 4th letter).
- `<defs>` holds with the figure prefix P: a wobble filter `id="PSk"` (`feTurbulence
  type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="<int>"` + `feDisplacementMap
  scale="2.4" xChannelSelector="R" yChannelSelector="G"`, `x="-3%" y="-3%" width="106%"
  height="106%"`), a hachure pattern `id="PHc"` if used (7x7 userSpaceOnUse, rotate(-38), one
  #774746 line, opacity .5), an open arrowhead `id="PAr"` if used (path `M1 1 L9 5 L1 9`, fill none,
  ink stroke 1.6). ALL shapes sit inside ONE `<g filter="url(#PSk)" fill="none" stroke="#2B1A1A"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round">`; rects carry a tiny rotation
  (-4 to 4 degrees for hand-placed items, under 1 for panels). Fills: white, tint, the hachure for
  "the pile" or "the data", and the gold contrast ONLY for the one thing the figure is about. One
  doodle anchor per figure, simple strokes, never a mascot. Text classes: `.PH` 800 12px ink
  heading · `.PL` 600 12px ink label · `.PS` 400 11px muted · `.PB` 800 11px ink on gold · `.PV`
  800 16-20px deep value · `.PW` 800 12px white on deep fill · `.PA` 700 11px accent axis caption
  · `.PN` 400 12px muted note. Hand-stacked items must not overlap as painted rects (the gate flags
  a pile).
- ALL `<text>` outside any filtered group, sans stack (`Inter, sans-serif`), never below 10.5px.
  Text on the gold fill must be ink (#2B1A1A); text on tint/white may be ink, muted or accent.
- Fit: max chars ≈ (box width - 20) / 7 at 12px, 6.4px/char at 11px; full-width note under 110
  chars; 40px between neighbouring point labels; bottom note 22px below the last row, H clears it by
  8px. No line, arrow or curve may cross a label. When in doubt, shorten.
- Floor: one figure per Part plus one in the build-along. Draw the MECHANISM (who reports to whom
  and where requests queue; what a must-have does to the applicant pool; what an anchor changes in a
  rating; how a debrief cascade anchors on the first speaker; how eight hires depend on each other
  over 12 months), never a metaphor literally, never decoration.

## Voice and honesty

Every Part gets a real-world story from the map's sources (UK DDaT framework, dbt Labs, Bernhardsson,
Vaughan/dbt, Zaiss, re:Work, Levashina et al., the validity tables). Constructed cases say
"constructed" on the page: the Constructed Fairlight example. Practitioner posts are opinions; say
so. No salary figures, no legal claims, no named company's internal hiring process beyond what the
map quotes from re:Work.

## Cross-links (absolute URLs)

- Interview Prep (candidate side): https://phoebefu6.github.io/learn-interview-prep-with-phoebe/
- Performance Management ladders: https://phoebefu6.github.io/learn-performance-management-with-phoebe/courses/a3-ladders-and-levelling.html
- Performance Management onboarding: https://phoebefu6.github.io/learn-performance-management-with-phoebe/courses/b2-onboarding-ramp.html
- AI + HR, role and JD: https://phoebefu6.github.io/learn-ai-hr-with-phoebe/courses/b2-role-and-jd.html
- AI + HR, structured interviews: https://phoebefu6.github.io/learn-ai-hr-with-phoebe/courses/b5-structured-interviews.html
- AI + HR, offers: https://phoebefu6.github.io/learn-ai-hr-with-phoebe/courses/b6-offers-decision-record.html
- Leadership for AI, spans and layers: https://phoebefu6.github.io/learn-leadership-ai-with-phoebe/courses/03-spans-layers-junior-rung.html
- Leadership for AI, build buy reskill: https://phoebefu6.github.io/learn-leadership-ai-with-phoebe/courses/05-build-buy-reskill-wait.html
- Analytics Engineering, team shape: https://phoebefu6.github.io/learn-analytics-engineering-with-phoebe/courses/a5-team-shape.html
- Data PMO, headcount: https://phoebefu6.github.io/learn-data-pmo-with-phoebe/courses/a4-headcount-and-rr.html
- Hub: https://phoebefu6.github.io/learn-with-phoebe/
Pick the side out loud in one sentence when you link a sibling; never reteach its content.

## Footer chain and session titles

Footer left: "Session N of 6 · learn-hiring-data-team-with-phoebe · by Phoebe Fu &nbsp;·&nbsp; 📚 <a href="https://phoebefu6.github.io/learn-with-phoebe/">Learn with Phoebe ↗</a>"
Footer right: "<a href="PREV.html">← Prev: <title></a> &nbsp;·&nbsp; <a href="NEXT.html">Next: <title> →</a>" (session 6: "← Prev" and "<a href="../index.html">Course home</a>").

Session titles (exact; file names in brackets):
1. The first hire decides the next five (01-the-first-hire-decides-the-next-five.html)
2. Team shape: central, embedded or hub-and-spoke (02-central-embedded-or-hub-and-spoke.html)
3. A job description that filters before the interview (03-a-job-description-that-filters.html)
4. The bench: interview loop lab (04-the-interview-loop-lab.html)
5. Scorecards, calibration and bias (05-scorecards-calibration-and-bias.html)
6. The offer, the close and the first 90 days (06-the-offer-the-close-and-the-first-90-days.html)
