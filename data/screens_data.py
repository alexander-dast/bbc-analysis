# Rankings that include catch-up and streaming, for the TV page's
# "All screens" view. Used by tools/make_data.py to build data/screens.js.
#
# ALL_SCREENS: Ofcom Media Nations top 10s, from Barb data. Each title appears
# once, at its best-performing episode. The measure changed over time, so
# each year carries its own description and source.
# IPLAYER: BBC iPlayer's most-streamed series of the year (all episodes,
# including old series), as announced by the BBC. These count streams or
# "requests", not people, and cover BBC programmes only.

MN23 = "https://www.ofcom.org.uk/__data/assets/pdf_file/0029/265376/media-nations-report-2023.pdf"
MN24 = "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2024/media-nations-2024-uk.pdf"
MN25 = "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2025/media-nations-2025-uk-report.pdf"
MN26 = "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/media-nations/2026/media-nations-2026-uk-report.pdf"

ALL_SCREENS = {
 2025: dict(measure="Average audience of each title's best episode, counted from release to the end of 2025 on TV sets, across broadcasters, iPlayer and other catch-up, and streamers such as Netflix and Disney+",
            source=MN26, source_name="Ofcom Media Nations 2026, figure 31",
            rows=[("KPop Demon Hunters", "Netflix", 24.4, "none", "Film"),
                  ("Adolescence", "Netflix", 16.0, "none", "Drama"),
                  ("The Celebrity Traitors", "BBC", 14.8, "bbc", "Entertainment"),
                  ("The Thursday Murder Club", "Netflix", 12.1, "none", "Film"),
                  ("Moana 2", "Disney+", 11.3, "none", "Film"),
                  ("The Traitors", "BBC", 10.9, "bbc", "Entertainment"),
                  ("The Super Mario Bros. Movie", "Netflix", 10.7, "none", "Film"),
                  ("Wallace & Gromit: Vengeance Most Fowl", "BBC", 10.2, "bbc", "Animation"),
                  ("I'm a Celebrity... Get Me Out of Here!", "ITV/STV", 9.9, "none", "Entertainment"),
                  ("Gavin & Stacey: A Fond Farewell", "BBC", 9.7, "bbc", "Factual")]),
 2024: dict(measure="Average audience of each title's best episode, counted across the whole of 2024 on TV sets, across broadcasters, iPlayer and other catch-up, and streamers such as Netflix and Disney+",
            source=MN25, source_name="Ofcom Media Nations 2025, figure 29",
            rows=[("Gavin & Stacey", "BBC", 18.6, "bbc", "Comedy"),
                  ("Wallace & Gromit: Vengeance Most Fowl", "BBC", 16.9, "bbc", "Animation"),
                  ("Mr Bates vs The Post Office", "ITV/STV", 14.7, "none", "Drama"),
                  ("Minions: The Rise of Gru", "Netflix", 13.7, "none", "Film"),
                  ("Fool Me Once", "Netflix", 12.9, "none", "Drama"),
                  ("Euro 2024: Netherlands v England", "ITV/STV", 12.9, "none", "Sport"),
                  ("Euro 2024: Spain v England", "BBC", 12.5, "shared", "Sport"),
                  ("Baby Reindeer", "Netflix", 11.6, "none", "Drama"),
                  ("Moana Sing Along", "Disney+", 11.5, "none", "Film"),
                  ("The Gentlemen", "Netflix", 11.4, "none", "Drama")]),
 2023: dict(measure="Average audience of each title's best episode within 28 days, including catch-up and iPlayer, on all home devices. Ofcom ranked streamers separately: their top title, Chicken Run: Dawn of the Nugget on Netflix (7.5m), would have come 19th",
            source=MN24, source_name="Ofcom Media Nations 2024, figures 12 and 14",
            rows=[("New Year's Eve Fireworks", "BBC One", 12.1, "bbc", "Events & news"),
                  ("Happy Valley", "BBC One", 12.1, "bbc", "Drama"),
                  ("The Coronation of The King and Queen Camilla", "BBC One", 12.0, "shared", "Events & news"),
                  ("Eurovision Song Contest", "BBC One", 10.1, "bbc", "Entertainment"),
                  ("Strictly Come Dancing", "BBC One", 9.9, "bbc", "Entertainment"),
                  ("I'm a Celebrity... Get Me Out of Here!", "ITV1", 9.9, "none", "Entertainment"),
                  ("Beyond Paradise", "BBC One", 9.0, "bbc", "Drama"),
                  ("Death in Paradise", "BBC One", 8.7, "bbc", "Drama"),
                  ("Glastonbury", "BBC One", 8.4, "bbc", "Entertainment"),
                  ("Call the Midwife", "BBC One", 8.4, "bbc", "Drama")]),
 2022: dict(measure="Average audience of each title's best episode within 28 days, including catch-up and iPlayer, on all home devices. Streamers aren't in this list: Ofcom found only 48 streaming programmes passed 4 million viewers all year",
            source=MN23, source_name="Ofcom Media Nations 2023, figure 8",
            rows=[("FIFA World Cup: England v France", "ITV1", 16.1, "none", "Sport"),
                  ("The State Funeral of HM Queen Elizabeth II", "BBC One", 13.2, "shared", "Events & news"),
                  ("The Queen's Platinum Jubilee", "BBC One", 13.2, "bbc", "Events & news"),
                  ("I'm a Celebrity... Get Me Out of Here!", "ITV1", 12.5, "none", "Entertainment"),
                  ("The Tourist", "BBC One", 11.4, "bbc", "Drama"),
                  ("Happy New Year Live!", "BBC One", 11.3, "bbc", "Events & news"),
                  ("Women's Euro 2022 Final: England v Germany", "BBC One", 11.2, "bbc", "Sport"),
                  ("Trigger Point", "ITV1", 10.9, "none", "Drama"),
                  ("Strictly Come Dancing", "BBC One", 10.7, "bbc", "Entertainment"),
                  ("The Thief, His Wife and the Canoe", "ITV1", 10.1, "none", "Drama")]),
}

