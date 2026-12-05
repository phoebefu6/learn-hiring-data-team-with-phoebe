# Source map - learn-hiring-data-team-with-phoebe (Hiring & Building a Data Team)

Internal build document. Never link it from an audience page. Built 2026-12-05 by the course lead.
Evidence tiers: **READ** = read at source by the lead on 2026-12-05 (PDF text or the page itself);
**REPORTED** = read only through a secondary summary, say "reported" on the page; **ASSUMED** =
a modelling choice of this bench, say "assumed" on the page; **CONSTRUCTED** = the Fairlight case.

## Running case (CONSTRUCTED, label "Constructed Fairlight example" every time)

Fairlight Mutual: a constructed mid-size insurer. Today: one analyst (call them the analyst, no
name needed; if a name is used it is "Priya, the analyst"), a new head of data ("Tom, the head of
data"), budget for 8 hires in 12 months. Running artifact: **Fairlight's hiring plan**, one section
per session: (1) first-hire decision, (2) team shape for year one, (3) one job description that
filters, (4) the interview loop scored on the bench, (5) a scorecard and calibration rules,
(6) the 8-hire plan with offers and a 90-day outline. Constructed pain points to use: the analyst
spends most of the week pulling CSV extracts from the policy admin system and the claims system;
three business units (claims, underwriting, marketing) each want "their own analyst"; the CFO
wants a pricing model this year. Never Phoebe's own employers, clients or hiring.
Constructed numbers (session 1 sets them, every page reuses them): the analyst works a 40-hour week
and spends 24 of those hours pulling and cleaning CSV extracts; 2 source systems (policy admin,
claims) plus a marketing CRM; 5 open asks: (1) claims weekly dashboard, (2) underwriting loss ratio
by segment, (3) marketing campaign results, (4) the CFO's pricing model, (5) quarterly regulator
returns. No warehouse exists. Session 1 decision: first hire = a data engineer who can also build
the first modelled tables (generalist lean). Year-one shape (session 2): hub-and-spoke, everyone
reporting to Tom, analysts sitting with claims and underwriting. Session 4 loop = r6 (job knowledge
test, work sample, structured interview, reference check).

## Per-session coverage

| # | Title | File | Owns | Main sources |
|---|---|---|---|---|
| 1 | The first hire decides the next five | 01-the-first-hire-decides-the-next-five.html | dependency chain, five roles and what each unblocks, generalist vs specialist first | UK DDaT role framework; dbt "What is analytics engineering?"; Bernhardsson 2021 |
| 2 | Team shape: central, embedded or hub-and-spoke | 02-central-embedded-or-hub-and-spoke.html | three shapes, reporting lines, the disagreement | Bernhardsson 2021; Vaughan/dbt 2024; Zaiss 2025 |
| 3 | A job description that filters before the interview | 03-a-job-description-that-filters.html | outcomes over tool lists, must vs nice, level signals, wording | UK DDaT level descriptions; Gaucher et al. 2011 (REPORTED) |
| 4 | The bench: interview loop lab | 04-the-interview-loop-lab.html | composite validity, hours per hire, bad-hire model, two tables | S&H 1998 T1; Sackett 2022 T3; Sackett 2023 IOP |
| 5 | Scorecards, calibration and bias | 05-scorecards-calibration-and-bias.html | 15 components of structure, anchored scales, independent scoring, calibration, halo/similarity | Campion et al. 1997 via Levashina et al. 2014 (READ); Taylor & Small 2002 via Levashina (REPORTED); re:Work |
| 6 | The offer, the close and the first 90 days | 06-the-offer-the-close-and-the-first-90-days.html | offer components, references, close, 90-day outline, capstone | S&H 1998 / Sackett 2022 on references; practitioner practice (labelled) |

## Verified facts

### Validity tables (READ)

Schmidt, F. L., & Hunter, J. E. (1998), Psychological Bulletin 124(2), 262-274, **Table 1**
(validity for overall job performance; corrected for criterion unreliability and range restriction):
GMA (cognitive ability) tests .51 (medium-complexity jobs, said to cover 62% of US jobs; .58
professional-managerial, .56 high-complexity technical); work sample tests .54; integrity tests .41;
conscientiousness tests .31; structured employment interviews .51; unstructured interviews .38;
job knowledge tests .48; job tryout .44; peer ratings .49; reference checks .26; job experience
(years) .18; biodata .35; assessment centers .37; years of education .10; interests .10;
graphology .02; age -.01. Multiple R with GMA: + work sample .63, + integrity .65, + structured
interview .63, + unstructured .55, + job knowledge .58, + reference checks .57, + experience .54.
Correlations with GMA used (Table 1 notes): work sample .38, structured interview .30,
unstructured interview .38, job knowledge .48, integrity 0, conscientiousness 0, reference checks
0 ("in the absence of any data"), job experience 0, biodata .50, assessment centers .50.

Sackett, P. R., Zhang, C., Berry, C. M., & Lievens, F. (2022), Journal of Applied Psychology
107(11), 2040-2068, **Table 3** (operational validity rho; SD rho; lower 80% credibility value):
structured interviews .42 (SD .19, lower CV .18) - ranked first; job knowledge .40 (.13, .23);
empirically keyed biodata .38; work samples .33 (.09, .21); cognitive ability .31 (.14, .13);
integrity .31 (.20, .05); assessment centers .29; conscientiousness overall .19; unstructured
interviews .19 (.16, -.01); job experience (years) .07 (.11, -.07). Excluded for insufficient
information: reference checks, years of education, peer ratings, job tryout, graphology, age.
p. 2: repeats the S&H correlations with ability (work samples .38, structured .30, unstructured
.38, job knowledge .48, biodata .50, assessment centers .50); Roth et al. (2011) matrix: "The
highest range restriction-corrected correlation among these measures is .37."
Core argument: range-restriction corrections in earlier meta-analyses were applied uniformly,
including to concurrent studies, and "generally resulted in substantial overcorrections".

Sackett, Zhang, Berry & Lievens (2023), "Revisiting the design of selection systems in light of
new findings regarding the validity of widely used predictors", Industrial and Organizational
Psychology 16(3), 283-300 (READ): drops vs 1998 "quite substantial (e.g., .21 lower for work sample
tests, .20 lower for cognitive ability, .19 lower for unstructured interviews)"; "Structured
interviews emerged as the predictor with the highest mean validity." Griebe et al. (2022): 113
21st-century studies, cognitive ability mean observed validity .16, corrected .23, which drops it
"from 5th to 12th". Composites: mean validity across all combinations of 1-5 predictors .51 on the
prior values vs .47 on the revised values; six-predictor regression composite .66 (old) vs .61
(new); giving ability zero weight costs .20 on old values, .05 on new. Their updated
interpredictor matrix is "available upon request" (not published). Reply to Oh, Le and Roth: they
agree range restriction can matter in concurrent studies when the incumbent selection tool
correlates above .70 with the predictor and the selection ratio is .10 or lower, but call it
implausible that meta-analyses are populated by such studies.

