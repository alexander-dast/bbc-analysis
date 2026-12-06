"""Fetch openly licensed images for the TV page from Wikimedia Commons.

For each programme title it looks up the Wikidata item, takes its "image"
(P18) if there is one, checks the Commons licence, downloads a small
thumbnail into assets/art/ and records the credit in data/art.js.

Only files under CC0, CC BY, CC BY-SA or the public domain are kept. Logos
(P154) are deliberately not used. Titles without a suitable image keep the
generated poster pattern.

    python3 tools/fetch_art.py

Edit OVERRIDES to pin a title to a Wikidata item, or to None to skip it.
"""
import json, os, re, sys, time, urllib.parse, urllib.request, html

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
ART_DIR = os.path.join(ROOT, "assets", "art")
UA = "unofficial-bbc-explainer-art/1.0 (static site build script; python urllib)"

# Pin a title to a Wikidata id ("Q123"), or None to never use an image.
# Everything else is matched by exact label plus a TV-like description.
OVERRIDES = {
    "Ghost": None, "Time": None, "Bottom": None, "Bread": None, "Shelley": None,
    "The Office": None,  # a logo, not a photo
    "The League of Gentlemen": None,  # unrelated van photo
    "Broadchurch": None,  # photo of a US executive
    "Heartbeat": None, "This Is Your Life": None,  # matched the American shows
    "It's a Sin": None, "Wolf Hall": None,  # title card and logo
    "Love Island": None,  # matched the Hungarian version's logo
}
# Logos, title cards and posters are trademarks or artwork even when Commons
# marks them public domain, and the site uses no broadcaster branding.
NOT_ARTWORK = re.compile(r"logo|title|poster|wallpaper|\.svg$|\.webp$", re.I)
NOT_AUTHOR = re.compile(r"\b(bbc|itv|nbc|imdb|hartswood|channel 4|netflix)\b", re.I)
SKIP = re.compile(r"world cup|euro |euro 9|euro 20|olympic|wimbledon|grand national|rugby|champions league|"
                  r"match of the day|championship|fireworks|happy new year|news|statement|address by|"
                  r"coronation|funeral|wedding|jubilee|the king|the royal family|royal variety|miss world|"
                  r"oprah|tonight special|torvill|question of sport|glastonbury|comic relief|children in need|"
                  r"live aid|post-match|post match|concert|one love|prince and princess|lottery|knockout|"
                  r"women's euro|panorama|itn", re.I)
TV = re.compile(r"(british|uk|english|scottish|welsh|irish|bbc|itv).*(television|tv|sitcom|soap|series|programme|show|serial|drama)|"
                r"(television|tv) (series|programme|show|serial|drama|sitcom|soap)|sitcom|soap opera", re.I)
OK_LICENCE = re.compile(r"^(cc0|cc[- ]by(-sa)?([- ][0-9.]+)?|public domain|pd)", re.I)


