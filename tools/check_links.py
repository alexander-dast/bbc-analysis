#!/usr/bin/env python3
"""Check every external source link on the site and list the ones that look broken.

Needs the network, so it isn't part of `node --test`. Run it before publishing:
    python3 tools/check_links.py            # all pages
    python3 tools/check_links.py money.html # some pages
Some sites refuse automated requests (403/429) or block by region; those are listed
separately as "couldn't check", not as broken. Exits 1 if any link is broken (404/410 or
the host doesn't exist).
"""
import concurrent.futures
import html.parser
import pathlib
import re
import sys
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = "Mozilla/5.0 (link check for an independent explainer site)"


class Links(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = set()

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            href = dict(attrs).get("href") or ""
            if href.startswith("http"):
                self.urls.add(href)


def urls_in(path):
    text = path.read_text(encoding="utf-8")
    p = Links()
    p.feed(text)
    # links built by script live in the data and asset files as plain strings
    return p.urls


def script_urls():
    found = set()
    for f in list((ROOT / "data").glob("*.js")) + list((ROOT / "assets").glob("*.js")):
        found |= set(re.findall(r'https?://[^\s"\'<>)]+', f.read_text(encoding="utf-8")))
    return found


def check(url):
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, method=method, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return url, r.status, ""
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (403, 405, 400, 429, 501):
                continue
            return url, e.code, ""
        except Exception as e:  # DNS, timeout, TLS
            if method == "HEAD":
                continue
            return url, 0, type(e).__name__ + ": " + str(e)[:80]
    return url, 0, "no answer"


def main():
    pages = [ROOT / a for a in sys.argv[1:]] or sorted(ROOT.glob("*.html"))
    where = {}
    for p in pages:
        for u in urls_in(p):
            where.setdefault(u, set()).add(p.name)
    if len(sys.argv) == 1:
        for u in script_urls():
            where.setdefault(u, set()).add("(data or assets)")
    skip = ("wikimedia.org/wiki/Special:FilePath", "www.w3.org/2000/svg")
    todo = [u for u in sorted(where) if not any(s in u for s in skip)]
    print(f"Checking {len(todo)} links...")
    broken, unsure = [], []
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
        for url, code, err in ex.map(check, todo):
            if code in (404, 410) or "Name or service not known" in err or "nodename nor servname" in err:
                broken.append((url, code, err))
            elif not (200 <= code < 400):
                unsure.append((url, code, err))
    for title, rows in (("Broken", broken), ("Couldn't check", unsure)):
        print(f"\n{title}: {len(rows)}")
        for url, code, err in rows:
            print(f"  {code or ''} {url}  [{', '.join(sorted(where[url]))}] {err}")
    sys.exit(1 if broken else 0)


if __name__ == "__main__":
    main()