The disagreement (teach it, never resolve it): Oh, Le & Roth (2023, JAP 108(8)) argue Sackett et al.
underestimate range restriction (REPORTED via Sackett 2023 reply text, READ, and the
learn-interview-prep map); Ones & Viswesvaran (2023, IOP 16) disagree that cognitive ability's
operational validity "is much lower than previously reported" (REPORTED via learn-interview-prep
research notes). Sackett et al. stand by the overcorrection argument.

### Interview structure (READ via Levashina et al. 2014)

Levashina, J., Hartwell, C. J., Morgeson, F. P., & Campion, M. A. (2014). The structured employment
interview: Narrative and quantitative review of the research literature. Personnel Psychology 67,
241-293 (READ, full PDF). Campion, Palmer & Campion (1997, Personnel Psychology 50(3)) definition
of structure quoted there: "any enhancement of the interview that is intended to increase
psychometric properties by increasing standardization or otherwise assisting the interviewer in
determining what questions to ask or how to evaluate responses" (p. 656). 15 components, content
(7): job analysis; same questions; limit prompting; better question types; longer interview / more
questions; control ancillary information; no questions from applicant until after. Evaluation (8):
rate each answer or multiple scales; anchored rating scales; detailed notes; multiple interviewers;
same interviewer(s) across applicants; no discussion between interviews; interviewer training;
statistical rather than clinical prediction. Tier for Campion 1997 itself: READ-AS-QUOTED (the
original PDF was not readable; the list and quote come from Levashina et al.). 30 SMEs confirmed
14 of 15 placements. Taylor & Small (2002) via Levashina: anchored rating scales validity .35 and
interrater reliability .77 vs .26 and .73 without (REPORTED). Huffcutt & Roth (1998) via
Levashina: high-structure interviews smaller group differences than low-structure (d .23 vs .32)
(REPORTED). Small or no effects of race and gender similarity in structured interviews (REPORTED).

