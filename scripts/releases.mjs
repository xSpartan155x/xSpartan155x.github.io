// Reads the releases from GitHub into src/data/releases.json. If GitHub does not answer, the committed file stays as it is.
import { readFileSync, writeFileSync } from 'node:fs'
import { products } from '../src/data/products.js'

const file = new URL('../src/data/releases.json', import.meta.url)
const old = JSON.parse(readFileSync(file, 'utf8'))
const headers = { accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) }
const out = {}
for (const { repo } of products) {
  try {
    const res = await fetch(`https://api.github.com/repos/xSpartan155x/${repo}/releases?per_page=30`, { headers })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const list = (await res.json()).filter((r) => !r.draft && !r.prerelease).map((r) => ({ tag: r.tag_name, date: r.published_at.slice(0, 10), url: r.html_url }))
    out[repo] = list.length ? list : old[repo]
  } catch (e) {
    console.warn(`${repo}: ${e.message}, keeping the saved releases`)
    out[repo] = old[repo]
  }
}
writeFileSync(file, JSON.stringify(out, null, 2) + '\n')
