# Real-estate-portal

A sleek, mobile-responsive personal branding website for a Singapore real estate consultant, built with **Next.js 14 (App Router) + Tailwind CSS**.

## Tech stack

- **Next.js 14** (App Router, JavaScript)
- **Tailwind CSS 3** (custom design system)
- **Plus Jakarta Sans / Montserrat / Inter** via Google Fonts
- Dummy JSON data — swap listings/launches/agent info without touching components

## Design system

- Background: dark slate / charcoal (`#0a0f1a` base)
- Surfaces: white/cream (`#fbf8f3`) on key cards
- Accents: warm gold (`#f5c044`) gradient
- Typography: Plus Jakarta Sans (body), Montserrat (display)
- Smooth scrolling, fade-up entrance animations, animated WhatsApp button

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into ./out  (ready for GitHub Pages)
npm start
```

## Pages / sections (single-page, hash navigation)

| Section | Anchor |
|---|---|
| Hero with quick search | `#home` |
| New Launches (filterable: Region × District) | `#new-launches` |
| For Sale (filterable: Type × Price band, photo gallery) | `#for-sale` |
| Financial Calculators (ABSD+BSD, Affordability, Budget Matrix, Mortgage, Cash Proceeds, X-Value) | `#calculators` |
| SG Real Estate Guide (tabbed: HDB / Private / Legal) | `#guide` |
| About Me + Testimonials + Video | `#about` |
| Contact form + WhatsApp CTA | `#contact` |

## Calculators (6 tools)

| # | Tool | Use case |
|---|---|---|
| 1 | **ABSD + BSD** | Buyer tax on stamp duty + ABSD by citizenship and property count |
| 2 | **Affordability & Loan** | Quick ballpark of max property price (simple) |
| 3 | **Buyer Budget Matrix** | Detailed affordability with income haircut, MSR/TDSR, downpayment split |
| 4 | **Mortgage Repayment** | Monthly installment over 25/30 yrs tenure |
| 5 | **Seller Cash Proceeds** | Net cash to bank after loan, multi-CPF refund, fees & SSD |
| 6 | **X-Value Estimator** | Search by postal / estate / condo for indicative market value |

A small category chip above the tab bar shows the active tool's category (Buyer Tools / Seller Tools / Market Insights).

## Calculator formulas

- **BSD** — Singapore tiered: 1% first $180k, 2% next $180k, 3% next $640k, 4% next $500k, 5% next $1.5M, 6% thereafter.
- **ABSD** — SC: 0/20/30%, PR: 5/30/30%, Foreigner: 60% (any count).
- **Affordability** — TDSR 55% private / MSR 30% HDB-EC, indicative 3.5% over 25–30 yrs.
- **Buyer Budget Matrix** — variable income haircut 30% (70% counted). Max price = min(cash/5%, (cash+CPF)/20%, loan/LTV). Identifies which constraint binds.
- **Mortgage** — standard amortization `M = P · r(1+r)ⁿ / [(1+r)ⁿ − 1]`.
- **Seller Cash Proceeds** — Net = Price − Loan − ΣCPF − Commission − GST − Legal − SSD − HDB Levy − Loan Penalty. SSD rates per spec: 16/12/8/4% years 1–4, then 0% (private only). CPF accrued interest at 2.5% OA.
- **X-Value** — lowPSF / medianPSF / highPSF × user-entered sqft; district benchmark shown alongside.

## Swapping dummy data

Edit the JSON files in `/data`:
- `data/newLaunches.json` — new launch cards
- `data/forSale.json` — resale listings
- `data/agent.json` — bio, stats, testimonials
- `data/xValue.json` — X-Value estimator dataset (HDB estates, condo projects, district PSF averages)

No component code changes required — every field is read from these files.

## GitHub Pages deployment

This repo is configured as a **project site** at `https://ziziyia.github.io/Real-estate-portal/`.

Workflow: `.github/workflows/deploy.yml` builds the static export on every push to `main` and publishes it to GitHub Pages via the official `actions/deploy-pages` action.

To enable Pages on a fresh repo:
1. Push this code to GitHub (see below).
2. On GitHub, go to **Settings → Pages** and set **Source = "GitHub Actions"**.
3. The `Deploy to GitHub Pages` workflow will build and deploy automatically.

## Pushing from a fresh clone

```bash
# After creating the empty repo on GitHub:
git init -b main
git add -A
git commit -m "Initial commit"
git remote add origin https://github.com/ziziyia/Real-estate-portal.git
git pull --rebase origin main   # only if GitHub auto-created a README
git push -u origin main
```