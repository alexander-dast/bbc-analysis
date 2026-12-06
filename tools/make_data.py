import json, csv, re, sys
import os
HERE = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(HERE, "..", "data", "barb_raw.txt")
out = os.path.join(HERE, "..", "data") + os.sep

# Producer / involvement notes for well-known titles (Claude's research, editorial)
NOTES = {
 "Gavin & Stacey": "Made by Baby Cow and Fulwell 73 for the BBC; began on BBC Three",
 "Gavin and Stacey": "Made by Baby Cow for the BBC; began on BBC Three",
 "The Traitors": "Made by Studio Lambert (indie) for the BBC, from a Dutch format",
 "The Celebrity Traitors": "Made by Studio Lambert (indie) for the BBC",
 "Call the Midwife": "Made by Neal Street Productions (indie) for the BBC",
 "Line of Duty": "Made by World Productions (indie) for the BBC; began on BBC Two",
 "Bodyguard": "Made by World Productions (indie) for the BBC",
 "Vigil": "Made by World Productions (indie) for the BBC",
 "Happy Valley": "Made by Red Production Company (indie) for the BBC",
 "His Dark Materials": "Made by Bad Wolf in Cardiff for the BBC, co-produced with HBO",
 "Sherlock": "Made by Hartswood Films for the BBC, co-produced with PBS",
 "Doctor Who": "Made in-house by BBC Wales in Cardiff (Bad Wolf from 2023)",
 "Strictly Come Dancing": "Made in-house by BBC Studios; format sold to 60+ countries",
 "EastEnders": "Made in-house at BBC Elstree",
 "Only Fools and Horses": "Made in-house by BBC Comedy",
 "The Great British Bake Off": "Made by Love Productions; started on BBC Two in 2010",
 "Mrs Brown's Boys": "Made by BOC Pictures for the BBC, co-produced with RTÉ",
 "Death in Paradise": "Made by Red Planet Pictures for the BBC, co-produced with France Télévisions",
 "Planet Earth II": "Made by the BBC Natural History Unit in Bristol",
 "Blue Planet II": "Made by the BBC Natural History Unit in Bristol",
 "Walking with Dinosaurs": "Made by the BBC Science Unit",
 "Wallace & Gromit: Vengeance Most Fowl": "Made by Aardman in Bristol, commissioned by the BBC with Netflix",
 "Wallace and Gromit: A Matter of Loaf and Death": "Made by Aardman in Bristol for the BBC",
 "Neighbours": "Australian soap made by Grundy, bought in by the BBC",
 "The Trouble with Mr Bean": "Made by Tiger Aspect for ITV",
 "Downton Abbey": "Made by Carnival Films for ITV",
 "Mr Bates vs The Post Office": "Made by Little Gem for ITV",
 "Broadchurch": "Made by Kudos for ITV",
 "Who Wants to Be a Millionaire?": "Made by Celador for ITV; format sold worldwide",
 "Gladiators": "BBC revival made by Hungry Bear Media; the original ran on ITV",
 "Little Britain": "Made in-house by BBC Comedy; began on BBC Three and Radio 4",
 "Still Open All Hours": "Made in-house by BBC Comedy",
 "Casualty": "Made in-house by BBC Studios in Cardiff",
 "Eurovision Song Contest": "BBC coverage; the UK hosted in Liverpool in 2023",
 "Glastonbury": "BBC music coverage",
 "Comic Relief": "Charity telethon broadcast by the BBC",
 "Comic Relief: Red Nose Night Live": "Charity telethon broadcast by the BBC",
 "The Vicar of Dibley": "Made by Tiger Aspect for the BBC",
 "Men Behaving Badly": "Made by Hartswood Films; moved from ITV to the BBC",
 "One Foot in the Grave": "Made in-house by BBC Comedy",
 "Keeping Up Appearances": "Made in-house by BBC Comedy",
}

def genre(t):
    tl = t.lower()
    if t.startswith("Film:"): return "Film"
    if re.search(r"world cup|euro |euro 9|euro 20|championship|olympic|wimbledon|grand national|rugby|champions league|match of the day|torvill|women's euro|question of sport", tl): return "Sport"
    if re.search(r"eastenders|coronation street|emmerdale|neighbours", tl): return "Soap"
    if re.search(r"coronation|funeral|royal wedding|jubilee|queen|king's|prince|princess|news|prime ministerial|panorama|address by|oprah|the king|royal family|itn|tonight special|fireworks|happy new year", tl): return "Events & news"
    if re.search(r"planet|walking with|that's life|wish you were|this is your life", tl): return "Factual"
    if re.search(r"only fools|vicar|one foot|last of the summer|men behaving|bread|porridge|open all hours|'allo|two ronnies|mrs brown|gavin|keeping up|birds of a feather|just good friends|don't wait up|to the manor|little britain|come fly|duty free|benny hill|mr bean|shelley|one foot in|auf wiedersehen|minder", tl): return "Comedy"
    if re.search(r"doctor who|casualty|call the midwife|sherlock|line of duty|happy valley|bodyguard|vigil|his dark|death in paradise|heartbeat|frost|morse|downton|broadchurch|darling buds|bill|london's burning|forever green|taggart|magnum|seven dials|manhunt|gentle touch|salisbury|mr bates|elizabeth r", tl): return "Drama"
    if re.search(r"wallace", tl): return "Animation"
    return "Entertainment"

rows=[]; year=None
for line in open(src, encoding="utf-8"):
    line=line.strip()
    if not line: continue
    if line.startswith("#"): year=int(line[1:]); continue
    rank,title,ch,aud = line.split("|")
    tv,_,four = aud.partition("/")
    base = re.sub(r"\s*\(.*\)$","",title)
    if ch=="BBC 1":
        inv = "acquired" if (title.startswith("Film:") or base=="Neighbours") else "bbc"
    elif ch in ("BBC 1 + ITV1","Various Channels"): inv="shared"
    elif base=="The Great British Bake Off": inv="origin"
    else: inv="none"
    note = NOTES.get(base) or NOTES.get(title) or next((v for k,v in NOTES.items() if base.startswith(k+":") or base.startswith(k+" ")), "")
    if inv=="acquired" and not note: note="Bought in and shown on BBC One"
    if inv=="shared" and not note: note="Shown on the BBC and other channels at the same time"
    if inv=="origin" and not note: note=NOTES["The Great British Bake Off"]
    if base=="The Great British Bake Off" and ch=="Channel 4": note="Made by Love Productions; started on BBC Two in 2010, moved to Channel 4 in 2017"
    rows.append(dict(year=year,rank=int(rank),title=title,channel=ch,
        tv_m=float(tv) if tv else None, four_m=float(four) if four else None,
        involvement=inv, genre=genre(title), note=note))
rows.sort(key=lambda r:(-r["year"],r["rank"]))
with open(out+"top10.js","w",encoding="utf-8") as f:
    f.write("// UK top 10 programmes by year, Barb (1981-2025). Generated by make_data.py\nwindow.TOP10 = ")
    json.dump(rows,f,ensure_ascii=False,separators=(",",":"))
    f.write(";\n")
with open(out+"top10.csv","w",newline="",encoding="utf-8") as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
from collections import Counter
print(len(rows), Counter(r["involvement"] for r in rows), Counter(r["genre"] for r in rows))