### Google re:Work (READ, page updated March 2026)

"A guide to structured interviewing for better hiring practices": four components - vetted,
role-relevant questions; recording comprehensive feedback; "Scoring with standardized rubrics";
interviewer training and calibration. Question types: behavioral ("Tell me about a time...") and
hypothetical ("What would you do if...?"). Rubrics describe outstanding, solid, borderline and
poor answers. Google internal research as stated by the page (REPORTED, company's own data): about
40 minutes saved per interview with pre-made questions and rubrics; rejected candidates who had a
structured interview were 35% happier. The page does not cover independent scoring or debriefs.

### Roles (READ)

UK Government Digital and Data profession capability framework (understand-digital-data-roles-
skills.service.gov.uk): data analyst "collects, manages, explores and shares data to support
organisational objectives and deliver business impact" (levels: associate data analyst, data
analyst, senior data analyst - "leads data analysis in a team or across an area", principal data
analyst); analytics engineer "transforms data relevant to the organisation into structures that
enable analysis and decision-making" (trainee, analytics engineer, senior, lead, head); data
engineer "develops and constructs data products and services, and integrates them into systems
and business processes" (data engineer, senior, lead, head); data science "a broad and
fast-moving field spanning maths, statistics, software engineering and communications"; machine
learning engineer "develops, assures and maintains machine learning models" so they can be used in
products and services (framework lists senior and lead levels only).
Level lines added by the session 3 build, each checked live 2026-12-05 on the same framework
pages (READ): data analyst "contributes to the planning, analysis and implementation of data";
analytics engineer "develops and tests data models" assigned by more senior analytics engineers;
senior analytics engineer "oversees the development and testing of data models".

dbt Labs, "What is analytics engineering?" (READ): analytics engineers "provide clean data sets to
end users"; "spend their time transforming, testing, deploying, and documenting data"; the role
"bridges the gap between data engineering and analysis"; "the lines between these roles are
blurry".

### Team shape (READ, all practitioner OPINION - say so on the page)

- Bernhardsson, E. (2021-07-07). "Building a data team at a mid-stage startup: a short story."
  erikbern.com. Generalist data role profile emphasising core software skills; "centralization
  the reporting structure, but keeping the work management decentralized"; "Strong data people
  want to report into a manager who understands data, not into a business person."
- Vaughan, E. (2024-04-02). "How to structure your data team." dbt Labs blog. "The biggest issue
  with a centralized model is speed."; decentralized analysts drift apart and "continue to work in
  the spreadsheets"; "There is no one-size-fits-all way to structure your analytics function."
  SnapTravel tried five structures before a domain-based hybrid.
