"""The journal "Sudan & Nubia" (Sudan Archaeological Research Society): each article that the society offers as a download.

  HARVEST_MANIFEST=sudan-nubia python3 -u scripts/sudan_nubia.py

Page: https://www.sudarchrs.org.uk/resources/publications/journal/ . robots.txt: open to all, 2 seconds between requests (3 kept).
The page says: copyright rests with the authors; the articles are open access and subject to fair use. So: READ AND CITE, never
republish a text or a picture. The links to issuu.com are not used."""
import html, json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from common import RateLimiter, fetch, load_manifest, already_have, write_file, record
L = RateLimiter(1 / 3); done = load_manifest(); PAGE = "https://www.sudarchrs.org.uk/resources/publications/journal/"
LIC = "Read and cite only: copyright of the authors; 'open access and subject to fair use' (the journal's page, 27 December 2026)"
t = fetch(PAGE, L)[0].decode("utf8", "replace")
txt = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip(" —-…\u00a0").replace(" ,", ",").removesuffix(" .")
issue, rows = None, []
for m in re.finditer(r"janePubTitle\">.*?No\.?\s*(\d+)|(?:<p>|<br ?/?>)\s*((?:(?!<br|</p>).|<br ?/?>(?=\s*(?:&#8230;|…)))*?)<a href=\"([^\"]*attachment_id=\d+|[^\"]+\.pdf)\"", t, re.S):
    if m.group(1): issue = int(m.group(1)); continue
    if issue is None: continue
    s = m.group(2); ti = re.search(r"<em>(.*)</em>", s, re.S)
    rows.append((issue, txt(s[:ti.start()]) if ti else "", txt(ti.group(1)) if ti else txt(s), urllib.parse.urljoin(PAGE, html.unescape(m.group(3)))))
seen, u = set(), []
for r in rows:
    if r[3] not in seen: seen.add(r[3]); u.append(r)
print("articles", len(u), "issues", sorted({r[0] for r in u}), flush=True)
if "--list" in sys.argv: [print(*r, sep=" | ") for r in u]; sys.exit()
index, bad = [], []
for no, who, title, url in u:
    k = re.search(r"attachment_id=(\d+)", url); k = k.group(1) if k else os.path.basename(url)[:-4]
    rel = f"articles/sudan-and-nubia/{no:02d}/{re.sub(r'[^A-Za-z0-9]+', '-', (who.split(',')[0] + '-' + title))[:70].strip('-').lower()}-{k}.pdf"
    index.append({"issue": no, "author": who, "title": title, "url": url, "file": rel})
    if already_have(done, rel): continue
    try:
        d, final, _ = fetch(url, L, timeout=300, tries=3)
        if urllib.parse.urlparse(final).netloc != "www.sudarchrs.org.uk" or d[:5] != b"%PDF-": raise RuntimeError("no PDF there: " + final)
        write_file(rel, d); record("sudan-and-nubia", k, rel, final, LIC, {"kind": "article", "title": title, "author": who, "year": 1996 + no, "issue": no, "page": PAGE})
        print("saved", rel, len(d), flush=True)
    except Exception as e: bad.append((url, str(e)[:120])); print("LEFT", url, str(e)[:120], flush=True)
write_file("articles/sudan-and-nubia/_index.json", json.dumps(index, ensure_ascii=False, indent=1).encode()); print("done", len(index), "left", len(bad), bad[:5])
