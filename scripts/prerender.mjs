// Build sonrası: her rota için kendi <head>'ine sahip statik bir HTML üretir
// ve sitemap.xml'i yazar.
//
// Neden gerekli? Vite tek bir index.html üretir; tüm rotalar aynı başlığı,
// aynı açıklamayı ve aynı canonical adresi paylaşır. Google JavaScript
// çalıştırabilse de, taramanın ilk adımında gördüğü HTML budur — her sayfanın
// kendi başlığı ve kanonik adresi daha ilk baytta doğru olmalı.
//
// Sayfanın gövdesini sunucuda render etmiyoruz (three.js/framer-motion buna
// uygun değil); yalnızca <head> rotaya göre yeniden yazılıyor. Gövdeyi React
// istemcide dolduruyor.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const dataDir = path.join(root, 'src', 'data')

const readJson = (f) => JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'))

const pagesData = readJson('pages.json')
const products = readJson('products.json').items
const sectors = readJson('sectors.json').items

const SITE = pagesData.siteUrl
const P = pagesData.pages

/** Rota listesi — hem HTML üretimi hem sitemap bunu kullanır. */
const routes = [
  { path: P.home.path, title: P.home.title, description: P.home.description, priority: '1.0', changefreq: 'weekly' },
  { path: P.levitasyon.path, title: P.levitasyon.title, description: P.levitasyon.description, priority: '0.9', changefreq: 'monthly' },
  { path: P.urunler.path, title: P.urunler.title, description: P.urunler.description, priority: '0.9', changefreq: 'weekly' },
  { path: P.sektorler.path, title: P.sektorler.title, description: P.sektorler.description, priority: '0.8', changefreq: 'monthly' },
  { path: P.sss.path, title: P.sss.title, description: P.sss.description, priority: '0.7', changefreq: 'monthly' },
  ...products.map((p) => ({
    path: `/urunler/${p.slug}`,
    title: p.seoTitle,
    description: p.seoDescription,
    image: p.image,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...sectors.map((s) => ({
    path: `/sektorler/${s.slug}`,
    title: s.seoTitle,
    description: s.seoDescription,
    priority: '0.7',
    changefreq: 'monthly',
  })),
]

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

/** <head> içindeki belirli bir etiketi, rotaya göre yeniden yazar. */
function rewriteHead(html, route) {
  const url = SITE + (route.path === '/' ? '/' : route.path)
  const image = SITE + (route.image ?? pagesData.defaultImage)
  const title = escapeHtml(route.title)
  const description = escapeHtml(route.description)

  const swaps = [
    [/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`],
    [/<meta name="description" content="[\s\S]*?"\s*\/>/, `<meta name="description" content="${description}" />`],
    [/<link rel="canonical" href="[\s\S]*?"\s*\/>/, `<link rel="canonical" href="${url}" />`],
    [/<meta property="og:url" content="[\s\S]*?"\s*\/>/, `<meta property="og:url" content="${url}" />`],
    [/<meta property="og:title" content="[\s\S]*?"\s*\/>/, `<meta property="og:title" content="${title}" />`],
    [/<meta property="og:description" content="[\s\S]*?"\s*\/>/, `<meta property="og:description" content="${description}" />`],
    [/<meta property="og:image" content="[\s\S]*?"\s*\/>/, `<meta property="og:image" content="${image}" />`],
    [/<meta name="twitter:title" content="[\s\S]*?"\s*\/>/, `<meta name="twitter:title" content="${title}" />`],
    [/<meta name="twitter:description" content="[\s\S]*?"\s*\/>/, `<meta name="twitter:description" content="${description}" />`],
    [/<meta name="twitter:image" content="[\s\S]*?"\s*\/>/, `<meta name="twitter:image" content="${image}" />`],
  ]

  let out = html
  for (const [pattern, replacement] of swaps) {
    if (!pattern.test(out)) {
      throw new Error(
        `prerender: index.html içinde beklenen etiket bulunamadı — ${pattern}\n` +
          'index.html değiştiyse scripts/prerender.mjs da güncellenmeli.'
      )
    }
    out = out.replace(pattern, replacement)
  }
  return out
}

let written = 0
for (const route of routes) {
  const html = rewriteHead(template, route)
  const outPath =
    route.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.path.replace(/^\//, ''), 'index.html')

  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, html)
  written++
}

// ── sitemap.xml ──────────────────────────────────────────────────────────────
const today = new Date().toISOString().slice(0, 10)
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes
    .map((r) => {
      const url = SITE + (r.path === '/' ? '/' : r.path)
      return (
        '  <url>\n' +
        `    <loc>${url}</loc>\n` +
        `    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>${r.changefreq}</changefreq>\n` +
        `    <priority>${r.priority}</priority>\n` +
        '  </url>'
      )
    })
    .join('\n') +
  '\n</urlset>\n'

fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

console.log(`prerender: ${written} sayfa yazıldı, sitemap.xml ${routes.length} URL içeriyor.`)