- Zaiss, Z. S. (2025-02-24). "Hybrid data team models aren't a panacea." Deliberate Data Culture
  (Substack). Hybrid assumes one source of truth aligns everyone; coordination cost rises faster
  than linearly beyond about four teams; teams end up "talking past each other".

### Job descriptions

Gaucher, D., Friesen, J., & Kay, A. C. (2011). Evidence that gendered wording in job advertisements
exists and sustains gender inequality. JPSP 101(1), 109-128. **REPORTED** via the Harvard Kennedy
School Gender Action Portal summary (the paper PDF could not be read): 5 studies (493 online ads;
3,640 university co-op ads; 3 experiments). Masculine-worded ads: women rated them less appealing
(4.16 vs 4.50 on a 6-point scale) and anticipated less belonging (3.98 vs 4.31 on 7); perceived
own skill did not change (4.89 vs 4.99). Page wording: "reported", and teach it as one study set,
with the honest note that later replications are not covered here.
Added by the session 3 build (REPORTED, same summary): in the counting studies, ads in
male-dominated fields used more masculine wording than ads in female-dominated ones, 97% vs 70%
as the summary prints it.

## Bench canon (COMPUTED; python materials/hdt_reference.py = node materials/hdt-node.js, 74 values,
max abs diff 1.1e-16, planted 0.1% fault caught by materials/compare-ladder.py)

Defaults: 20 candidates entering the loop per hire (selection ratio 1 in 20), base rate 50%,
8 hires. Unit-weighted composite validity shown as "composite validity"; regression R as
"best-weighted R". Pages quote ONLY these strings (as the widget prints them).

| Rung | Stages | 1998 composite | 1998 best-w. | 1998 fail | 2022 composite | 2022 best-w. | 2022 fail | Hours/hire | Hours x8 |
|---|---|---|---|---|---|---|---|---|---|
| r1 Unstructured chat only | UI | 0.38 | 0.38 | 20.1% | 0.19 | 0.19 | 34.5% | 20.0 | 160.0 |
| r2 + years-of-experience screen | YE UI | 0.40 | 0.42 | 19.0% | 0.18 | 0.20 | 35.0% | 12.0 | 96.0 |
| r3 Structured interview | SI | 0.51 | 0.51 | 11.6% | 0.42 | 0.42 | 17.3% | 40.0 | 320.0 |
| r4 + work sample | SI WS | 0.65 | 0.65 | 4.6% | 0.46 | 0.47 | 14.5% | 60.0 | 480.0 |
| r5 + job knowledge test | SI WS JK | 0.68 | 0.68 | 3.4% | 0.51 | 0.52 | 11.5% | 40.0 | 320.0 |
| r6 Fairlight final loop | JK WS SI RC | 0.73 | 0.73 | 1.9% | 0.57 | 0.58 | 8.1% | 41.0 | 328.0 |
| anti + another unstructured round | UI U2 | 0.41 | 0.41 | 17.8% | 0.21 | 0.21 | 33.2% | 32.0 | 256.0 |

r2 years screen: cuts 4.8 would-be good candidates per hire (2022 value; 4.4 on 1998), saves 8.0
hours per hire, and LOWERS 2022 composite validity 0.19 -> 0.18 (raises 1998 0.38 -> 0.40).
Anti-lever: a second unstructured round adds 12.0 hours per hire (20.0 -> 32.0) and moves
composite validity only 0.38 -> 0.41 (1998) and 0.19 -> 0.21 (2022). r5 costs FEWER hours than r4 because the cheap job knowledge
test runs before the two-hour stages and halves who reaches them.

Best 3-stage loop (search over cognitive ability, job knowledge, integrity, work sample,
structured, unstructured; equal weights; ties broken by fewer hours):
- 1998 table: Cognitive ability test + Integrity test + Work sample (live), 0.73, 20.0 h
- 2022 table: Job knowledge test + Integrity test + Structured interview, 0.56, 25.0 h
Lesson: the best loop changes when the table changes. Cognitive ability leads on 1998, the
structured interview leads on 2022.

