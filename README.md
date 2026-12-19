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

Pages: Home · Services · Industries · Government & Tenders · About · Contact · 404.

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
- Company details/contacts: `src/config/site.ts` and env vars. Anything shown as a dashed `[placeholder]` must be replaced with **verified** information.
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
5. Optionally add public config as **Repository variables** (not secrets): `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_FORM_ENDPOINT`, `VITE_FORM_ALLOW_ATTACHMENTS`, `VITE_ANALYTICS_*` (see `website/.env.example`).

> `VITE_*` values are bundled into the public site. Never put private keys there.

## Contact form — integration required

GitHub Pages is static; it cannot receive form posts. The form therefore works in two modes:

1. **With `VITE_FORM_ENDPOINT`** (e.g. a Formspree/Basin/Getform form URL, or your own serverless endpoint): the form POSTs there, with a honeypot field, loading/success/error states and a visible email fallback on failure.
2. **Without it (current default):** submitting opens a pre-filled `mailto:` to `VITE_CONTACT_EMAIL`. Nothing pretends to be sent.

Attachments appear only when `VITE_FORM_ALLOW_ATTACHMENTS=true`, and only work if your provider supports uploads on your plan. For tenders and sensitive documents, prefer a secure upload channel you control.
`hello@catalitai.com` is a **placeholder** — create that mailbox or change the variable.

## Analytics & conversion tracking
Optional, cookieless (Plausible or Umami). Set `VITE_ANALYTICS_*`. Events: `cta_click` (every CTA button, with label/page), `form_start`, `form_submit`, `form_error`. Nothing loads when unconfigured.

## Remaining configuration checklist
- [ ] Confirm/replace the contact email, phone, address, business hours.
- [ ] Provide verified company/registration details (About, Government pages) — or leave the placeholders.
- [ ] Set up the form endpoint.
- [ ] Configure DNS and enable HTTPS.
- [ ] Add analytics provider; submit `sitemap.xml` to Google Search Console.
- [ ] Replace text logo with official asset if/when available; add LinkedIn URL.
- [ ] Review all copy: it describes capabilities only; no clients, certifications or statistics are claimed.