IPLAYER = {
 2022: dict(source="https://www.sussexexpress.co.uk/read-this/bbc-iplayers-most-watched-list-of-2022-4008362", source_name="BBC figures via Sussex Express",
            rows=[("FIFA World Cup 2022", 92.3, "BBC coverage of the tournament"),
                  ("Doctor Who", 56.1, "A brand total, counting every episode available on iPlayer"),
                  ("Peaky Blinders", 55.6, "The final series aired in 2022. A brand total, so earlier series count too")]),
 2021: dict(source="https://www.broadbandtvnews.com/2021/12/21/line-of-duty-is-bbc-iplayers-most-popular-episode-and-boxset-of-2021/", source_name="BBC figures via Broadband TV News",
            rows=[("Line of Duty", 137.0, "More than 137 million streams by mid-December, the best-performing box set of the year"),
                  ("Tokyo Olympics", 90.2, "BBC coverage of the Games")]),
 2020: dict(source="https://tellymix.co.uk/most-watched-shows-on-bbc-iplayer-in-2020-revealed-with-normal-people-topping-the-list", source_name="BBC figures via TellyMix",
            rows=[("Normal People", 63.7, "Made by Element Pictures for BBC Three and Hulu"),
                  ("Killing Eve", 39.7, "Series 3"),
                  ("MasterChef", 22.2, "Made by Shine TV for the BBC"),
                  ("The Split", 18.9, "Made by Sister Pictures for the BBC")]),
 2019: dict(source="https://www.cordbusters.co.uk/bbc-iplayer-most-popular-shows-2019/", source_name="BBC figures via Cord Busters",
            rows=[("Killing Eve", 40.4, "Series 2"),
                  ("Line of Duty", 27.4, "Series 5"),
                  ("Peaky Blinders", 26.6, "Series 5, its first on BBC One"),
                  ("Fleabag", 21.0, "Series 2, the year's most-streamed comedy")]),
 2018: dict(source="https://www.tvbeurope.com/content/bodyguard-killing-eve-named-2018s-most-popular-programmes-on-iplayer", source_name="BBC figures via TVBEurope",
            rows=[("Bodyguard", 41.3, "Its first episode was iPlayer's most-requested ever at the time"),
                  ("Killing Eve", 40.7, "Series 1, released as a box set")]),
}
