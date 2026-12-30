# Low interval variance raises a soft anomaly score

> **Trust:** `educational-reference`  
> **Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

**One-sentence goal:** Teach a pure anomaly score that rises when inter-arrival intervals are highly regular (low CV / near-zero std-dev), with scripted versus organic demos — without claiming a bot verdict.

**Real code:** `npm test`. **Does not** ban or treat the score as proof.

Seven exact gaps score `80`. Eight are capped at `98`. A standard deviation of `2` stays at `80`. A spread-out sample of `29` scores `20` and `30` scores `25`. [EIGHT-GAPS.md](EIGHT-GAPS.md).

The course is [EDUCATION.md](EDUCATION.md) (beginner, intermediate, masterclass).

## What is true (executed)

| Rule | Result |
| --- | --- |
| scripted 60 s demo (28) | anomalyScore `98`, level `high`, flags `near-zero-variance` and `high-anomaly` |
| organic demo (28) | anomalyScore `56`, level `elevated`, flag `neutral` |
| sample shorter than 5 | score `25` |
| `compareAnomalies(scripted, organic)` | scoreDelta `42`, aHigher true |
| perfectly regular series | capped at `98`. The +20 for near-zero std-dev cannot push it to 100. |
| `7` exact gaps | score `80`. `8` exact gaps are capped at `98`. A std-dev of `2` stays at `80`. |
| spread-out sample | `29` scores `20`. `30` scores `25`. |

## What is in the repo

| Piece | Role |
| --- | --- |
| `examples/engines.ts` | intervals, stats, anomaly formula, flags, demos, **compare** |
| `examples/engines.test.ts` | scripted high, organic lower, compare |
| `examples/live/` | optional Hyperion helpers (not in unit tests) |
| `app/page.tsx` | interactive demo |
| Docs | EDUCATION · POLICY · ARCHITECTURE · VERIFICATION-LOG |

## Run

```bash
npm install
npm test
npm run dev
```

## Best practice and the opposite

**Do** keep the engines pure.  
**Do** treat the score as one weak signal.  
**Do** corroborate with other data before any action.

**Do not** ban from the score alone.  
**Do not** claim a high score proves automation.  
**Do not** ignore the small-sample return of 25.

## Related

- `wax-organic-activity-fingerprinter` (inverse: high CV → higher HCI)
- `wax-temporal-behavior-heatmap`

MIT — Pixel Journey
