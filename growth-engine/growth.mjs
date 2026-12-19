#!/usr/bin/env node
// Catalit Growth OS (minimal). Zero dependencies, Node 20+.
//   node growth-engine/growth.mjs <tenders|leads|content|report> ...
// Data lives in JSON files under data/ (git-ignored; keep private). Nothing is published or sent automatically.
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA = process.env.GROWTH_DATA_DIR || join(ROOT, 'data')
mkdirSync(DATA, { recursive: true })

const load = (f, d) => (existsSync(join(DATA, f)) ? JSON.parse(readFileSync(join(DATA, f), 'utf8')) : d)
const save = (f, v) => writeFileSync(join(DATA, f), JSON.stringify(v, null, 2))
const log = (action, detail = '') => appendFileSync(join(DATA, 'activity.log.jsonl'), JSON.stringify({ at: new Date().toISOString(), action, detail }) + '\n')
const cfg = (p) => JSON.parse(readFileSync(join(ROOT, 'config', p), 'utf8'))
const id = () => Math.random().toString(36).slice(2, 8)
const today = () => new Date().toISOString().slice(0, 10)
const daysLeft = (d) => (d ? Math.ceil((new Date(d) - new Date(today())) / 864e5) : null)

function parseArgs(argv) {
  const pos = [], opt = {}
  for (let i = 0; i < argv.length; i++) argv[i].startsWith('--') ? (opt[argv[i].slice(2)] = argv[++i] ?? true) : pos.push(argv[i])
  return { pos, opt }
}

