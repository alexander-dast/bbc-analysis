#!/usr/bin/env python3
"""Save local copies of the landing page's story photos, so the site doesn't rely on Geograph's servers.

    python3 tools/fetch_story_photos.py && python3 tools/make_nav.py

Photos go to assets/stories/<geograph id>.jpg. make_nav.py uses a local copy whenever one exists,
and falls back to the Geograph URL otherwise. Every Geograph photo is CC BY-SA 2.0; the credits
line under "Every topic, in more depth" names each photographer.
"""
import pathlib
import sys
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from make_nav import PHOTOS, ROOT  # noqa: E402

UA = "unofficial-bbc-explainer-photos/1.0 (static site build script; python urllib)"


def main():
    out = ROOT / "assets" / "stories"
    out.mkdir(parents=True, exist_ok=True)
    for pid, (title, who, url, _, _) in PHOTOS.items():
        dest = out / f"{pid}.jpg"
        if dest.exists():
            continue
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            dest.write_bytes(r.read())
        print("saved", dest.relative_to(ROOT), "-", title, "by", who)


if __name__ == "__main__":
    main()
