# Deploy Donna to Cloudflare Pages (donna.dashable.dev)

## Pre-reqs

- `wrangler` CLI installed: `npm i -g wrangler` (or use the local devDep)
- Cloudflare account that owns `dashable.dev`
- `ANTHROPIC_API_KEY` (optional but recommended — without it, the API returns
  raw template scaffolds; with it, Donna does a prose polish pass)

## One-time

```bash
wrangler login
```

## Deploy

```bash
pnpm install
pnpm build
npx @cloudflare/next-on-pages
npx wrangler pages deploy .vercel/output/static \
  --project-name=donna \
  --branch=main
```

## Attach custom domain

```bash
npx wrangler pages domain add donna.dashable.dev --project-name=donna
```

## Set secrets

```bash
npx wrangler pages secret put ANTHROPIC_API_KEY --project-name=donna
# optional, for Gemini toggle:
npx wrangler pages secret put GOOGLE_API_KEY --project-name=donna
```

## Local dev

```bash
pnpm install
cp .env.example .env.local   # fill in ANTHROPIC_API_KEY
pnpm dev                     # http://localhost:3000
```

## Without API keys

The `/api/draft` endpoint returns the raw template scaffold (a fully-formed
Original Petition for Divorce) with TX Family Code cites in the right places.
The `/api/intake` endpoint returns a friendly offline message. Set
`ANTHROPIC_API_KEY` to enable the Claude prose pass + intake chat.
