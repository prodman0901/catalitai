# Growth OS (minimal)

One dependency-free CLI, `growth.mjs` (Node 20+). Three small tools and a weekly report. Data is stored as JSON in `data/`
(git-ignored — keep it private; do not commit leads or tenders to a public repo). Every action is appended to `data/activity.log.jsonl`.

```bash
node growth-engine/growth.mjs                       # help
node growth-engine/growth.mjs tenders add "Portal development" --deadline 2027-01-31 --link https://…
node growth-engine/growth.mjs tenders               # ranked shortlist + days left
node growth-engine/growth.mjs tenders verify <id>   # after you check eligibility in the official documents
node growth-engine/growth.mjs leads add "Acme Ltd" --signal funding,hiring --next 2027-01-10
node growth-engine/growth.mjs content add "Why AI pilots stall" --channel linkedin
node growth-engine/growth.mjs content approve <id>  # human gate; only approved items can be marked published
node growth-engine/growth.mjs report                # weekly Markdown report -> data/reports/
```

- **Tender Radar:** scores tenders against `config/keywords/tender-keywords.json`. `tenders fetch` reads only sources in
  `config/sources/tender-sources.json` that you set `"enabled": true` **and** give an official `feed` (RSS/Atom URL or local file) after
  confirming the portal's terms. Everything is marked *verify manually*.
- **Leads:** signal-weighted score (funding, hiring, launch, AI announcement, tender, referral…) and a simple stage pipeline.
- **Content:** draft → approved → published. It does not post anything; you publish, then mark done.

Not included (by design): scraping, automated outreach/comments, email sending. See [`docs/GROWTH_OS.md`](../docs/GROWTH_OS.md) for later phases.
