// Writes every page as complete HTML, so that search engines and previews see the text without running JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { GITHUB, KOFI, paths, render, text } from '../.ssr/entry-server.js'

const SITE = 'https://xspartan155x.github.io'
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const save = (file, html) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html) }

function html(page, lang) {
  const [title, description] = text[lang].meta[page]
  const url = paths[page] && SITE + paths[page][lang]
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    ...(url ? [
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="it" href="${SITE}${paths[page].it}" />`,
      `<link rel="alternate" hreflang="en" href="${SITE}${paths[page].en}" />`,
      `<link rel="alternate" hreflang="x-default" href="${SITE}${paths[page].en}" />`,
      `<meta property="og:url" content="${url}" />`,
    ] : ['<meta name="robots" content="noindex" />']),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Spartan Tools" />',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${SITE}/img/og.jpg" />`,
    `<meta property="og:locale" content="${lang === 'it' ? 'it_IT' : 'en_US'}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ')
  return template.replace('lang="it"', `lang="${lang}"`).replace('<!--head-->', () => head).replace('<!--app-->', () => render({ page, lang }))
}

const urls = []
for (const page in paths) for (const lang of ['it', 'en']) {
  save(`dist${paths[page][lang]}index.html`, html(page, lang))
  urls.push(SITE + paths[page][lang])
}
save('dist/404.html', html('notFound', 'it'))

// Short addresses to share: /kofi/ and /github/
for (const [name, to] of [['kofi', KOFI], ['github', GITHUB]]) save(`dist/${name}/index.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${name === 'kofi' ? 'Ko-fi' : 'GitHub'}, Spartan Tools</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${to}"></head><body><a href="${to}">${to}</a></body></html>
`)
save('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`)
save('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
rmSync('.ssr', { recursive: true, force: true })
console.log(`${urls.length} pages written`)
