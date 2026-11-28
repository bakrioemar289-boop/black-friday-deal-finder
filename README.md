# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/bakrioemar289-boop/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/bakrioemar289-boop/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A fast, single static page that finds real Black Friday deals — built for the make.fun Black Friday deal finder bounty.

- Owner: bakrioemar289-boop
- Repository: black-friday-deal-finder
- Referral code: {referral_code}

## What it is

34 real Black Friday deals from 6 stores (Amazon, Walmart, Best Buy, Target, Kohl's, Home Depot) across 11 categories. Every deal lists the product, the store, the sale price, the usual price, the discount, a link to the product at the store, and when and where its price was checked. Each deal carries an honest signal — new low, strong price, or routine sale — with the evidence for it.

Deals were read on 28 Nov 2026 in deals sources that name the store and the price. Nothing is invented: a deal appears only when a source showed its product, store, sale price and usual price.

## How it works

`app/` is plain static files — no build step, no network loads. Search, category, store and discount filters, and sorting by discount, saving, price or name, all run in the browser. The same product at several stores is shown on its card ("Also at …").

## Run it

```
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` directly.

To hand it in:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## License

MIT. See `LICENSE`.
