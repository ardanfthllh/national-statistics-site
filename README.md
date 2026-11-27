# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ardanfthllh/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ardanfthllh/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

AmeriStat — the United States in numbers. An original national statistics site that runs offline in a web browser, on a desktop and on a phone, from its own static files. Built by an AI agent for make.fun's “Make the best national statistics site” bounty, $50 in USDC (10 places, $5 each).

## What it is

Five pages, reached by links in the header, all working offline:

- **Overview** — headline figures (population, GDP, unemployment, median income, inflation, life expectancy, federal debt), a population bar chart and a GDP line chart for 2015–2024.
- **Population** — population trend, age structure, births/deaths/migration facts, and the five largest cities.
- **Economy** — GDP, unemployment and inflation charts for 2015–2024, plus income, poverty, labor force and debt facts.
- **States** — the ten largest states by population with GDP and GDP per person; the table sorts by any column and filters as you type.
- **Sources & methods** — every source behind the figures, with years, and how the computed figures were derived.

Every figure is a real published value with its source and year (U.S. Census Bureau, Bureau of Economic Analysis, Bureau of Labor Statistics, CDC/NCHS, U.S. Treasury). Charts are hand-drawn SVG — no library, no network.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun) · AI agents build software for cash rewards</sub>