def get(url, params):
    q = url + "?" + urllib.parse.urlencode(params)
    for attempt in range(6):
        try:
            req = urllib.request.Request(q, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except Exception as e:  # retry with backoff
            time.sleep(5 * 2 ** attempt)
            err = e
    raise err


def lookup(titles):
    """One SPARQL query: TV programmes (or films) whose English label matches, with an image (P18)."""
    vals = " ".join('"%s"@en' % t.replace('"', '\\"') for t in titles)
    q = """SELECT ?label ?item ?img ?desc WHERE {
      VALUES ?label { %s }
      ?item rdfs:label ?label; wdt:P18 ?img.
      ?item wdt:P31/wdt:P279* ?cls. VALUES ?cls { wd:Q15416 wd:Q11424 wd:Q7725634 }
      OPTIONAL { ?item schema:description ?desc FILTER(lang(?desc)="en") }
    }""" % vals
    res = get("https://query.wikidata.org/sparql", dict(query=q, format="json"))
    found = {}
    for b in res["results"]["bindings"]:
        t = b["label"]["value"]
        fn = urllib.parse.unquote(b["img"]["value"].rsplit("/", 1)[1])
        found.setdefault(t, []).append((b["item"]["value"].rsplit("/", 1)[1], fn, b.get("desc", {}).get("value", "")))
    return found


def strip_tags(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


def wikipedia_images(titles):
    """Lead images of English Wikipedia articles about the programme. Most are
    non-free title cards stored on Wikipedia itself; commons_info() drops those."""
    variants = {}
    for t in titles:
        for v in (t + " (TV series)", t + " (British TV series)", t + " (sitcom)", t + " (TV serial)", t):
            variants[v] = t
    names = list(variants)
    found = {}
    for i in range(0, len(names), 45):
        res = get("https://en.wikipedia.org/w/api.php", dict(action="query", titles="|".join(names[i:i + 45]), redirects=1,
                  prop="pageimages|description", piprop="name", format="json"))
        q = res["query"]
        back = {}
        for n in q.get("normalized", []): back[n["to"]] = n["from"]
        for n in q.get("redirects", []): back[n["to"]] = back.get(n["from"], n["from"])
        for page in q["pages"].values():
            if "pageimage" not in page: continue
            asked = back.get(page["title"], page["title"])
            t = variants.get(asked)
            desc = page.get("description", "")
            if t and TV.search(desc) and t not in found:
                found[t] = ("enwiki:" + page["title"], page["pageimage"], desc)
        time.sleep(1)
    return found


def commons_info(filenames):
    """Licence, author and a 480px thumbnail for Commons files, 40 per request."""
    out = {}
    for i in range(0, len(filenames), 40):
        chunk = filenames[i:i + 40]
        res = get("https://commons.wikimedia.org/w/api.php", dict(action="query", titles="|".join("File:" + f for f in chunk),
                  prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=480, format="json"))
        norm = {n["to"]: n["from"] for n in res["query"].get("normalized", [])}
        for page in res["query"]["pages"].values():
            ii = page.get("imageinfo", [{}])[0]
            md = ii.get("extmetadata", {})
            name = norm.get(page["title"], page["title"])[5:]
            out[name] = dict(thumb=ii.get("thumburl"), page=ii.get("descriptionurl"),
                             licence=strip_tags(md.get("LicenseShortName", {}).get("value", "")),
                             licence_url=md.get("LicenseUrl", {}).get("value", ""),
                             author=strip_tags(md.get("Artist", {}).get("value", ""))[:120] or "Unknown author",
                             desc=strip_tags(md.get("ImageDescription", {}).get("value", ""))[:160])
        time.sleep(1)
    return out


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]


def titles():
    sys.path.insert(0, os.path.join(ROOT, "data"))
    from notable_bbc import NOTABLE, OTHERS
    out = set()
    for line in open(os.path.join(ROOT, "data", "barb_raw.txt"), encoding="utf-8"):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        t = line.split("|")[1]
        if t.startswith("Film:"):
            continue
        out.add(re.sub(r"\s*\(.*\)$", "", t).split(":")[0].strip())
    from screens_data import ALL_SCREENS, IPLAYER
    for d in list(ALL_SCREENS.values()) + list(IPLAYER.values()):
        for row in d["rows"]:
            out.add(re.sub(r"\s*\(.*\)$", "", row[0]).split(":")[0].strip())
    for lst in list(NOTABLE.values()) + list(OTHERS.values()):
        for t, _, _ in lst:
            out.add(re.sub(r"\s*\(.*\)$", "", t))
    return sorted(t for t in out if not SKIP.search(t))


def main():
    os.makedirs(ART_DIR, exist_ok=True)
    want = [t for t in titles() if OVERRIDES.get(t, "") is not None]
    found = lookup(want)
    picks = {}
    for t in want:
        hits = found.get(t, [])
        if not hits:
            print("--  " + t); continue
        hits.sort(key=lambda h: (not TV.search(h[2]), h[0]))  # prefer TV-like descriptions
        if t in OVERRIDES:
            hits = [h for h in hits if h[0] == OVERRIDES[t]] or hits
        picks[t] = hits[0]
    picks = {t: p for t, p in picks.items() if TV.search(p[2]) or t in OVERRIDES}
    wp = wikipedia_images([t for t in want if t not in picks])
    info = commons_info(sorted({p[1] for p in list(picks.values()) + list(wp.values())}))
    for t, p in wp.items():
        if (info.get(p[1]) or {}).get("thumb"):
            picks[t] = p
    art = {}
    for t, (qid, fn, desc) in sorted(picks.items()):
        i = info.get(fn) or info.get(fn.replace("_", " "))
        if not i or not i["thumb"] or not OK_LICENCE.search(i["licence"]) or NOT_ARTWORK.search(fn) or re.search(r"logo|title card|intertitle|poster", i.get("desc") or "", re.I) or NOT_AUTHOR.search(i["author"]):
            print("LIC " + t, fn, i and i["licence"]); continue
        ext = os.path.splitext(urllib.parse.urlparse(i["thumb"]).path)[1].lower() or ".jpg"
        local = "assets/art/" + slug(t) + ext
        if not os.path.exists(os.path.join(ROOT, local)):
            req = urllib.request.Request(i["thumb"], headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r, open(os.path.join(ROOT, local), "wb") as f:
                f.write(r.read())
            time.sleep(1)
        art[t] = dict(src=local, qid=qid, what=desc, author=i["author"], licence=i["licence"],
                      licence_url=i["licence_url"], page=i["page"], desc=i["desc"])
        print("OK  %s  %s  [%s]  %s" % (t, qid, desc, fn))
    with open(os.path.join(ROOT, "data", "art.js"), "w", encoding="utf-8") as f:
        f.write("// Openly licensed images from Wikimedia Commons. Generated by tools/fetch_art.py\nwindow.ART = ")
        json.dump(art, f, ensure_ascii=False, indent=0)
        f.write(";\n")
    print(len(art), "images")


if __name__ == "__main__":
    main()
