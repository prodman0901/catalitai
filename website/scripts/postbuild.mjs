// Runs after `vite build`. GitHub Pages is static, so we:
//  1. write a real index.html per route with page-specific <title>/meta/canonical (SEO + no-JS crawlers),
//  2. write dist/404.html (SPA fallback for unknown URLs, noindex),
//  3. generate dist/sitemap.xml from the same route metadata used by the app.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { PAGES, NOT_FOUND_META, ORIGIN } from '../src/config/seo.ts'

const dist = new URL('../dist/', import.meta.url).pathname
const base = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function render(meta, { noindex = false } = {}) {
  const url = ORIGIN + (meta.path === '/' ? '/' : meta.path)
  let h = base
  h = h.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  h = h.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
  h = h.replace(/(<meta name="robots" content=")[^"]*(")/, `$1${noindex ? 'noindex,follow' : 'index,follow'}$2`)
  h = h.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  h = h.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
  h = h.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
  h = h.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  h = h.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`)
  h = h.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
  return h
}

for (const p of PAGES) {
  if (p.path === '/') { writeFileSync(join(dist, 'index.html'), render(p)); continue }
  const dir = join(dist, p.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), render(p))
}
mkdirSync(join(dist, 'stats'), { recursive: true })
writeFileSync(join(dist, 'stats', 'index.html'), render({ path: '/stats', title: 'Stats | Catalit AI', description: 'Site statistics.' }, { noindex: true }))
writeFileSync(join(dist, '404.html'), render(NOT_FOUND_META, { noindex: true }))

const today = new Date().toISOString().slice(0, 10)
const urls = PAGES.map((p) => `  <url><loc>${ORIGIN}${p.path === '/' ? '/' : p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
console.log(`postbuild: ${PAGES.length} route pages, 404.html, sitemap.xml`)
