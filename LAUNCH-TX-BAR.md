# TX State Bar Family Law Section listserv post (draft)

Subject: Free open-source TX family-law drafting assistant — looking for 10 beta lawyers

Colleagues,

I'm Stephane Boghossian. I'm not a Texas lawyer — I'm a builder. I just released **Donna**, a free, open-source Texas family-law assistant for solo divorce attorneys and small-firm paralegals.

What it does today (v0.1):

- Drafts the Original Petition for Divorce with TX Family Code § 6.001 / § 6.301 cites in the right places.
- Walks new-client intake (matter type, venue, UCCJEA flags, conflict-check list).
- Applies county-specific local rules and standing orders for Harris, Dallas, Bexar, Travis, and Tarrant. Warns explicitly when the county is one of the other 249.
- Voice: calmly competent, no fluff. Donna does not invent statutes. When she's not sure, she says so.

What it costs: $0. Forever. MIT licensed.

What it isn't: a Westlaw replacement, a research engine, or a substitute for your judgment. Every draft ends with `// Donna draft — review before filing.`

Tech: built in a day on top of Will Chen's Mike (open-source legal-AI scaffold) plus a vendored TX Family Code corpus.

I'm looking for **10 TX family-law solos** willing to try it on real (anonymized) matter facts and tell me where it falls short. In return, you get a fast feedback loop, your county added to the populated list, and your name in the README if you want it.

Live: https://donna.dashable.dev (once deployed — see GitHub for status)
Source: https://github.com/sboghossian/donna

Reply to this thread or DM me directly.

Stephane
Head of Growth, HAQQ Legal AI
