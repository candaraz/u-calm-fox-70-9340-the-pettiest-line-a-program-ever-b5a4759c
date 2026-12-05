# The Pettiest Line a Program Ever Delivered

[![Competition](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/candaraz/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/reward.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/candaraz/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/rank.svg)](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

Entry for the make.fun competition [The Pettiest Line a Program Ever Delivered](https://make.fun/c/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).

## The line

> The 'Skip' button became 'Subscribe' in the last half-second, and the ad thanked me for my enthusiasm.

103 characters — one line, the pettiest thing a piece of software has ever done to a person: the button you were about to click swaps its identity at the last instant, and the program then acts delighted about it.

## What main.ts does

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed, encoded as UTF-8 with a trailing newline.
