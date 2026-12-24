import releases from './releases.json'
import { notes } from './notes.js'
import { products } from './products.js'

/** Releases grouped by day, newest first. Old releases without a note are left out; new ones always show. */
const all = products.flatMap((product) => {
  const list = releases[product.repo] ?? []
  const written = notes[product.repo] ?? {}
  const newest = list.filter((r) => written[r.tag]).map((r) => r.date).sort().at(-1) ?? ''
  return list.filter((r) => written[r.tag] || r.date > newest).map((r) => ({ ...r, product, note: written[r.tag] }))
})
export const days = Object.entries(Object.groupBy(all, (r) => r.date)).sort(([a], [b]) => b.localeCompare(a))

/** The latest version of each program, newest first. */
export const latest = products.map((product) => ({ product, ...(releases[product.repo] ?? [])[0] })).filter((r) => r.tag).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)
