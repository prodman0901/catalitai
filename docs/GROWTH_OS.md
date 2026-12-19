# Catalit Growth OS — plan

An internal system that helps Catalit AI (1) attract inbound demand and (2) discover outbound opportunities, and
measures which activities produce real business. **Status: planning only.** The public website (`website/`) is built;
the engines below are not.

## Two systems

| | Inbound Growth Engine | Outbound Business Intelligence Engine |
| --- | --- | --- |
| Goal | Be found by people already looking | Find organizations and projects that may need us |
| Parts | SEO, blog, LinkedIn, backlinks, directories, conversion | Tender Radar, lead signals, partners, competitor watch |

## Guardrails (apply to every engine)

1. **Human approval** before anything is published, sent, or submitted (posts, outreach, proposals, tender bids).
2. **No automated comments, connection requests or mass messaging.** Founder-led thought leadership beats volume.
3. **Public/permitted data only.** Respect each source's terms and robots.txt; prefer official feeds/APIs/alerts to scraping.
4. **Verify before relying**: tender eligibility, technical and company claims, project examples and testimonials are reviewed by a person.
5. **No fabricated social proof**: no fake reviews/case studies; testimonials only with permission.
6. **Permission-based email** with unsubscribe; comply with applicable privacy law (consent, data minimization).
7. **Secrets and personal data stay out of this repo** (use GitHub Actions secrets / a private store). If this repo is public, lead and tender data must live elsewhere.
8. **Every automated run is logged** (task, result, errors, approvals) to one activity log.

## Phasing (recommended)

| Phase | Build | Why |
| --- | --- | --- |
| 0 (done) | Website with analytics + CTA/form event hooks, per-audience contact paths | Foundation to measure against |
| 1 | **Tender Radar**, **Lead Intelligence** (signals + scoring + CRM sync), **Content Studio** (draft → review → publish queue) | Directly serve: win projects, find customers, build credibility |
| 2 | Search Console / analytics reporting, weekly growth report, competitor watch | Measure and learn |
| 3 | Backlink/directory discovery, email nurturing, partner CRM | Compounding channels |
| 4 | Reputation monitoring, developer-community monitoring, unified dashboard | Optimization |

### Phase 1 sketches

- **Tender Radar** — ingest from sources in `config/sources/tender-sources.json` (initially all disabled pending terms review),
  match `config/keywords/tender-keywords.json`, classify, extract deadlines/eligibility clauses, score, and notify before deadlines.
  Output is a *shortlist for a human* — never an automatic bid decision.
- **Lead Intelligence** — signals (funding, hiring, launches, AI announcements, tenders) → enrich with public info → score → push to CRM.
  Quality of signal over volume of emails.
- **Content Studio** — topic discovery → AI-assisted draft → mandatory technical/claims review → schedule → repurpose (blog → LinkedIn/newsletter).

## Tooling candidates (check licence + hosting/email/API costs first)

Search Console, Plausible/Umami (analytics), changedetection.io (change monitoring), RSSHub (feeds), Crawl4AI (crawling, where permitted),
Twenty/EspoCRM (CRM), Listmonk/Mautic (email), Metabase (reporting). "Open source" does not mean free to run.

## Website landing pages

Service/industry landing pages (e.g. *AI Development Company*, *MVP Development Services*) should each carry genuinely original content.
Add a few strong pages over time instead of many thin ones.

## Open decisions

- Public vs private repository for `growth-engine/` and `data/`.
- CRM choice and hosting.
- Which tender sources permit automated access.
