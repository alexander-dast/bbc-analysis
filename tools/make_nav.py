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
    ("get", "What you get", "You get", [
        ("tv.html", "TV top 10s", "The UK's most-watched shows every year since 1981"),
        ("learning.html", "Children and learning", "Bitesize, CBeebies, and who else makes children's TV"),
        ("safety.html", "Emergencies and elections", "Storms, blackouts, election nights and trust"),
        ("radio.html", "Radio", "Who listens to BBC radio and Sounds, and what's speech-only"),
        ("sport.html", "Sport", "Rights the BBC holds and has lost, and the free-sport law"),
        ("music.html", "Music", "Orchestras, the Proms and new music"),
        ("nations.html", "Nations and languages", "Scotland, Wales, Northern Ireland, and Welsh, Gaelic and Irish"),
        ("appeals.html", "Children in Need", "What the BBC's charity appeals raise, and where it goes"),
    ]),
    ("news", "News and trust", "News", [
        ("news.html", "Journalism", "Landmark BBC reporting since 1984, and its failures"),
        ("accountability.html", "Bias and complaints", "Is the BBC biased, and who checks?"),
        ("local.html", "Local news", "Who pays for local news, and the BBC's part"),
        ("world.html", "World Service", "Who pays for it, what's been cut, and who fills the gap"),
        ("trust.html", "Trust and division", "How the BBC could win back trust and calm division"),
    ]),
    ("industry", "Jobs and industry", "Industry", [
        ("studios.html", "Studios", "Companies that grew from BBC commissions"),
        ("locations.html", "Locations", "Where the BBC films, and where Hollywood's studios are"),
        ("engineering.html", "Engineering", "Teletext, digital radio, HDR: what BBC engineers built"),
        ("competition.html", "Competition", "Does the BBC help or squeeze its rivals?"),
    ]),
    ("future", "Money and the future", "Future", [
        ("money.html", "The money", "Where the £180 goes, and who pays"),
        ("funding.html", "Other ways to pay", "Levies on streamers and big tech, and a fund for local news"),
        ("plan.html", "Our plan", "How we'd pay for the BBC, and for better journalism"),
        ("debate.html", "Who wants what", "Who is pushing to change the BBC, and why"),
        ("online.html", "Young audiences", "iPlayer, YouTube and the BBC's under-35 problem"),
        ("history.html", "A short history", "From 1922 to the next Charter, and the fights along the way"),
    ]),
]

# The strongest ways in, shown part way down the landing page ("Start with").
STARTERS = ["learning.html", "safety.html", "news.html", "tv.html", "money.html", "accountability.html"]


