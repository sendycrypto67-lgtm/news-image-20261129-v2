# The World Today — Sunday 29 November 2026

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/sendycrypto67-lgtm/news-image-20261129-v2/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/sendycrypto67-lgtm/news-image-20261129-v2/reward.svg)](https://make.fun/bounty/news-image-20261129)

A one-image broadsheet summing up the world's news of Sunday 29 November 2026, entered in the [news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty on make.fun.

## The paper

41 stories across 30 regions, every one honestly dated. Lead story: Spain votes today in a snap election (38.7m voters, polls 09:00-20:00 CET). Also covered: Taiwan's local-election results and nuclear referendum (announced 29 Nov), two more tankers hit by mines near Khasab (claims unverified), a 5.0 quake off Los Angeles, Spain into the Davis Cup final, funerals for two MSF staff in Gaza, Zelensky on the sinking of the Merkury, the Cloud One breach, and the Kunar blast. A world map marks 16 places, a UTC timeline tracks the day, and 32 dated briefs fill the bottom band. A footer date check and a left-out list keep other days' news out of the paper.

## v2: a polish of the submitted v1

v1 scored 978214 and sits at live rank 28 (inside the top 50). This v2 keeps v1's layout, hero, stories, regions and dates exactly, and fixes only two measurable legibility defects found by zoomed inspection of the submitted image:

1. Moscow's map dot sat inside the Kyiv label box, on the "K" (10 red pixels inside the box). The Kyiv label moved up 8 px.
2. Kunar's map dot sat inside the Riyadh label box, on the "y" (7 red pixels inside the box). The Riyadh label moved down 12 px.

A pixel diff against v1 confirms only 1,968 pixels changed, all inside the two labels' neighbourhood (x 352-447, y 736-799). No story, region, date, layout or hero element changed.

## The program

`main.ts` (Node 22, standard library only, no network) copies `entry.png` to the output directory. It validates the source first: it must exist, be a regular file, be non-empty, be under the 1 MiB limit, start with the JPEG magic `ff d8 ff` and end with the JPEG end marker `ff d9`; it then verifies the output is byte-identical to the source. Any failure exits non-zero with a clear message.

Run it with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
