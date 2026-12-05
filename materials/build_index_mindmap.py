"""Writes window.MINDMAP_DATA into index.html with json.dumps (never an f-string)."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "..", "index.html")
F = ["courses/01-the-first-hire-decides-the-next-five.html", "courses/02-central-embedded-or-hub-and-spoke.html",
     "courses/03-a-job-description-that-filters.html", "courses/04-the-interview-loop-lab.html",
     "courses/05-scorecards-calibration-and-bias.html", "courses/06-the-offer-the-close-and-the-first-90-days.html"]
S = [("The first hire\ndecides the next five", "#34D399", ["The dependency chain", "Five roles, five unblocks", "Generalist or specialist"]),
     ("Central, embedded\nor hub-and-spoke", "#34D399", ["Three team shapes", "Where reporting sits", "No shape wins"]),
     ("A job description\nthat filters", "#FBBF24", ["Outcomes, not tools", "Must vs nice-to-have", "Wording and levels"]),
     ("The interview\nloop lab", "#FB923C", ["Two validity tables", "Composite validity", "Hours and bad hires"]),
     ("Scorecards,\ncalibration, bias", "#FB923C", ["15 parts of structure", "Anchored rating scales", "Score before debrief"]),
     ("Offer, close,\nfirst 90 days", "#F87171", ["Offer components", "References and close", "The 8-hire plan"])]
data = {"title": "Hiring & Building\na Data Team", "centerColor": "#4E2B2B",
        "sessions": [{"label": l, "href": F[i], "color": c, "concepts": [{"label": k, "href": F[i]} for k in ks]} for i, (l, c, ks) in enumerate(S)]}
s = open(P).read()
s = re.sub(r"window\.MINDMAP_DATA = .*?;\n</script>", lambda m: "window.MINDMAP_DATA = " + json.dumps(data, indent=1) + ";\n</script>", s, flags=re.S)
open(P, "w").write(s); print("ok")