# "Where next" at the foot of each topic page: two or three related pages, then the landing page.
NEXT = {
    "tv.html": ["studios.html", "radio.html", "sport.html"],
    "learning.html": ["tv.html", "online.html", "appeals.html"],
    "safety.html": ["local.html", "news.html", "world.html"],
    "radio.html": ["music.html", "local.html", "safety.html"],
    "sport.html": ["tv.html", "radio.html", "money.html"],
    "music.html": ["radio.html", "studios.html", "locations.html"],
    "nations.html": ["locations.html", "local.html", "learning.html"],
    "appeals.html": ["learning.html", "nations.html", "local.html"],
    "news.html": ["accountability.html", "trust.html", "local.html"],
    "accountability.html": ["trust.html", "news.html", "debate.html"],
    "trust.html": ["accountability.html", "local.html", "debate.html"],
    "local.html": ["news.html", "funding.html", "competition.html"],
    "world.html": ["news.html", "safety.html", "money.html"],
    "studios.html": ["locations.html", "tv.html", "engineering.html"],
    "locations.html": ["studios.html", "nations.html", "tv.html"],
    "engineering.html": ["radio.html", "online.html", "tv.html"],
    "competition.html": ["money.html", "studios.html", "local.html"],
    "money.html": ["plan.html", "funding.html", "debate.html"],
    "funding.html": ["plan.html", "money.html", "local.html"],
    "plan.html": ["funding.html", "trust.html", "local.html"],
    "debate.html": ["money.html", "trust.html", "history.html"],
    "online.html": ["tv.html", "accountability.html", "money.html"],
    "history.html": ["debate.html", "money.html", "news.html"],
    "about.html": ["learning.html", "news.html", "money.html"],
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
    out.append('  <div class="wn-foot">')
    out.append('    <p class="wn-share"><b>Think others should see this?</b> '
               '<button type="button" class="share-btn" data-share-page>Share this page</button></p>')
    out.append(f'    <a class="wn-home" href="{HOME[0]}" data-keep-state>Back to the overview: {e(HOME[1])}</a>')
    out.append("  </div>")
    out.append("</div></nav>")
    out.append("<!-- /where-next -->")
    return "\n".join(out)


# The "Every topic" section at the foot of the landing page, laid out like a news front page.
# Each topic gets a headline and a one-line teaser written from what its page says.
# "photo" is a Geograph id (every Geograph photo is CC BY-SA 2.0); see PHOTOS below.
STORIES = {
    "safety.html": {"h": "Who people turn to when things go wrong",
                    "t": "In floods, blackouts and on election night, most of the UK still goes to the BBC first, "
                         "even as trust in it slips. Some of those jobs nobody else is required to do.",
                    "photo": "3774291"},
    "learning.html": {"h": "Children's TV is down to one big payer", "photo": "6560508"},
    "tv.html": {"h": "Which of the UK's favourite shows since 1981 were the BBC's?", "photo": "7782061"},
    "music.html": {"h": "The BBC pays five orchestras and a choir. Who else would?", "photo": "536065"},
    "nations.html": {"h": "Four nations, five languages, and a lot of arguments", "photo": "4999940"},
    "radio.html": {"h": "No commercial network makes radio drama. Not one"},
    "sport.html": {"h": "The BBC kept Wimbledon and the Olympics. It lost golf, racing and Test cricket"},
    "appeals.html": {"h": "One night a year, £45m, and none of it from the licence fee"},
    "news.html": {"h": "What has BBC journalism uncovered, and where has it failed?",
                  "t": "Landmark investigations since 1984, the routine reporting nobody else pays for, "
                       "and the times the BBC got it badly wrong.",
                  "photo": "7425612"},
    "local.html": {"h": "The BBC pays for 165 reporters in other people's newsrooms", "photo": "3635562"},
    "world.html": {"h": "BBC Arabic left Lebanon's airwaves. A Russian-backed station moved in", "photo": "668798"},
    "accountability.html": {"h": "Is the BBC biased, and who checks?"},
    "trust.html": {"h": "Fewer people trust BBC News than five years ago. What could change that?"},
    "studios.html": {"h": "Bake Off grew up on the BBC, then changed channel. By design", "photo": "3717098"},
    "locations.html": {"h": "Hollywood films around London. The BBC films in Salford, Cardiff and Glasgow",
                       "photo": "2901332"},
    "engineering.html": {"h": "Before the web, you checked the football scores on Ceefax", "photo": "6460817"},
    "competition.html": {"h": "Does the BBC help its rivals, or squeeze them?", "photo": "6003695"},
    "money.html": {"h": "Where does your £180 go?",
                   "t": "The licence fee brought in £3.88bn in 2025/26. We shrank the BBC's spending down to one "
                        "household's bill, from drama to chasing people who haven't paid.",
                   "photo": "7967734"},
    "debate.html": {"h": "Almost nobody in power wants the BBC shut", "photo": "5581047"},
    "history.html": {"h": "A hundred years on a ten-year lease", "photo": "6092484"},
    "funding.html": {"h": "Could Netflix and big tech help pay for the BBC and local news?"},
    "plan.html": {"h": "Our plan: make the platforms pay, and fund better journalism"},
    "online.html": {"h": "16 to 34s give the BBC about one minute in every 17 they spend on video"},
}

# Geograph photos: id -> (title, photographer, image URL on Geograph, width, height).
# tools/fetch_story_photos.py saves local copies to assets/stories/<id>.jpg; a local copy wins when it exists.
PHOTOS = {
    "3774291": ("Storm surge damage, Happisburgh", "Evelyn Simak",
                "https://s0.geograph.org.uk/geophotos/03/77/42/3774291_795c947b.jpg", 640, 480),
    "6560508": ("Finberry Primary School", "John Baker",
                "https://s0.geograph.org.uk/geophotos/06/56/05/6560508_ab9c4c68.jpg", 640, 520),
    "7782061": ("Aerials and wires, Langriggs, Haddington", "Richard West",
                "https://s0.geograph.org.uk/geophotos/07/78/20/7782061_7388b1ed.jpg", 640, 480),
    "536065": ("BBC Proms at the Royal Albert Hall", "David Hawgood",
               "https://s0.geograph.org.uk/photos/53/60/536065_004740cd.jpg", 640, 480),
    "4999940": ("BBC Scotland, Pacific Quay", "John Allan",
                "https://s0.geograph.org.uk/geophotos/04/99/99/4999940_f664871a.jpg", 640, 452),
    "7425612": ("BBC Broadcasting House, Portland Place", "Bryn Holmes",
                "https://s0.geograph.org.uk/geophotos/07/42/56/7425612_027bf754.jpg", 640, 480),
    "3635562": ("Newspaper office, Llanelli", "Jaggery",
                "https://s0.geograph.org.uk/geophotos/03/63/55/3635562_a40bdfc0.jpg", 640, 470),
    "668798": ("Aldwych: Bush House, WC2", "Nigel Cox",
               "https://s0.geograph.org.uk/photos/66/87/668798_12dcbfc2.jpg", 640, 475),
    "3717098": ("MediaCityUK, Salford", "Ian Taylor",
                "https://s0.geograph.org.uk/geophotos/03/71/70/3717098_436b2a85.jpg", 640, 436),
    "2901332": ("Roath Lock BBC studios", "Gareth James",
                "https://s0.geograph.org.uk/geophotos/02/90/13/2901332_23ccfa08.jpg", 640, 230),
    "6460817": ("Salter's Hill and Crystal Palace transmitter", "Robin Stott",
                "https://s0.geograph.org.uk/geophotos/06/46/08/6460817_a5078b59.jpg", 640, 427),
    "6003695": ("Five houses and five satellite dishes, Nelson", "Jaggery",
                "https://s0.geograph.org.uk/geophotos/06/00/36/6003695_adbc1b2d.jpg", 640, 601),
    "7967734": ("Colourful terrace houses, Gloucester", "Philip Halling",
                "https://s0.geograph.org.uk/geophotos/07/96/77/7967734_f90d671a.jpg", 640, 427),
    "5581047": ("Houses of Parliament, October sunrise", "Christopher Hilton",
                "https://s0.geograph.org.uk/geophotos/05/58/10/5581047_bed3c07a.jpg", 640, 426),
    "6092484": ("Alexandra Palace", "Marathon",
                "https://s0.geograph.org.uk/geophotos/06/09/24/6092484_df95f6cd.jpg", 640, 480),
}

# How each menu group is laid out: a lead story with photo cards and headline-only cards
# beside it ("lead"), or a row of photo cards ("row"). "flip" puts the lead on the right.
FRONT = {
    "get": {"kind": "lead", "lead": "safety.html", "pics": ["learning.html", "tv.html", "music.html", "nations.html"],
            "text": ["radio.html", "sport.html", "appeals.html"]},
    "news": {"kind": "lead", "lead": "news.html", "pics": ["local.html", "world.html"],
             "text": ["accountability.html", "trust.html"]},
    "industry": {"kind": "row"},
    "future": {"kind": "lead", "flip": True, "lead": "money.html", "pics": ["debate.html", "history.html"],
               "text": ["plan.html", "funding.html", "online.html"]},
}


def photo_src(pid):
    local = ROOT / "assets" / "stories" / f"{pid}.jpg"
    return f"assets/stories/{pid}.jpg" if local.exists() else PHOTOS[pid][2]


def story_html(f, label, kind, indent="      ", desc=""):
    e = lambda s: html.escape(s, quote=False)
    st = STORIES[f]
    out = [f'{indent}<a class="x {kind}" href="{f}" data-keep-state>']
    if kind != "txt":
        pid = st["photo"]
        _, _, _, w, h = PHOTOS[pid]
        lazy = ' loading="lazy"'
        out.append(f'{indent}  <span class="ph"><img src="{photo_src(pid)}" alt="" width="{w}" height="{h}"{lazy} '
                   f'decoding="async" referrerpolicy="no-referrer"></span>')
    out.append(f'{indent}  <span class="tx"><span class="kick">{e(label)}</span><b class="hl">{e(st["h"])}</b>')
    if kind == "lead" and st.get("t"):
        out.append(f'{indent}    <span class="tease">{e(st["t"])}</span>')
    elif kind == "txt" and desc:
        out.append(f'{indent}    <span class="tease sm">{e(desc)}</span>')
    out[-1] += "</span>"
    out.append(f"{indent}</a>")
    return out


def topics_html():
    """The strongest ways in, part way down the landing page: a numbered list of headlines."""
    e = lambda s: html.escape(s, quote=False)
    info = {f: (text, desc) for _, _, _, links in GROUPS for f, text, desc in links}
    out = ["<!-- topics -->", '<nav class="topics" aria-labelledby="tp-h">',
           '  <h3 class="tp-h" id="tp-h">Start with these</h3>', '  <ol class="tp-list">']
    for f in STARTERS:
        text, desc = info[f]
        out.append(f'    <li><a href="{f}" data-keep-state><b>{e(STORIES[f]["h"])}</b>'
                   f'<span class="kick">{e(text)}</span></a></li>')
    out.append("  </ol>")
    count = sum(len(links) for _, _, _, links in GROUPS)
    out.append(f'  <a class="tp-all" href="#explore">See all {count} topics</a>')
    out.append("</nav>")
    out.append("<!-- /topics -->")
    return "\n".join(out)


def explore_html():
    """Every topic page on the landing page, in the same groups as the menu, as news-style story cards."""
    e = lambda s: html.escape(s, quote=False)
    out = ["<!-- explore -->"]
    used = []
    for n, (gid, long_label, _, links) in enumerate(GROUPS, 1):
        label = {f: text for f, text, _ in links}
        desc = {f: d for f, _, d in links}
        files = [f for f, _, _ in links]
        lay = FRONT[gid]
        out.append(f'  <h3 class="x-h"><span class="x-n" aria-hidden="true">{n:02d}</span>{e(long_label)}</h3>')
        if lay["kind"] == "row":
            out.append(f'  <div class="explore front row n{len(files)}">')
            for f in files:
                out += story_html(f, label[f], "pic", "    ")
                used.append(STORIES[f]["photo"])
        else:
            placed = [lay["lead"]] + lay["pics"] + lay["text"]
            assert sorted(placed) == sorted(files), f"FRONT[{gid}] must place every page in the group once"
            cls = f'explore front lead-{len(lay["pics"])}' + (" flip" if lay.get("flip") else "")
            out.append(f'  <div class="{cls}">')
            out += story_html(lay["lead"], label[lay["lead"]], "lead", "    ")
            out.append('    <div class="pics">')
            for f in lay["pics"]:
                out += story_html(f, label[f], "pic")
            out.append("    </div>")
            out.append('    <div class="txts">')
            for f in lay["text"]:
                out += story_html(f, label[f], "txt", desc=desc[f])
            out.append("    </div>")
            used += [STORIES[f]["photo"] for f in [lay["lead"]] + lay["pics"]]
        out.append("  </div>")
    credits = "; ".join(
        f'<a href="https://www.geograph.org.uk/photo/{pid}" target="_blank" rel="noopener">{e(PHOTOS[pid][0])}</a> '
        f"by {e(PHOTOS[pid][1])}" for pid in used)
    out.append(f'  <p class="note x-credits">Photos from Geograph, each under a '
               f'<a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a> '
               f"licence: {credits}.</p>")
    out.append("<!-- /explore -->")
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
        new = re.sub(r"<!-- explore -->.*?<!-- /explore -->", lambda m: explore_html(), new, flags=re.S)
        about = ('<!-- about -->\n  <p class="about-link"><a href="about.html" data-keep-state>'
                 'About this site: who made it, how figures are checked, and what the words mean</a></p>\n<!-- /about -->')
        new = re.sub(r"\n?<!-- about -->.*?<!-- /about -->", "", new, flags=re.S)
        if p.name != "about.html":
            new = new.replace('<footer><div class="wrap">', '<footer><div class="wrap">\n' + about, 1)
        if p.name in NEXT:
            new = new.replace("<footer>", next_html(p.name) + "\n\n<footer>", 1)
        if new != text:
            p.write_text(new, encoding="utf-8")
            print("updated", p.name)


if __name__ == "__main__":
    main()
