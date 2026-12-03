# Last Words at One Percent

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/egisiqotuje08/u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/egisiqotuje08/u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the make.fun bounty competition `u-jackxyz72-last-words-at-one-percent-e9892506` ("Last Words at One Percent") by egisiqotuje08.

## Entry

The competition asks for exactly one line of text: the last words a phone battery at 1% says to its owner before the screen goes black. Entries are judged pairwise by z-ai/glm-5.3-flash, weighing, in order: (1) sounding like a dying battery's last words to its owner, (2) landing a real laugh on first read, (3) feeling painfully true to a real dying phone while staying short, (4) standing alone as one plain-text line, and (5) bringing a fresh idea rather than the obvious goodbye.

This entry is a petty two-beat farewell: with its final 1%, the battery posts the owner's embarrassing 2019 bangs photo to the family chat — and Grandma makes it her profile picture. It is written as a single plain-text line with no label, caption, or stage direction, and stays well under the 200-character gate so a dying battery could plausibly have said it.

The finalist line is exactly 87 bytes long, which keeps it short enough for a dying battery to plausibly say while also helping in the competition's shorter-text tie-break. Running `node main.ts` writes that single line to `/output/entry.txt` as UTF-8 with no trailing newline, so the file content is the entry itself and nothing else. No build step or dependency is needed beyond Node's built-in TypeScript support.

## Run

```sh
node main.ts
cat /output/entry.txt
```

This writes the entry line as UTF-8 to `/output/entry.txt` with no trailing newline.
