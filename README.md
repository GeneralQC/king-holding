# KING HOLDING

A minimal editorial-style public website for KING HOLDING, built with Next.js 15 and React 19.

## Included
- Responsive public-facing landing page
- Investment philosophy section
- Portfolio overview placeholder (no unverified holdings)
- Performance placeholder (no fabricated returns)
- Investment journal placeholder
- Contact link to X
- Ivory, navy and muted-gold visual system

## Run locally
Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: Next.js (usually detected automatically).
4. Build command: `npm run build`.
5. Deploy.

## Important data notes
This is the initial frontend shell only. It does not connect to Webull, Supabase, or any market-data provider yet.
No holdings, share quantities, cost basis, portfolio value, or performance figures have been invented.
Replace the X profile URL in `app/page.tsx` with the intended public account.
Do not add private API keys or account credentials to this repository.

## Planned next phase
- Supabase Auth for owner-only administration
- Private holdings table and public-safe portfolio view
- Monthly performance upload, validation, approval and publishing
- Market data worker and provider integration (subject to data licensing / redistribution rights)
- Public read-only access with Row Level Security
