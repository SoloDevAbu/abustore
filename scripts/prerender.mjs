import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { checkCommerce, renderDocument, renderLlms, routes, practiceFiles } from '../.build/render.js'

function productionOrigin(env) {
  if (env.ABU_INDEXABLE !== 'true') return
  if (env.CF_PAGES === '1' && env.CF_PAGES_BRANCH !== (env.ABU_PRODUCTION_BRANCH || 'main')) return
  const url = new URL(env.ABU_SITE_ORIGIN || '')
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password ||
      !url.hostname.includes('.') || /(?:^|\.)(localhost|test|example|invalid)$/.test(url.hostname)) {
    throw new Error('ABU_SITE_ORIGIN must be the final public HTTPS origin without a path.')
  }
  return url.origin
}

const problems = checkCommerce()
if (problems.length) throw new Error('Fix src/config/commerce.ts before building:\n- ' + problems.join('\n- '))

const origin = productionOrigin(process.env)
const template = await readFile('dist/index.html', 'utf8')
const paths = new Set()
for (const route of routes) {
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(route.path) || paths.has(route.path)) {
    throw new Error('Invalid or duplicate route: ' + route.path)
  }
  paths.add(route.path)
  const file = join('dist', route.path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, renderDocument(template, route, origin))
}
const samplePaths = new Set()
for (const sample of practiceFiles) {
  if (!/^\/samples\/[a-z0-9-]+\/[a-z0-9-]+\.(json|txt)$/.test(sample.path) || samplePaths.has(sample.path)) {
    throw new Error('Invalid or duplicate practice file: ' + sample.path)
  }
  samplePaths.add(sample.path)
  const file = join('dist', sample.path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, sample.content, 'utf8')
}
await writeFile('dist/404.html', renderDocument(template))
// Everything is open to every crawler. The AI search crawlers are named so the intent is explicit
// and so a later rule for other bots does not catch them by accident.
const searchBots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot']
const robots = searchBots.map((bot) => 'User-agent: ' + bot + '\n').join('') + 'Allow: /\n\nUser-agent: *\nAllow: /\n' +
  (origin ? '\nSitemap: ' + origin + '/sitemap.xml\n' : '')
await writeFile('dist/robots.txt', robots)
await writeFile('dist/llms.txt', renderLlms(origin))
if (origin) {
  const urls = routes.filter((p) => p.index !== false).map((p) => new URL(p.path, origin).href.replace(/&/g, '&amp;'))
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n')
}
console.log('Pre-rendered ' + routes.length + ' routes plus 404 (' + (origin ? 'indexable production' : 'noindex preview') + ').')
