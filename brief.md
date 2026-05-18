# Donna — build brief

## What shipped (v0.1)

### Core

- Next.js 16 + TS strict scaffold (no `any`)
- Tailwind 4 + minimal Tailwind-only styling
- Anthropic SDK as default model provider; runs without a key
- MIT license, ATTRIBUTION crediting Will Chen / Mike OSS
- Three-page web app: `/`, `/intake`, `/draft`
- Two API routes: `/api/intake`, `/api/draft`
- `wrangler.toml` + Cloudflare Pages config

### Donna persona (3 modes)

- Core persona (voice rules)
- Intake persona (structured questions → JSON matter record)
- Draft persona (pleading-drafting rules)
- Tone: "calmly competent, no fluff. Donna Paulsen's energy, not her dialogue."
- Hard rule: no fabricated statute cites. When unsure, say so.

### Corpus

- Vendored TX Family Code (Titles 1, 5, 6) — 445 lines of `sections.ts`, covering Chapters 6, 7, 102, 153, 154, 156, 161, 162
- Keyword retrieval (no vector DB; fine for ~50 sections)
- All 254 counties recognized; 5 populated with real local rules (Harris, Dallas, Bexar, Travis, Tarrant)
- Other 249 return `populated: false` and trigger a UI warning

### Templates

- Divorce petition scaffold (TX Family Code Ch. 6) — full caption, paragraphs 1-9, prayer, signature block
- Other pleading types (Answer, Motion for Temp Orders, SAPCR, Mod Petition) route to the same scaffold for v0.1 with a "// Donna: template not yet implemented" prefix

### Claude Code skill

- Installed at `~/.claude/skills/donna/SKILL.md`
- Mirrors web app's persona + corpus quick-reference + county quick-reference
- Invocable via `/donna` in any Claude Code session

### Launch posts (drafts)

- `LAUNCH-TX-BAR.md` — TX State Bar Family Law Section listserv post
- `LAUNCH-REDDIT.md` — r/TexasLawyers post

## Pre-flight at time of build

- `gh auth status`: ✓ authed as sboghossian
- `wrangler whoami`: ✗ not authed (run `wrangler login`)
- `ANTHROPIC_API_KEY`: ✗ missing in shell env

## What this means for ship

- Code, repo creation, and push will succeed.
- Cloudflare Pages deploy requires `wrangler login` first.
- API works offline — draft endpoint returns the raw template scaffold (still useful); intake returns a friendly offline message. Set `ANTHROPIC_API_KEY` for full Donna prose pass.

## What's stubbed / next (v0.2 backlog)

| Feature                                          | v0.1 status                               | v0.2 plan                                                                                      |
| ------------------------------------------------ | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Voice-match from uploaded prior pleadings        | Hook exists in `draft.ts`; no extractor   | Build `lib/voice-match.ts` — extract sentence length, common phrases, formality score from PDF |
| Conflict check (CSV upload + fuzzy match)        | Not built; `fuse.js` already a dep        | Build `lib/conflict-check.ts` and `/api/conflict-check`                                        |
| Deadline tracker (TX-specific)                   | Not built                                 | Build `lib/deadline-tracker.ts` with the 60-day, 30-day, 6-month rules                         |
| Auto case-management chart (PDF)                 | Not built; `@react-pdf/renderer` is a dep | Build `lib/case-management-chart.tsx`                                                          |
| Model toggle (Claude / Gemini / BYO)             | Anthropic only                            | Wire `lib/models/` with a UI toggle                                                            |
| County coverage beyond top 5                     | 249 counties unpopulated                  | Crowdsource via PRs from real TX lawyers                                                       |
| All pleading templates (Answer, MTO, SAPCR, Mod) | Petition only                             | Clone the scaffold pattern for each                                                            |
| Clio / MyCase / PracticePanther API integrations | CSV import works                          | OAuth + REST stubs                                                                             |

## Deploy commands (copy/paste)

```bash
cd /Users/stephanemacmini/Documents/Code/donna
pnpm install
pnpm build
npx @cloudflare/next-on-pages
wrangler login   # one-time
npx wrangler pages secret put ANTHROPIC_API_KEY --project-name=donna
npx wrangler pages deploy .vercel/output/static --project-name=donna --branch=main
npx wrangler pages domain add donna.dashable.dev --project-name=donna
```

## Rescue notes

Initial agent build died at tool call 20 with `API Error: 400 Output blocked by content filtering policy` while authoring corpus / template content (likely CPS or domestic-violence adjacent prose). At time of death, the foundation was in place:

- Persona ✓
- TX Family Code corpus ✓ (445 lines)
- County-override interface ✓ (but no county files written)

Stephane-side takeover finished:

- 5 populated county files (harris, dallas, bexar, travis, tarrant)
- `_all-counties.ts` with all 254
- `lib/templates/divorce-petition.ts`
- `lib/draft.ts` orchestrator
- `/api/draft` and `/api/intake` routes
- All 3 UI pages
- Launch posts
- `wrangler.toml`, `.env.example`, `DEPLOY.md`
- Claude Code skill at `~/.claude/skills/donna/SKILL.md`
- README, brief, ATTRIBUTION
- Git init + push

TS clean (`npx tsc --noEmit -p .` returns no errors).
