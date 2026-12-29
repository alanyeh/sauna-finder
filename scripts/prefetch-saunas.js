import { withKoveLocations } from '../src/lib/koveLocations.js';
import { normalizeSaunaCity } from '../src/lib/cities.js';
// Build-time sauna data snapshot.
//
// Runs before `vite build` (via prebuild npm script). Fetches all saunas from
// Supabase and writes them to src/data/saunas-prebuilt.json. That file is
// imported by SaunaDataContext so the initial React render — both during
// prerendering and during client hydration — starts from the same data.
//
// This fixes hydration mismatches: without it, prerender has real saunas
// baked in while the client's first render has an empty array (Supabase
// hasn't responded yet), causing every city page's sauna count, list items,
// and JSON-LD to differ.
//
// After hydration, SaunaDataContext still refetches from live Supabase, so
// newly-added saunas show up for real users between deploys.
//
// The snapshot is validated before writing: a broken dataset here would be
// baked into the prerendered HTML that crawlers index, so fail the build
// loudly instead of shipping it.

import { writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { config as loadDotenv } from 'dotenv'
import { isMobileSauna, isPublicSauna } from '../src/lib/saunaQuality.js'
import { createClient } from '@supabase/supabase-js'

const __dirname = dirname(fileURLToPath(import.meta.url))
loadDotenv({ path: resolve(__dirname, '..', '.env.local') })

const url = process.env.VITE_SUPABASE_URL
const key = process.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) {
  console.error('[prefetch-saunas] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY missing — cannot prebuild sauna data.')
  process.exit(1)
}

const supabase = createClient(url, key)

// Supabase caps a single select at 1,000 rows and truncates silently beyond
// that, so page through with .range() instead of one select.
const PAGE_SIZE = 1000
// Only read public assets from our own production origin. Never evaluate bundle code.
const origin = 'https://sauna-finder.kommasauna.com'
async function productionSnapshot(request = fetch) {
  async function read(path) {
    const response = await request(origin + path, { redirect: 'error', signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error('Snapshot request failed: ' + response.status)
    return response.text()
  }
  const html = await read('/')
  const entry = html.match(/<script\b[^>]*\bsrc=["'](\/assets\/index-[\w-]+\.js)["']/)?.[1]
  const pattern = /\/assets\/saunas-prebuilt-[\w-]+\.json/
  const path = html.match(pattern)?.[0] || (entry && (await read(entry)).match(pattern)?.[0])
  if (!path) throw new Error('No public sauna snapshot found on production')
  const rows = JSON.parse(await read(path))
  const ids = new Set()
  if (!Array.isArray(rows) || rows.length < 100) throw new Error('Incomplete sauna snapshot')
  for (const row of rows) {
    if (!row?.name || row.id == null || ids.has(String(row.id)) || 'review_notes' in row)
      throw new Error('Invalid public sauna snapshot')
    ids.add(String(row.id))
  }
  console.log('[prefetch-saunas] Recovered', rows.length, 'public venues from', path)
  return rows
}

const saunas = []
for (let from = 0; ; from += PAGE_SIZE) {
  const { data, error } = await supabase
    .from('saunas')
    .select('*')
    .order('id', { ascending: true })
    .range(from, from + PAGE_SIZE - 1)

  if (error) {
    console.warn('[prefetch-saunas] Supabase unavailable. Using the deployed public snapshot.', error.message)
    const previous = await productionSnapshot()
    saunas.length = 0
    for (const row of previous) saunas.push(row)
    break
  }
  saunas.push(...data)
  if (data.length < PAGE_SIZE) break
}

// ─── Validation gate ────────────────────────────────────────────────────────
const MIN_TOTAL_ROWS = 100 // catastrophic-loss floor; well below the ~374 live rows
const errors = []
const warnings = []

if (saunas.length < MIN_TOTAL_ROWS) {
  errors.push(`only ${saunas.length} rows fetched (expected at least ${MIN_TOTAL_ROWS}) — refusing to bake a gutted dataset into the site`)
}

const seenPlaceIds = new Map()
for (const s of saunas) {
  if (!s.name) errors.push(`row id=${s.id} has no name`)
  if (!s.city_slug) warnings.push(`"${s.name}" (id=${s.id}) has no city_slug — it will not appear on any city page`)
  if (!isMobileSauna(s) && (s.lat == null || s.lng == null)) warnings.push(`"${s.name}" (id=${s.id}) is missing lat/lng — it will not appear on the map`)
  if (s.place_id) {
    const prior = seenPlaceIds.get(s.place_id)
    if (prior) errors.push(`duplicate place_id ${s.place_id}: "${prior.name}" (id=${prior.id}) and "${s.name}" (id=${s.id})`)
    seenPlaceIds.set(s.place_id, s)
  }
}

for (const w of warnings) console.warn(`[prefetch-saunas] WARN: ${w}`)
if (errors.length > 0) {
  for (const e of errors) console.error(`[prefetch-saunas] ERROR: ${e}`)
  console.error(`[prefetch-saunas] Validation failed (${errors.length} error${errors.length === 1 ? '' : 's'}) — build aborted.`)
  process.exit(1)
}

// Strip fields the UI never reads so they don't ride in the client bundle.
// (The live client refetch still returns full rows, so admin editing keeps
// access to every column.)
const slimmed = withKoveLocations(saunas).filter(isPublicSauna).map(({ updated_at, review_notes, ...rest }) => normalizeSaunaCity(rest))

if (slimmed.length < MIN_TOTAL_ROWS) throw new Error('Insufficient public venues')
const outPath = resolve(__dirname, '..', 'src', 'data', 'saunas-prebuilt.json')
await mkdir(dirname(outPath), { recursive: true })
await writeFile(outPath, JSON.stringify(slimmed, null, 2), 'utf8')

const cityCount = new Set(slimmed.map((s) => s.city_slug)).size
console.log(`[prefetch-saunas] Wrote ${slimmed.length} saunas across ${cityCount} cities → src/data/saunas-prebuilt.json${warnings.length ? ` (${warnings.length} warnings)` : ''}`)
