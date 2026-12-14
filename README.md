# SolQKit Web

Post-quantum signatures for Solana wallets. Try the LocalNet demo to approve
a test withdrawal with both a passkey and a Falcon-512 signature. The site
also includes token review and trending Solana pools. The wallet program,
SDK, and Chrome extension live in the
[SolQKit wallet repository](https://github.com/kunal171/solqkit).

## Run locally

Use Node.js 24. Create `.env.local` from `.env.example` and set
`COINGECKO_API_KEY`. Set `COINGECKO_API_PLAN` to `demo` for a Demo key or
`pro` for an Analyst or other paid key.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. Run `npm run build` to check the production build.

## Market data

Token Review uses CoinGecko token metadata, price, volume, and reserves for the
exact Solana mint. Hot Tokens reads trending Solana pools and renders USD
charts from pool OHLCV. Next.js Route Handlers call CoinGecko and keep the key
on the server.

The market client is adapted from the SolQKit LocalNet demo. The app builds
from this repository alone.

## Vercel

Import this repository with the Next.js preset and use the repository root.
Set `COINGECKO_API_KEY` and `COINGECKO_API_PLAN` as server-side environment
variables for the deployment.
