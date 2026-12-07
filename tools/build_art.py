"""Build data/art.js, the photo credits for the TV page, from tools/art_picks.json.

art_picks.json is a hand-checked list: for each programme, one openly licensed
photo from Wikimedia Commons (CC0, CC BY, CC BY-SA, public domain, or the UK Open
Government Licence) found through the programme's Wikidata entry. Most show a
cast member, presenter, set or filming location, because official artwork and
posters stay under copyright. Logos, title cards, posters, screenshots and
broadcasters' own publicity photos are left out.

Each row: [title, wikidata id, kind, who, Commons file, licence, licence url,
author, size]. Kind is A (cast), P (presenter), J (judge), F (performer),
L (filming location, "who" says which), C or S (a photo of the show, its set,
event or venue).

Rows with "local" point at a file in assets/art/. The rest are loaded from
upload.wikimedia.org. To store them in this repository instead, run this script
with --download on a computer that can reach Wikimedia:

    python3 tools/build_art.py            # rebuild data/art.js
    python3 tools/build_art.py --download # also save every photo to assets/art/
"""
import hashlib, json, os, re, sys, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
UA = "unofficial-bbc-explainer-art/1.0 (static site build script; python urllib)"

# Programme titles that appear in the data under another name
ALIAS = {
    "Britain's Got Talent Final Result": "Britain's Got Talent", "Britain's Got Talent Result": "Britain's Got Talent",
    "The X Factor Results": "The X Factor", "Gavin and Stacey": "Gavin & Stacey", "Wallace and Gromit": "Wallace & Gromit",
    "It'll Be Alright on the Night 8": "It'll Be Alright on the Night", "It'll Be Alright on Christmas Night": "It'll Be Alright on the Night",
    "The Worst of It'll Be Alright on the Night": "It'll Be Alright on the Night",
    "More Auntie's Bloomers": "Auntie's Bloomers", "Auntie's Sporting Bloomers": "Auntie's Bloomers",
    "Women's Euro 2022 Final": "Women's Euro 2022", "The State Funeral of HM Queen Elizabeth II": "The Queen's Funeral Service",
    "The Coronation of The King and Queen Camilla": "King's Coronation Service", "One Foot in the Algarve": "One Foot in the Grave",
}
KIND = {"A": "cast", "P": "presenter", "J": "judge", "F": "performer", "L": "location", "C": "show", "S": "show"}


def thumb(name, local=None):
    if local:
        return local
    f = name.replace(" ", "_")
    h = hashlib.md5(f.encode("utf-8")).hexdigest()
    q = urllib.parse.quote(f)
    if name in SMALL:  # already under 500px wide: Commons serves the original
        return "https://upload.wikimedia.org/wikipedia/commons/%s/%s/%s" % (h[0], h[:2], q)
    return "https://upload.wikimedia.org/wikipedia/commons/thumb/%s/%s/%s/500px-%s" % (h[0], h[:2], q, q)


def page(name):
    return "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(name.replace(" ", "_"))


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]


SMALL = set()


def main():
    picks = json.load(open(os.path.join(HERE, "art_picks.json"), encoding="utf-8"))
    SMALL.update(json.load(open(os.path.join(HERE, "art_small.json"), encoding="utf-8")))
    download = "--download" in sys.argv
    art = {}
    for row in picks:
        title, qid, kind, who, name, lic, lic_url, author, size = row[:9]
        extra = row[9] if len(row) > 9 else {}
        local = extra.get("local")
        src = thumb(name, local)
        if download and not local:
            ext = os.path.splitext(name)[1].lower().replace(".jpeg", ".jpg") or ".jpg"
            local = "assets/art/" + slug(title) + ext
            dest = os.path.join(ROOT, local)
            if not os.path.exists(dest):
                req = urllib.request.Request(src, headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
                    f.write(r.read())
            src = local
        art[title] = dict(src=src, qid=qid, kind=KIND.get(kind, "show"), who=who, author=author, licence=lic,
                          licence_url=("https://" + lic_url) if lic_url and not lic_url.startswith("http") else lic_url,
                          page=page(name))
    with open(os.path.join(ROOT, "data", "art.js"), "w", encoding="utf-8") as f:
        f.write("// Openly licensed photos from Wikimedia Commons, one per programme. Built by tools/build_art.py from tools/art_picks.json\n")
        f.write("window.ART = ")
        json.dump(art, f, ensure_ascii=False, indent=0, sort_keys=True)
        f.write(";\nwindow.ART_ALIAS = ")
        json.dump(ALIAS, f, ensure_ascii=False, indent=0, sort_keys=True)
        f.write(";\n")
    print(len(art), "photos,", sum(1 for a in art.values() if not a["src"].startswith("http")), "stored locally")


if __name__ == "__main__":
    main()
