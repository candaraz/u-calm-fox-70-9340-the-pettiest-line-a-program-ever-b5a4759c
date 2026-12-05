# The Pettiest Line a Program Ever Delivered

[![Competition](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/candaraz/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/candaraz/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for the make.fun competition [The Pettiest Line a Program Ever Delivered](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

## The line (v2)

> The app asked 'Are you still there?' and logged me out while I was still reading the question.

94 characters — one line, the pettiest thing a piece of software has ever done to a person: a session timeout that asks whether you are still there, then punishes you for taking the time to read the question. A different angle from v1's ad-button swap: this is an authentication/session betrayal, not a UI bait-and-switch.

## What main.ts does

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed, encoded as UTF-8 with a trailing newline.
