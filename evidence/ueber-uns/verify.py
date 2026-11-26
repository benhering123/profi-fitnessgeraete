import json, re, sys
from html.parser import HTMLParser
LABELS = ["Firmenname","Typ","Gegründet","Gründer","Hauptsitz","Website","Kernangebot","Preise","Vertragsbedingungen","Leistungen","Kommunikation","Bekannte Kunden","Kunden","Projekte","Wettbewerber","Social"]
H2 = ["Was Telju Fitness macht","Was Telju Fitness unterscheidet","Wer Telju Fitness nutzt","Das Team hinter Telju Fitness","So arbeitet Telju Fitness","Fakten auf einen Blick","Häufige Fragen"]
H3_SERVICES = ["SHOCK","Heavy Lifters Line","PEAK","Cardio","Individualisierung","3D-Planung","Komplettausbau","Leasing"]
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.stack=[]; s.heads=[]; s.dts=[]; s.ld=[]; s.cur=None; s.buf=""; s.in_facts=0; s.facts_rows=0; s.text=""
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=="dl" and "facts" in (a.get("class") or ""): s.in_facts=1
        elif s.in_facts and t=="dl": s.in_facts+=1
        if s.in_facts==1 and t=="div": s.facts_rows+=1
        if t in ("h1","h2","h3","h4","dt") or (t=="script" and a.get("type")=="application/ld+json"):
            s.cur=t; s.buf=""
    def handle_endtag(s,t):
        if t=="dl" and s.in_facts: s.in_facts-=1
        if s.cur==t:
            if t=="script": s.ld.append(s.buf)
            elif t=="dt":
                if s.in_facts: s.dts.append(s.buf.strip())
            else: s.heads.append((t,s.buf.strip()))
            s.cur=None
    def handle_data(s,d):
        if s.cur: s.buf+=d
        s.text+=d
def check(path, kind):
    p=P(); p.feed(open(path,encoding="utf-8").read()); out=[]; ok=True
    def r(name,cond,detail=""):
        nonlocal ok; ok&=bool(cond); out.append(f"{'PASS' if cond else 'FAIL'}  {name}{('  '+detail) if detail else ''}")
    levels=[int(h[0][1]) for h in p.heads]
    r("exactly one H1", levels.count(1)==1)
    r("no skipped heading levels", all(b-a<=1 for a,b in zip(levels,levels[1:])), str(levels))
    graphs=[json.loads(x) for x in p.ld]
    nodes=[n for g in graphs for n in g.get("@graph",[g])]
    types=[n["@type"] for n in nodes]
    r("JSON-LD parses", len(graphs)==1, f"types={types}")
    def node(t): return next((n for n in nodes if n["@type"]==t),None)
    if kind=="about":
        r("facts <dl> has 16 rows", p.facts_rows==16 and len(p.dts)==16, f"rows={p.facts_rows}, dt={len(p.dts)}")
        r("facts labels exact and in order", p.dts==LABELS, str(p.dts))
        h2=[h[1] for h in p.heads if h[0]=="h2"]
        r("8-section H2 order", h2==H2, str(h2))
        h3=[h[1] for h in p.heads if h[0]=="h3"]
        r("service H3s in order", h3[:8]==H3_SERVICES, str(h3[:8]))
        first_p=re.search(r"Telju Fitness ist ein [^.]+?, der [^.]+? für [^.]+\.", p.text)
        r("value-prop sentence shape", bool(first_p), first_p.group(0) if first_p else "")
        f=node("FAQPage")
        r("FAQPage: mainEntity Question+acceptedAnswer.text", f and len(f["mainEntity"])==5 and all(q["@type"]=="Question" and q["name"] and q["acceptedAnswer"]["text"] for q in f["mainEntity"]))
        r("FAQ answers visible on page", f and all(q["acceptedAnswer"]["text"] in p.text for q in f["mainEntity"]))
    o=node("Organization")
    r("Organization: name, url, address, sameAs", o and o.get("name") and o.get("url") and o.get("address") and o.get("sameAs"))
    pe=node("Person")
    r("Person: name, url, sameAs (3), worksFor", pe and pe.get("name")=="Jay Whey" and len(pe.get("sameAs",[]))==3 and pe.get("worksFor"))
    b=node("BreadcrumbList")
    r("BreadcrumbList: ListItem position/name/item", b and all(i["@type"]=="ListItem" and i["position"]==n+1 and i["name"] and i["item"].startswith("https://") for n,i in enumerate(b["itemListElement"])))
    for bad in ["20957","EN 957","Klasse S","Home-Gym","Homegym"]:
        r(f"banned term absent: {bad}", bad not in p.text)
    return ok, out
allok=True
for path,kind in [(sys.argv[1],"about"),(sys.argv[2],"author")]:
    ok,out=check(path,kind); allok&=ok
    print(f"## {kind}: {path.split('/')[-1]}"); print("\n".join(out)); print()
print("RESULT:", "PASS" if allok else "FAIL")
