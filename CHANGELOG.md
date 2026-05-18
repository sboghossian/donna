# Changelog

All notable changes to Donna are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - 2026-05-18

### Added

- Initial v0.1 MVP shipped as one-day build.
- Donna persona system prompt (calmly competent TX family-law assistant).
- TX Family Code vendored JSON corpus (divorce / custody / CPS / adoption chapters).
- County override stubs for 254 TX counties; populated rules for top 5
  (Harris, Dallas, Bexar, Travis, Tarrant).
- Pleading & motion templates: divorce petition, divorce answer,
  divorce counter-petition, motion for temp orders, motion to compel discovery,
  custody modification petition, adoption petition, CPS answer.
- Client intake flow (Donna-led questionnaire → structured matter object).
- Conflict check via CSV upload + Fuse.js fuzzy match.
- TX family-law deadline tracker (60-day notice, 30-day temp orders,
  6-month residency, 20-day answer, etc.).
- Case-management chart PDF export via `@react-pdf/renderer`.
- Voice-match from uploaded prior pleadings (PDF → style cues → drafting prompt).
- Model toggle: Claude / Gemini / BYO API key (default Claude).
- Claude Code skill at `~/.claude/skills/donna/SKILL.md` invocable as `/donna`.
- Cloudflare Pages deploy config.

### Stubbed

- Clio / MyCase / PracticePanther API integrations (CSV import is fully working).
- eFiling integration (export PDF, lawyer uploads to eFileTexas manually).
- Persistent matter storage (matters live in localStorage for v0.1).
