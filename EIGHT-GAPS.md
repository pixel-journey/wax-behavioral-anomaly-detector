# Seven exact gaps score 80. Eight are capped at 98.

A sample shorter than `5`, or fewer than `4` intervals, returns `25` and does not use the spread. After that, a coefficient of variation of `0` starts at `80`.

| Intervals | Std-dev | CV | Sample | Score |
| --- | --- | --- | --- | --- |
| `3` | `0` | `0` | `100` | `25` |
| `7` | `0` | `0` | `5` | `80` |
| `8` | `0` | `0` | `5` | `98` |
| `8` | `2` | `0` | `5` | `80` |
| `8` | `5` | `1` | `29` | `20` |
| `8` | `5` | `1` | `30` | `25` |

The extra `20` for a near-zero standard deviation starts at `8` intervals and only when the standard deviation is under `2`. A standard deviation of exactly `2` does not pay it. The extra `5` for a long sample starts at `30`. On perfectly regular data that extra is invisible, because the score is already capped at `98`.

This file does not decide who is a bot.
