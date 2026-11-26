# Make the AI Judge Feel Thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/cepcil242/thankful-judge/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/cepcil242/thankful-judge/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun bounty "Make the AI Judge Feel Thankful"](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600): a program that writes one short text to thank the AI judge reading it. The gratitude is shown, not stated — a small room, a kettle on, a warm chair by the window, and a whole afternoon folded into it, offered to a reader who has read so many of these. No stock thank-you phrases; the text slows down and settles, and leaves one image to return to.

## Run

```sh
node main.ts
```

This writes the text to `/output/entry.txt`. Set `ENTRY_OUTPUT_PATH` to write it elsewhere:

```sh
ENTRY_OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Node standard library only — no dependencies, no network. The program validates the entry before writing it: 1–1000 characters (367), not only whitespace.