Stage constants (hours per candidate / pass rate, CONSTRUCTED): YE 0.10/50%, CA 0.25/50%, JK
0.50/50%, IN 0.10/70%, TH 1.50/50%, WS 2.00/50%, SI 2.00/50%, UI 1.00/60%, U2 1.00/60%, RC 0.40/90%.
Take-home: ASSUMED to carry work sample validities (no meta-analysis found). Reference check:
2022 value CARRIED from 1998 (Sackett 2022 excluded it).
Assumed intercorrelations: r_xg * r_yg + .20 between job-content assessments (.10 with the
integrity test) + same-method overlap (take-home/work sample .35, structured/unstructured .25,
unstructured/second unstructured .35). References and the experience screen get no overlap.
Bad-hire model: top 1/N on the composite are hired; performance and composite bivariate normal
with correlation = composite validity; P(fail | hired) = 1 - P(X > x_c, Y > y_c) / SR.

## Seams (pick the side out loud, absolute https links, never reteach)

| Sibling | They own | This course owns |
|---|---|---|
| learn-performance-management-with-phoebe (career ladders, onboarding) | levels, reviews, onboarding systems | hiring; s6 links ladders/onboarding in one card |
| learn-interview-prep-with-phoebe | the candidate side | the hiring side; link for "how candidates prepare" |
| learn-ai-hr-with-phoebe (b2 role and JD, b5 structured interviews, b6 offers) | AI-assisted HR workflows across any role | the data team's own hiring decisions; s3/s5 link once |
| learn-data-pmo-with-phoebe / learn-tech-project-pmo-with-phoebe | headcount in a project plan, budgets | hiring sequence only |
| learn-leadership-ai-with-phoebe | org design for AI at exec level, build vs buy vs reskill | the first 8 hires; s2 links |
| learn-analytics-engineering-with-phoebe (has a "team shape" session), learn-data-engineering-with-phoebe | the craft of each role | role definitions only as hiring content |

No learn-mlops repo exists on disk (brief listed it): link nothing for MLOps.

## Not covered (honest list)

- Employment law, discrimination law, right-to-work, background-check rules: they differ by
  country. One card says get local HR or legal advice. No legal claims anywhere.
- Compensation benchmarks and salary numbers: no source read; offers are taught as components.
- Peer-reviewed validity of take-home assignments: none found.
- Reference-check validity under the 2022 revision: excluded by Sackett et al. for insufficient
  information.
- Specific applicant tracking systems and interview tools: one Self-study card, named as a
  category.
- Sourcing and employer branding at scale.
- Replications of Gaucher et al. 2011.

## Citation appendix (use exactly these forms on pages)

- Schmidt and Hunter (1998), Psychological Bulletin 124(2), Table 1
- Sackett, Zhang, Berry and Lievens (2022), Journal of Applied Psychology 107(11), Table 3
- Sackett, Zhang, Berry and Lievens (2023), Industrial and Organizational Psychology 16(3)
- Levashina, Hartwell, Morgeson and Campion (2014), Personnel Psychology 67
- Campion, Palmer and Campion (1997), Personnel Psychology 50(3), as summarised by Levashina et al. (2014)
- Gaucher, Friesen and Kay (2011), JPSP 101(1), reported
- Google re:Work, "A guide to structured interviewing for better hiring practices" (2026)
- UK Government Digital and Data capability framework, role pages (2026)
- dbt Labs, "What is analytics engineering?"; Vaughan (2024), "How to structure your data team", dbt Labs
- Bernhardsson (2021), "Building a data team at a mid-stage startup: a short story"
- Zaiss (2025), "Hybrid data team models aren't a panacea"

Source files read are cached (not shipped) at /private/tmp/claude-504/hdt/src/ during the build.
