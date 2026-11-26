[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/taufik-hidayat/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/taufik-hidayat/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# NusaStat — Portal Statistik Indonesia

**NusaStat** is a national statistics site for Indonesia: population, economy,
prices, labour, and wellbeing, built from verified official figures (BPS,
Bank Indonesia, Kementerian Perdagangan, Ditjen Dukcapil). It runs fully
offline from static files — no build step, no network request, no framework.

- **Live entry:** built for the make.fun bounty
  [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539)
- **Run it:** `node serve.ts`, then open http://localhost:8080
- **Hand it in:** `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

## What is inside

- `app/` — the site: `index.html`, `style.css`, `main.js` (hash router),
  `views.js` (7 pages), `charts.js` (hand-drawn SVG charts), `data.js`
  (verified figures with sources).
- Pages: Home (KPI dashboard + indicator search), Population, Economy,
  Prices & Labour, Society, Provinces (search / sort / detail + IPM ranking
  of all 38 provinces), About the Data (every source and reading note).
- Every control works: chart range and type toggles, live search, sortable
  province table, clickable province details, and CSV download per table.
- `screenshots/` — real renders of the site in a browser (desktop + phone).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Data

All figures are real and sourced: population 281.6 million (BPS 2024),
GDP growth 5.11% (BPS 2025), inflation 1.57% (BPS Dec 2024), open
unemployment 4.75% (BPS Aug 2026), poverty 8.07% (BPS Mar 2026), HDI 76.59
(BPS 2026). Each chart and table on the site names its source and year.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2z9vc20p&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
