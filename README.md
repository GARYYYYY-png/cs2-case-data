# CS2 case data

Open data on Counter-Strike 2 weapon cases from [unboxedcases.com](https://www.unboxedcases.com): the official case odds, the skins in every case by rarity, what each case returns at today's prices, and the full output of a 10,000,000-open simulation.

Free to use under [CC BY 4.0](LICENSE). Credit "unboxedcases.com" with a link.

[![Case value today, from unboxedcases.com](https://www.unboxedcases.com/api/public/badge/case-ev)](https://www.unboxedcases.com/cases/best-to-open)

## The official odds

All CS2 weapon cases share the same five odds. Perfect World, Valve's publisher in China, published them on September 11, 2017. They are the only official odds for weapon cases.

| Rarity | Chance | About 1 in | Weight (of 782) |
| --- | ---: | ---: | ---: |
| Mil-Spec (blue) | 79.92% | 1.25 | 625 |
| Restricted (purple) | 15.98% | 6.3 | 125 |
| Classified (pink) | 3.20% | 31 | 25 |
| Covert (red) | 0.64% | 156 | 5 |
| Rare special (gold, knife or gloves) | 0.26% | 391 | 2 |

The weights are our reading of the published percentages, which they fit exactly. Valve has never published weights. One drop in ten is StatTrak.

Valve has never published odds for souvenir packages, sticker capsules, wear (float), patterns or Sealed Terminal offers.

Full explanation: [CS2 case odds](https://www.unboxedcases.com/cases/odds).

## Files

| File | What it is |
| --- | --- |
| [`data/odds.json`](data/odds.json) | The odds table above as JSON, with weights and 1-in-N figures. |
| [`data/cases.json`](data/cases.json) | All 42 weapon cases: release year, whether the case still drops, and every skin in it by rarity. |
| [`data/case-ev/`](data/case-ev) | One file per day from December 12, 2026: the expected value of every case that day (open cost, average value back, return, chance of profit). Added every night. |
| [`data/case-ev-history/`](data/case-ev-history) | Daily values for every case since August 25, 2026, one file per month. |
| [`data/state-of-cs2-cases/`](data/state-of-cs2-cases) | The monthly [State of CS2 cases](https://www.unboxedcases.com/research/state-of-cs2-cases) report as JSON, one file per month from November 2026: every case's return and price at the start and end of the month, the UBX-100 skin index and the biggest skin moves. |
| [`data/case-ev-history.csv`](data/case-ev-history.csv) | The same history as one flat table: date, case, open cost, expected value, return, chance of profit. |
| [`data/unboxing-study-2026-08.json`](data/unboxing-study-2026-08.json) | Per-case results of 10,000,000 simulated opens, seeded and reproducible. Write-up: [the study](https://www.unboxedcases.com/research/10-million-unboxings). |

## Live data

A scheduled job adds the day's values here every morning, around 05:20 UTC. The live numbers move with the market and are free to fetch, with no key.

| Endpoint | What it returns |
| --- | --- |
| `GET https://www.unboxedcases.com/api/public/odds` | The official odds. |
| `GET https://www.unboxedcases.com/api/public/case-ev` | Expected value of every case today. |
| `GET https://www.unboxedcases.com/api/public/case-ev/history?case=chroma-2-case` | Daily history for one case. |
| `GET https://www.unboxedcases.com/api/public/badge/case-ev?case=chroma-2-case` | The case card above as an SVG image. |

Details: [Data & API](https://www.unboxedcases.com/data).

## How the numbers are made

- **Odds** are the 2017 Perfect World figures.
- **Prices** are medians of recent Skinport sales at the cheapest wear, refreshed every night. Treat them as estimates.
- **Open cost** is the case's market price plus Valve's key at $2.49.
- **Expected value** multiplies each possible drop by its chance and adds it up. Skins inside one rarity are assumed equally likely. Valve has not confirmed that split.

## Show a case on your page

```html
<a href="https://www.unboxedcases.com/cases/chroma-2-case">
  <img src="https://www.unboxedcases.com/api/public/badge/case-ev?case=chroma-2-case"
       width="420" height="150" alt="Chroma 2 Case value today, from unboxedcases.com">
</a>
```

Swap `chroma-2-case` for any `slug` in `data/cases.json`.

## Corrections

**December 13, 2026.** Values for the 12 cases with Doppler knives (Chroma 1 to 3, Gamma 1 and 2, Spectrum 1 and 2, Prisma 1 and 2, Operation Riptide, Dreams & Nightmares and Fever) were too high. Rare Doppler phases like Ruby, Sapphire and Emerald were counted as extra knives in the case instead of versions of the one Doppler, which roughly doubled what those cases seemed to return. Every day back to August 25, 2026 was recalculated from the recorded skin prices. Other cases did not change. Details: [unboxedcases.com/data](https://www.unboxedcases.com/data#corrections).

## Credit and corrections

Credit "unboxedcases.com" with a link to the page or file you used, and date your quote. Found something wrong? Email hello@unboxedcases.com or open an issue.

Unboxedcases.com is an independent CS2 reference, started by Gary in 2026. [About the site](https://www.unboxedcases.com/about).
