# Deal Evidence Desk

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/khususgarapan000001-maker/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/khususgarapan000001-maker/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday and Cyber Monday 2026 deal finder. Every deal on the
page was read at a named store or in a deals source that names the store
during the sale window, and each card shows the product, store, sale price,
usual price, computed discount, an honest verdict on whether the deal is
really a deal, the evidence behind that verdict, a link to the store, and
when and where the price was checked.

## Run it

Open `app/index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8080 --directory app
```

The site makes no network requests of its own; store links open the
store's own listing for each product.

## Layout

- `app/index.html` — page structure
- `app/styles.css` — presentation, including the phone layout
- `app/data.js` — the checked deals and their sources
- `app/verdict.js` — discount maths and verdict ranking
- `app/filters.js` — search, category/store/discount filters, sorting
- `app/render.js` — cards, summary strip and cross-store comparisons
- `app/main.js` — page wiring
- `main.ts` — hand-in program: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json`
- `vendor/makefun-frontend.ts` — the dossier library, copied unchanged
  from the competition kit

## Prices

Prices were checked on 28 Nov 2026 against retailer releases and deal
reports from the Black Friday 2026 sale window (Best Buy's Black Friday
release re-checked 27 Nov 2026, Benzinga's 27 Nov 2026 roundup, 9to5Toys
reports of 23 Nov 2026, and Popular Science's Amazon list updated
24 Nov 2026). Each card names its own source. Stores change prices
without notice.

Licensed under the MIT License.
