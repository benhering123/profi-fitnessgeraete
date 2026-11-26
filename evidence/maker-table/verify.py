"""Checks the built money page: cards, rel attributes, schema, table cells."""
import json, re, sys

s = open(sys.argv[1] if len(sys.argv) > 1 else ".next/server/app/profi-fitnessgeraete.html").read()
print("cards:", len(re.findall(r'<article class="mk[ "]', s)))
print("first card:", re.findall(r'id="hersteller-([a-z0-9-]+)"', s)[0])
print("telju label:", "Beste Wahl für Neubau-Studios (300–800 m²)" in s)
bad, ext, tel = [], 0, 0
for a in re.findall(r'<a ([^>]*href="https?://[^"]*"[^>]*)>', s):
    href = re.search(r'href="([^"]*)"', a).group(1)
    rel = (re.search(r'rel="([^"]*)"', a) or [None, ""])[1]
    ext += 1
    if re.match(r"https://(www\.)?telju\.de", href):
        tel += 1
        if "nofollow" in rel:
            bad.append(("telju nofollow", href))
    elif "nofollow" not in rel:
        bad.append(("missing nofollow", href))
    if 'target="_blank"' not in a:
        bad.append(("no new tab", href))
print(f"external links: {ext}, telju.de followed: {tel}, problems: {bad}")
for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s):
    print("schema:", [(n["@type"], n.get("numberOfItems")) for n in json.loads(m)["@graph"]])
cells = re.findall(r'<td data-state="(\w+)"[^>]*>(.*?)</td>', s)
print(
    "table cells:", len(cells), "| each has source link or Nicht angegeben:",
    all(("href" in c) if st != "na" else ("Nicht angegeben" in c) for st, c in cells),
)
files = set(re.findall(r"github\.com/benhering123/profi-fitnessgeraete/blob/main/data/manufacturers/[a-z0-9-]+\.json", s))
print("Korrektur links (GitHub file):", len(files))
print("mailto info@telju.de:", "mailto:info@telju.de" in s)