// ---------- Tender Radar ----------
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 }
function guessDeadline(text) {
  const iso = text.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/); if (iso) return iso[0]
  const dmy = text.match(/\b(\d{1,2})[\/-](\d{1,2})[\/-](20\d{2})\b/); if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`
  const mon = text.match(/\b(\d{1,2})[ -]([A-Za-z]{3})[a-z]*[ -,]*(20\d{2})\b/); if (mon && MONTHS[mon[2].toLowerCase()]) return `${mon[3]}-${String(MONTHS[mon[2].toLowerCase()]).padStart(2, '0')}-${mon[1].padStart(2, '0')}`
  return null
}
function score(text) {
  const kws = cfg('keywords/tender-keywords.json').keywords
  const t = text.toLowerCase(); const hits = kws.filter((k) => t.includes(k.toLowerCase()))
  return { score: Math.min(100, hits.length * 25), hits }
}
function parseFeed(xml) {
  const tag = (s, n) => (s.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`, 'i')) || [, ''])[1].replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ').trim()
  return [...xml.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi)].map((m) => ({ title: tag(m[0], 'title'), link: tag(m[0], 'link') || (m[0].match(/href="([^"]+)"/) || [, ''])[1], text: tag(m[0], 'description') || tag(m[0], 'summary') }))
}
function addTender(db, t) {
  if (db.some((x) => (t.link && x.link === t.link) || x.title === t.title)) return false
  const text = `${t.title} ${t.text || ''}`
  const s = score(text)
  db.push({ id: id(), title: t.title, link: t.link || '', source: t.source || 'manual', deadline: t.deadline || guessDeadline(text), ...s, status: 'new', verified: false, added: today() })
  return true
}
async function tenders(sub, pos, opt) {
  const db = load('tenders.json', [])
  if (sub === 'fetch') {
    let added = 0
    for (const src of cfg('sources/tender-sources.json').sources.filter((s) => s.enabled && s.feed)) {
      // `feed` must be an OFFICIAL feed/API URL (or local file) that you have confirmed you may use.
      const xml = /^https?:/.test(src.feed) ? await (await fetch(src.feed)).text() : readFileSync(src.feed, 'utf8')
      for (const it of parseFeed(xml)) added += addTender(db, { ...it, source: src.name }) ? 1 : 0
    }
    save('tenders.json', db); log('tenders.fetch', `added ${added}`); console.log(`Added ${added}. (Sources need "enabled": true and a "feed" in config/sources/tender-sources.json)`)
  } else if (sub === 'add') {
    const ok = addTender(db, { title: pos[0], link: opt.link, deadline: opt.deadline, text: opt.text || '' })
    save('tenders.json', db); log('tenders.add', pos[0]); console.log(ok ? 'Added.' : 'Duplicate, skipped.')
  } else if (sub === 'verify' || sub === 'status') {
    const t = db.find((x) => x.id === pos[0]); if (!t) return console.log('Not found')
    if (sub === 'verify') t.verified = true; else t.status = pos[1]
    save('tenders.json', db); log(`tenders.${sub}`, pos.join(' ')); console.log('Updated.')
  } else {
    const rows = db.filter((t) => !['skipped', 'closed'].includes(t.status) && (daysLeft(t.deadline) ?? 1) >= 0).sort((a, b) => b.score - a.score || (a.deadline || 'z').localeCompare(b.deadline || 'z'))
    console.log(rows.map((t) => `${t.id}  score ${String(t.score).padStart(3)}  ${t.deadline ? daysLeft(t.deadline) + 'd left' : 'deadline ?'}  ${t.verified ? '[verified]' : '[VERIFY MANUALLY]'}  ${t.title}`).join('\n') || 'No open tenders.')
  }
}

// ---------- Leads ----------
const SIGNALS = { funding: 30, hiring: 20, launch: 20, 'ai-announcement': 25, tender: 30, expansion: 15, 'poor-website': 10, referral: 40 }
function leads(sub, pos, opt) {
  const db = load('leads.json', [])
  if (sub === 'add') {
    const sigs = String(opt.signal || '').split(',').filter(Boolean)
    db.push({ id: id(), company: pos[0], signals: sigs, score: Math.min(100, sigs.reduce((n, s) => n + (SIGNALS[s] || 5), 0)), note: opt.note || '', stage: 'new', next: opt.next || null, added: today() })
    save('leads.json', db); log('leads.add', pos[0]); console.log('Added.')
  } else if (sub === 'stage') {
    const l = db.find((x) => x.id === pos[0]); if (!l) return console.log('Not found'); l.stage = pos[1]; if (opt.next) l.next = opt.next
    save('leads.json', db); log('leads.stage', pos.join(' ')); console.log('Updated.')
  } else {
    console.log(db.filter((l) => !['won', 'lost'].includes(l.stage)).sort((a, b) => b.score - a.score).map((l) => `${l.id}  score ${String(l.score).padStart(3)}  ${l.stage.padEnd(10)} ${l.next ? 'next ' + l.next : ''}  ${l.company}  [${l.signals.join(',')}]`).join('\n') || 'No open leads.')
    console.log(`\nSignals: ${Object.keys(SIGNALS).join(', ')}`)
  }
}

// ---------- Content queue (human approval gate) ----------
function content(sub, pos, opt) {
  const db = load('content.json', [])
  if (sub === 'add') {
    db.push({ id: id(), title: pos[0], channel: opt.channel || 'linkedin', status: 'draft', due: opt.due || null, added: today() })
    save('content.json', db); log('content.add', pos[0]); console.log('Added as draft.')
  } else if (['approve', 'done'].includes(sub)) {
    const c = db.find((x) => x.id === pos[0]); if (!c) return console.log('Not found')
    if (sub === 'done' && c.status !== 'approved') return console.log('Only approved items can be marked published.')
    c.status = sub === 'approve' ? 'approved' : 'published'; save('content.json', db); log(`content.${sub}`, c.title); console.log(`${c.title}: ${c.status}`)
  } else console.log(db.filter((c) => c.status !== 'published').map((c) => `${c.id}  ${c.status.padEnd(9)} ${c.channel.padEnd(9)} ${c.due || ''}  ${c.title}`).join('\n') || 'Queue empty.')
}

// ---------- Weekly report ----------
function report() {
  const t = load('tenders.json', []), l = load('leads.json', []), c = load('content.json', [])
  const open = t.filter((x) => (daysLeft(x.deadline) ?? 1) >= 0 && !['skipped', 'closed'].includes(x.status))
  const md = [`# Growth report – ${today()}`, '',
    `## Tenders (${open.length} open) — verify eligibility manually`,
    ...open.sort((a, b) => b.score - a.score).slice(0, 10).map((x) => `- [${x.score}] ${x.title} — ${x.deadline ? daysLeft(x.deadline) + ' days left' : 'deadline unknown'} ${x.verified ? '' : '(unverified)'}`),
    '', `## Leads to follow up`, ...l.filter((x) => !['won', 'lost'].includes(x.stage)).sort((a, b) => b.score - a.score).slice(0, 10).map((x) => `- [${x.score}] ${x.company} (${x.stage})${x.next ? ' — next: ' + x.next : ''}`),
    '', `## Content`, `- Awaiting approval: ${c.filter((x) => x.status === 'draft').length}`, `- Approved, not yet published: ${c.filter((x) => x.status === 'approved').length}`,
    '', '## Prioritize next week', '- Review top unverified tenders', '- Contact highest-scoring leads', '- Approve and publish queued content'].join('\n')
  mkdirSync(join(DATA, 'reports'), { recursive: true }); writeFileSync(join(DATA, 'reports', `${today()}.md`), md); log('report'); console.log(md)
}

const { pos, opt } = parseArgs(process.argv.slice(2))
const [cmd, sub, ...rest] = pos
const args = rest
const help = `Catalit Growth OS (minimal)
  tenders [list] | fetch | add "title" [--link u --deadline YYYY-MM-DD --text ...] | verify <id> | status <id> <skipped|bidding|closed>
  leads   [list] | add "Company" --signal funding,hiring [--note ... --next YYYY-MM-DD] | stage <id> <contacted|call|proposal|won|lost>
  content [list] | add "Title" --channel linkedin [--due YYYY-MM-DD] | approve <id> | done <id>
  report`
if (cmd === 'tenders') await tenders(sub && sub !== 'list' ? sub : 'list', args, opt)
else if (cmd === 'leads') leads(sub && sub !== 'list' ? sub : 'list', args, opt)
else if (cmd === 'content') content(sub && sub !== 'list' ? sub : 'list', args, opt)
else if (cmd === 'report') report()
else console.log(help)
