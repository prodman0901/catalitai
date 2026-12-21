# Catalit AI

Corporate website for **Catalit AI** (`catalitai.com`) plus planning for the internal *Growth OS*.

```
website/         React + Vite + TypeScript + Tailwind v4 site (deployed to GitHub Pages)
growth-engine/   Minimal Growth OS CLI (tenders, leads, content queue, weekly report)
config/          Keyword / source config for future engines
docs/GROWTH_OS.md  Growth system plan, phasing and guardrails
.github/workflows/deploy.yml  Build + deploy website to GitHub Pages
```

## Website

Stack: React 19, Vite, TypeScript, Tailwind CSS v4, React Router, Framer Motion, Lucide. Fonts are self-hosted (no third-party requests).

Pages: Home · Services · Industries · Government & Enterprises · About · Contact · 404.

```bash
cd website
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:5173
npm run build                # typecheck + build + prerender routes + sitemap
npm run preview
```

### What the build does
`scripts/postbuild.mjs` writes a real `index.html` per route (page-specific title, description, canonical, Open Graph),
`404.html` (SPA fallback, noindex) and `sitemap.xml`. Page metadata lives in `src/config/seo.ts`.

### Editing content
- Company details/contacts: `src/config/site.ts` and env vars. The site shows only facts we actually have (name, email, capabilities). Do not add phone, address, registrations or credentials until they are real and verified.
- Services / industries / process: `src/data/*.ts`.
- Logo: `src/components/Logo.tsx` (text-based; swap for an official asset later).
- Organization JSON-LD in `index.html` contains only name/URL/description. Add address, `sameAs`, etc. once verified.

## Deployment — free GitHub URL (current)

1. Settings → Pages → Source: **GitHub Actions**; push to `main` (or run the workflow manually).
2. The site is served at `https://prodman0901.github.io/catalitai/` (workflow sets `VITE_BASE=/catalitai/`).
3. Canonical URLs, sitemap and Open Graph tags still point at `catalitai.com` for when the domain is connected.

## Deployment — later, with catalitai.com

1. Push to the `main` branch of the GitHub repository.
2. **Settings → Pages → Source: GitHub Actions.** The workflow builds `website/` and deploys it.
3. **Custom domain:** copy `docs/CNAME.catalitai.com` to `website/public/CNAME`, set repository variable `VITE_BASE` to `/`. In Settings → Pages set the custom domain and, once DNS resolves, enable **Enforce HTTPS**.
4. **DNS (not assumed configured).** At your registrar:
   - Apex `catalitai.com`: `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and optional `AAAA` per GitHub docs).
   - `www`: `CNAME` → `<github-user>.github.io`.
   - Verify current values in the [GitHub Pages docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). HTTPS certificates are issued after DNS propagates.
5. Optionally add public config as **Repository variables** (not secrets): `VITE_CONTACT_EMAIL`, `VITE_FORM_ENDPOINT`, `VITE_FORM_ALLOW_ATTACHMENTS`, `VITE_ANALYTICS_*` (see `website/.env.example`).

> `VITE_*` values are bundled into the public site. Never put private keys there.

## Project chat (replaces the contact form)

Every "Discuss / Start a project" button opens a small floating chat window (`ProjectChat`). It is a **scripted, guided intake**, not an AI: it asks
project type, name, organization, email, description, and optional timeline, budget and phone, validates answers, shows a review summary, and sends
**only after the visitor confirms**. The contact details page (`/contact`) lists the direct email and details.

GitHub Pages is static and cannot receive submissions, so delivery works in two modes:

1. **With `VITE_FORM_ENDPOINT`** (a Formspree/Basin/Getform URL, or your own serverless endpoint): the answers are POSTed there, with success and error states.
   Create the form in the provider with notifications going to `catalit.global@gmail.com`, then add the URL as a repository variable.
2. **Without it (current default):** Send opens the visitor's email app with a pre-filled message to `catalit.global@gmail.com`. It does not pretend to be sent.

The brand email is `VITE_CONTACT_EMAIL` (defaults to `catalit.global@gmail.com`). Attachments are not collected in the chat; ask senders to reply with files.

## Analytics & conversion tracking
Optional, cookieless (Plausible or Umami). Set `VITE_ANALYTICS_*`. Events: `cta_click` (every CTA button, with label/page), `chat_start`, `chat_submit`, `chat_error`. Nothing loads when unconfigured.

## Remaining configuration checklist
- [ ] Set up the form endpoint so chats are delivered without the visitor's email app.
- [ ] Configure DNS and enable HTTPS.
- [ ] Add analytics provider; submit `sitemap.xml` to Google Search Console.
- [ ] Replace text logo with official asset if/when available; add LinkedIn URL.
- [ ] Review all copy: it describes capabilities only; no clients, certifications or statistics are claimed.

## Built-in analytics (no setup)

The site counts page views, sessions, new visitors, sources, devices and CTA/chat events using anonymous counters (`website/src/lib/counter.ts`, no cookies, no personal data, respects Do Not Track). View them at `/stats` (not linked or indexed). Visiting `/stats` once in a browser excludes that browser from counts. Counters are public and indicative only; for audited analytics set `VITE_ANALYTICS_*` (Plausible/Umami).
