# KING LONG

Public-facing investment portfolio website for KING LONG, built with Next.js 15 and React 19.

## Included
- Responsive public portfolio website
- Portfolio allocation and disclosed holdings
- Indicative unrealized returns by holding
- Performance comparison section
- Contact link to X

## Run locally
Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Use the Next.js framework preset.
4. Deploy.

## Data and privacy notes
- Review all portfolio weights, prices, return calculations, dates, and benchmark figures against the underlying source data before publishing.
- Do not expose share quantities, cost basis, account identifiers, cash balances, credentials, or other private account information.
- Do not add private API keys or account credentials to this repository.
- Clearly label hypothetical performance and distinguish it from actual account performance.
- Confirm that market-data sources and any displayed data are permitted for public redistribution.

## Project notes
The repository name and npm package name may remain `king-holding`; these are technical identifiers and do not determine the public website branding.


## Verified daily closing-price updates

The public portfolio page now reads a validated market snapshot instead of hardcoded daily return figures. It displays percentage returns only; raw share quantities, average costs, account details and closing prices are not published.

### Required Vercel environment variables

Set these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

- `PORTFOLIO_UPDATE_TOKEN`: a long random secret used to authorize an update.
- `GITHUB_TOKEN`: a GitHub token with Contents read/write access to this repository.
- `GITHUB_REPOSITORY`: optional; defaults to `GeneralQC/king-holding`.
- `GITHUB_BRANCH`: optional; defaults to `main`.

Keep both secrets private. Never put them in browser code or commit them to GitHub.

### Submit a completed Webull export

After the U.S. market has closed and the Webull export contains the confirmed close and previous close for all six holdings, send a normalized JSON payload to `POST /api/market-snapshot` with header `Authorization: Bearer <PORTFOLIO_UPDATE_TOKEN>`.

Required JSON fields:

```json
{
  "marketDate": "YYYY-MM-DD",
  "source": "Webull export",
  "holdings": [
    { "ticker": "CB", "close": 0, "previousClose": 0, "quantity": 0, "averageCost": 0 },
    { "ticker": "PDD", "close": 0, "previousClose": 0, "quantity": 0, "averageCost": 0 },
    { "ticker": "BRK.B", "close": 0, "previousClose": 0, "quantity": 0, "averageCost": 0 },
    { "ticker": "TME", "close": 0, "previousClose": 0, "quantity": 0, "averageCost": 0 },
    { "ticker": "SIRI", "close": 0, "previousClose": 0, "quantity": 0, "averageCost": 0 },
    { "ticker": "LEN", "close": 0, "previousClose": 0, "quantity": 0, "averageCost": 0 }
  ]
}
```

Replace the zero values with the actual Webull export values. The endpoint rejects incomplete or invalid six-stock submissions, calculates daily and unrealized returns and portfolio weights server-side, and writes a percentage-only public snapshot. Each successful market date is also appended to `public/data/market-history.json`; a repeated date replaces that date rather than creating a duplicate. Read the public history at `GET /api/market-history`.

**Important:** this is a secure import-and-publish workflow, not an automatic Webull account connection. A daily snapshot is updated only after a complete verified export is submitted. Do not submit intraday quotes as closing prices.
