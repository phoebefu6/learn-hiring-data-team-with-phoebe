"""Compare python and node ladders BY VALUE. Fails on any numeric difference > 1e-9, on any
structural difference, and self-tests that a planted 0.1% fault is caught.
python3 materials/compare-ladder.py py.json node.json"""
import json, sys, copy

def walk(a, b, path, errs, tol=1e-9):
    if isinstance(a, dict):
        if set(a) != set(b): errs.append((path, "keys", sorted(set(a) ^ set(b)))); return
        for k in a: walk(a[k], b[k], path + "." + k, errs, tol)
    elif isinstance(a, list):
        if len(a) != len(b): errs.append((path, "len")); return
        for i, (x, y) in enumerate(zip(a, b)): walk(x, y, "%s[%d]" % (path, i), errs, tol)
    elif isinstance(a, (int, float)) and not isinstance(a, bool):
        if abs(a - b) > tol * max(1.0, abs(a)): errs.append((path, a, b))
    elif a != b: errs.append((path, a, b))

py, nd = json.load(open(sys.argv[1])), json.load(open(sys.argv[2]))
errs = []; walk(py, nd, "", errs)
planted = copy.deepcopy(nd); planted["rungs"][5]["szbl2022"]["unitR"] *= 1.001
perr = []; walk(py, planted, "", perr)
n = 0
def count(x):
    global n
    if isinstance(x, dict): [count(v) for v in x.values()]
    elif isinstance(x, list): [count(v) for v in x]
    elif isinstance(x, (int, float)) and not isinstance(x, bool): n += 1
count(py)
print("values compared:", n, "| mismatches:", len(errs), "| planted 0.1% fault caught:", bool(perr))
for e in errs[:10]: print("  ", e)
sys.exit(0 if (not errs and perr) else 1)
