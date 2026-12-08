#!/usr/bin/env python3
"""Write the shared menu and social-preview tags into every page.

The menu and the "Where next" links at the foot of each page live here, in one place. Run `python3 tools/make_nav.py` from the repo root
after adding or renaming a page. It replaces each page's <nav class="nav"> block and the
block between the <!-- share-meta --> markers, so it is safe to run again.
"""
import html
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent

HOME = ("index.html", "What we'd lose", "Home")

# (group id, long label, short label, [(file, link text, one-line description)])
GROUPS = [
    ("money", "Money and power", "Money", [
        ("money.html", "The money", "Where the £180 goes, and who pays"),
        ("competition.html", "Competition", "Does the BBC help or squeeze its rivals?"),
        ("debate.html", "Who wants what", "Who is pushing to change the BBC, and why"),
        ("history.html", "A short history", "From 1922 to the next Charter, and the fights along the way"),
        ("nations.html", "Nations and languages", "Scotland, Wales, Northern Ireland, and Welsh, Gaelic and Irish"),
    ]),
    ("news", "News", "News", [
        ("news.html", "Journalism", "Landmark BBC reporting since 1984, and its failures"),
        ("accountability.html", "Bias and complaints", "Is the BBC biased, and who checks?"),
        ("local.html", "Local news", "Who pays for local news, and the BBC's part"),
        ("safety.html", "Emergencies and elections", "Storms, blackouts, election nights and trust"),
        ("world.html", "World Service", "Who pays for it, what's been cut, and who fills the gap"),
    ]),
    ("culture", "TV, film and music", "Culture", [
        ("tv.html", "TV top 10s", "The UK's most-watched shows every year since 1981"),
        ("studios.html", "Studios", "Companies that grew from BBC commissions"),
        ("locations.html", "Locations", "Where the BBC films, and where Hollywood's studios are"),
        ("music.html", "Music", "Orchestras, the Proms and new music"),
        ("engineering.html", "Engineering", "Teletext, digital radio, HDR: what BBC engineers built"),
        ("radio.html", "Radio", "Who listens to BBC radio and Sounds, and what's speech-only"),
        ("online.html", "Young audiences", "iPlayer, YouTube and the BBC's under-35 problem"),
        ("sport.html", "Sport", "Rights the BBC holds and has lost, and the free-sport law"),
    ]),
    ("everyone", "For everyone", "Everyone", [
        ("learning.html", "Children and learning", "Bitesize, CBeebies, and who else makes children's TV"),
        ("appeals.html", "Children in Need", "What the BBC's charity appeals raise, and where it goes"),
    ]),
]


# "Where next" at the foot of each topic page: two or three related pages, then the landing page.
NEXT = {
    "money.html": ["competition.html", "debate.html", "local.html"],
    "competition.html": ["money.html", "local.html", "studios.html"],
    "debate.html": ["money.html", "competition.html", "news.html"],
    "news.html": ["local.html", "debate.html", "tv.html"],
    "local.html": ["news.html", "money.html", "competition.html"],
    "tv.html": ["studios.html", "locations.html", "music.html"],
    "studios.html": ["locations.html", "tv.html", "competition.html"],
    "locations.html": ["studios.html", "tv.html", "music.html"],
    "music.html": ["studios.html", "money.html", "locations.html"],
}


def next_html(page):
    e = lambda s: html.escape(s, quote=False)
    info = {f: (text, desc) for _, _, _, links in GROUPS for f, text, desc in links}
    out = ["<!-- where-next -->",
           '<nav class="where-next" aria-labelledby="where-next-h"><div class="wrap">',
           '  <h2 class="wn-h" id="where-next-h">Where next</h2>',
           '  <div class="wn-grid">']
    for f in NEXT[page]:
        text, desc = info[f]
        out.append(f'    <a href="{f}" data-keep-state><b>{e(text)}</b><span>{e(desc)}</span></a>')
    out.append("  </div>")
    out.append(f'  <a class="wn-home" href="{HOME[0]}" data-keep-state>Back to the overview: {e(HOME[1])}</a>')
    out.append("</div></nav>")
    out.append("<!-- /where-next -->")
    return "\n".join(out)


def topics_html():
    """A compact row of every topic page, part way down the landing page."""
    e = lambda s: html.escape(s, quote=False)
    out = ["<!-- topics -->", '<nav class="topics" aria-label="Topic pages">', '  <b class="tp-h">Go deeper:</b>']
    for _, _, _, links in GROUPS:
        for f, text, desc in links:
            out.append(f'  <a href="{f}" data-keep-state title="{html.escape(desc)}">{e(text)}</a>')
    out.append("</nav>")
    out.append("<!-- /topics -->")
    return "\n".join(out)


def nav_html(page):
    e = lambda s: html.escape(s, quote=False)
    out = ['<nav class="nav" aria-label="Pages">']
    cur = ' aria-current="page"' if page == HOME[0] else ""
    out.append(f'      <a class="nav-top" href="{HOME[0]}"{cur} data-keep-state>'
               f'<span class="long">{e(HOME[1])}</span><span class="short">{e(HOME[2])}</span></a>')
    for gid, long_label, short_label, links in GROUPS:
        here = any(f == page for f, _, _ in links)
        out.append(f'      <div class="nav-group{" is-current" if here else ""}">')
        out.append(f'        <button type="button" class="nav-btn" aria-expanded="false" aria-controls="nav-{gid}">'
                   f'<span class="long">{e(long_label)}</span><span class="short">{e(short_label)}</span></button>')
        out.append(f'        <div class="nav-panel" id="nav-{gid}" hidden>')
        for f, text, desc in links:
            cur = ' aria-current="page"' if f == page else ""
            out.append(f'          <a href="{f}"{cur} data-keep-state><b>{e(text)}</b><span>{e(desc)}</span></a>')
        out.append("        </div>")
        out.append("      </div>")
    out.append("    </nav>")
    return "\n".join(out)


def meta_html(text):
    title = re.search(r"<title>(.*?)</title>", text, re.S).group(1)
    desc = re.search(r'<meta name="description" content="(.*?)">', text, re.S).group(1)
    return "\n".join([
        "<!-- share-meta -->",
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Switch Off: the BBC, explained (independent, unofficial)">',
        f'<meta property="og:title" content="{title}">',
        f'<meta property="og:description" content="{desc}">',
        '<meta name="twitter:card" content="summary">',
        f'<meta name="twitter:title" content="{title}">',
        f'<meta name="twitter:description" content="{desc}">',
        "<!-- /share-meta -->",
    ])


def main():
    for p in sorted(ROOT.glob("*.html")):
        text = p.read_text(encoding="utf-8")
        new = re.sub(r'<nav class="nav" aria-label="Pages">.*?</nav>', lambda m: nav_html(p.name), text, count=1, flags=re.S)
        new = re.sub(r"<!-- share-meta -->.*?<!-- /share-meta -->\n", "", new, flags=re.S)
        new = re.sub(r'(<meta name="description" content=".*?">\n)', lambda m: m.group(1) + meta_html(new) + "\n", new, count=1, flags=re.S)
        new = re.sub(r"<!-- where-next -->.*?<!-- /where-next -->\n\n", "", new, flags=re.S)
        new = re.sub(r"<!-- topics -->.*?<!-- /topics -->", lambda m: topics_html(), new, flags=re.S)
        if p.name in NEXT:
            new = new.replace("<footer>", next_html(p.name) + "\n\n<footer>", 1)
        if new != text:
            p.write_text(new, encoding="utf-8")
            print("updated", p.name)


if __name__ == "__main__":
    main()
