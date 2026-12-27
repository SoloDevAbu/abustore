import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkCommerce, offerFor, routes } from '../.build/render.js'

const html = (path) => readFileSync(join('dist', path, 'index.html'), 'utf8')
const text = (markup) => markup.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const graph = (path) => JSON.parse(html(path).match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph']
test('pre-rendered catalog includes the new apps and preserves the bundle', () => {
  const apps = routes.filter(r => r.path.startsWith('/apps/') && r.path !== '/apps/')
  assert.ok(apps.length >= 7)
  for (const app of apps) {
    assert.ok(html('/').includes('href="' + app.path + '"'))
    assert.ok(html('/apps/').includes('href="' + app.path + '"'))
  }
})
test('each product hero repeats the exact availability platform labels', () => {
  for (const { path } of routes.filter(r => /^\/apps\/[^/]+\/$/.test(r.path))) {
    const page = html(path)
    const hero = page.match(/<section class="shell product-hero"[^>]*>(.*?)<\/section>/s)?.[1]
    const platformLabels = hero?.match(/<p class="hero-platforms">Platforms: (.*?)<\/p>/)?.[1]
    const availabilityLabels = page.match(/<dt>Runs on<\/dt><dd>(.*?)<\/dd>/)?.[1]
    assert.ok(platformLabels && availabilityLabels, path)
    assert.equal(platformLabels.replaceAll(' · ', ', '), availabilityLabels, path)
  }
})
test('new app pages are truthful and JSON guide links back to its product', () => {
  for (const [slug, status] of [['workspace-manager', 'automatic capture and restore are planned'], ['visual-knowledge-manager', 'not a usable canvas yet']]) {
    const app = html('/apps/' + slug + '/')
    assert.ok(app.includes('In development'))
    assert.ok(app.includes(status))
    const included = html('/bundle/').split('id="included"')[1].split('</section>')[0]
    assert.ok(!included.includes('/apps/' + slug + '/'))
  }
  const articlePath = '/articles/compare-json-api-responses-offline/'
  const article = html(articlePath)
  assert.match(article, /<pre><code>/)
  assert.match(article, /9007199254740993/)
  assert.match(article, /\/account\/status/)
  assert.ok(article.includes('href="/apps/offline-developer-toolbox/"'))
  assert.ok(html('/apps/offline-developer-toolbox/').includes('href="' + articlePath + '"'))
})
test('routes have crawlable unique titles, descriptions, content and working internal links', () => {
  const titles = new Set()
  const descriptions = new Set()
  const paths = new Set(routes.map(r => r.path))
  for (const route of routes) {
    const page = html(route.path)
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1]
    const description = page.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(title && !titles.has(title), route.path)
    assert.ok(description && !descriptions.has(description), route.path)
    titles.add(title)
    descriptions.add(description)
    assert.equal(page.match(/<h1(?:\s[^>]*)?>/g)?.length, 1, route.path)
    assert.match(page, /<main id="main" tabindex="-1">/)
    assert.ok(!page.includes('<!--abu:'), route.path)
    for (const [, href] of page.matchAll(/href="(\/[^")]*)"/g)) {
      const [target, fragment] = href.split('#')
      assert.ok(paths.has(target) || existsSync(join('dist', target)), href)
      if (fragment) {
        assert.ok(paths.has(target) && html(target).includes('id="' + fragment + '"'), href)
      }
    }
    for (const [, id] of page.matchAll(/href="#([a-z0-9-]+)"/g)) {
      assert.ok(page.includes('id="' + id + '"'), route.path + '#' + id)
    }
    // The only JavaScript on the site is the optional computer check on the Downloads page.
    const scripts = [...page.matchAll(/<script(?! type="application\/ld\+json")[^>]*>/g)].map(([tag]) => tag)
    assert.equal(scripts.length, route.path === '/download/' ? 1 : 0, route.path)
    if (scripts.length) assert.match(scripts[0], /src="\/os\.js"/)
  }
})
test('indexing only activates for deliberate production builds', () => {
  const prod = process.env.ABU_INDEXABLE === 'true' && (process.env.CF_PAGES !== '1' || process.env.CF_PAGES_BRANCH === (process.env.ABU_PRODUCTION_BRANCH || 'main'))
  const robots = readFileSync('dist/robots.txt', 'utf8')
  const error = readFileSync('dist/404.html', 'utf8')
  assert.match(error, /noindex,follow/)
  if (prod) {
    const origin = new URL(process.env.ABU_SITE_ORIGIN).origin
    const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
    for (const route of routes.filter(r => r.index !== false)) {
      assert.ok(sitemap.includes('<loc>' + origin + route.path + '</loc>'))
      assert.ok(html(route.path).includes('href="' + origin + route.path + '"'))
      assert.match(html(route.path), /content="index,follow,max-image-preview:large"/)
    }
    assert.doesNotMatch(sitemap, /\/privacy\/|404\.html/)
    assert.match(robots, /Sitemap:/)
    for (const route of routes.filter((page) => page.breadcrumb)) {
      const script = html(route.path).match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]
      assert.ok(script, route.path)
      const crumbs = JSON.parse(script)['@graph'].find((node) => node['@type'] === 'BreadcrumbList')
      assert.deepEqual(crumbs.itemListElement.map(({ position, item }) => [position, item]), [
        [1, origin + '/'], [2, origin + route.breadcrumb.href], [3, origin + route.path],
      ])
    }
    for (const route of routes.filter(r => r.index === false)) assert.ok(!sitemap.includes('<loc>' + origin + route.path + '</loc>'), route.path)
    for (const route of routes) {
      const card = html(route.path).match(/property="og:image" content="([^"]+)"/)?.[1]
      assert.ok(card?.startsWith(origin + '/og/') && existsSync(join('dist', card.slice(origin.length))), route.path)
    }
    // Structured data may only repeat what a visitor can read on the page.
    for (const route of routes.filter(r => r.index !== false && r.graph)) {
      for (const node of graph(route.path)) {
        for (const { name, acceptedAnswer } of node.mainEntity ?? []) {
          assert.ok(text(html(route.path)).includes('<h3>' + name + '</h3>'), name)
          assert.ok(text(html(route.path)).includes('<p>' + acceptedAnswer.text + '</p>'), name)
        }
        assert.ok(!('aggregateRating' in node) && !('review' in node), route.path)
        if (node['@type'] === 'SoftwareApplication') {
          const slug = route.path.split('/')[2]
          assert.equal('offers' in node, offerFor(slug).state !== 'soon', slug)
        }
      }
    }
  } else {
    assert.ok(!existsSync('dist/sitemap.xml'))
    assert.doesNotMatch(robots, /Sitemap:/)
    for (const route of routes) {
      assert.match(html(route.path), /noindex,follow/)
      assert.doesNotMatch(html(route.path), /rel="canonical"|application\/ld\+json/)
    }
  }
})

test('the guide hub lists every article and featured links stay capped on the homepage', () => {
  const articlePaths = routes.map(r => r.path).filter(p => p.startsWith('/articles/') && p !== '/articles/')
  const cardLinks = (path) => [...html(path).matchAll(/<article class="article-card"><a href="(\/articles\/[^"/]+\/)"><h3>[^<]+/g)].map(match => match[1])
  assert.deepEqual(cardLinks('/articles/').sort(), articlePaths.sort())
  const homeLinks = cardLinks('/')
  assert.equal(homeLinks.length, Math.min(articlePaths.length, 4))
  assert.match(html('/'), /href="\/articles\/"[^>]*>All guides/)
  assert.match(html('/apps/offline-personal-search/'), /Related guides/)
  assert.ok(html('/apps/offline-personal-search/').includes('href="/articles/search-inside-files-mac-windows/"'))
})

test('a buy or download button appears only when a listing is complete', () => {
  assert.deepEqual(checkCommerce(), [])
  const page = html('/apps/file-media-toolbox/')
  if (offerFor('file-media-toolbox').state === 'soon') {
    assert.match(page, /is not on sale yet/)
    assert.doesNotMatch(page.split('<main')[1], /<a class="button[^"]*"[^>]*>(Buy|Download|<svg)/)
  }
  const mac = { url: 'https://downloads.abu.store/a.dmg', version: '1.0.0' }
  const contact = { supportEmail: 'help@abu.store', refundPolicy: 'Ask within 14 days.' }
  const listing = { price: { amount: 29, currency: 'USD' }, checkoutUrl: 'https://pay.abu.store/buy/a' }
  const sale = { 'file-media-toolbox': { ...listing, downloads: { mac } } }
  assert.deepEqual(checkCommerce(sale, { contact }), [])
  assert.deepEqual([offerFor('file-media-toolbox', sale).state, offerFor('file-media-toolbox', sale).price], ['sale', '$29'])
  assert.equal(offerFor('a', { a: { price: { amount: 0, currency: 'USD' }, downloads: { mac } } }).state, 'free')
  assert.equal(offerFor('a', { a: { price: { amount: 5, currency: 'USD' } } }).state, 'soon')
  assert.equal(offerFor('a', { a: { downloads: { mac } } }).downloads.length, 0)

  const broken = (source, extra = { contact }) => checkCommerce(source, extra).join(' ')
  assert.match(broken(sale, { contact: {} }), /supportEmail.*refundPolicy/)
  assert.match(broken({ 'file-media-toolbox': { ...listing, checkoutUrl: 'http://pay.abu.store/a' } }), /https/)
  assert.match(broken({ 'file-media-toolbox': { checkoutUrl: listing.checkoutUrl } }), /needs a price/)
  assert.match(broken({ 'file-media-toolbox': { price: listing.price } }), /needs a checkoutUrl/)
  assert.match(broken({ 'workspace-manager': listing }), /still marked "development"/)
  assert.match(broken({ bundle: listing }), /bundle: offline-personal-search is still marked/)
  assert.match(broken({ 'not-an-app': {} }), /no app with this slug/)
})

test('search engines and AI search crawlers are allowed and get a truthful summary', () => {
  const robots = readFileSync('dist/robots.txt', 'utf8')
  assert.doesNotMatch(robots, /Disallow/)
  for (const bot of ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Bingbot']) assert.ok(robots.includes('User-agent: ' + bot + '\n'), bot)
  const llms = readFileSync('dist/llms.txt', 'utf8')
  for (const { path } of routes.filter(r => /^\/(apps|articles)\/./.test(r.path))) assert.ok(llms.includes(path + ')'), path)
  if (routes.every(({ path }) => !path.startsWith('/apps/') || offerFor(path.split('/')[2]).state === 'soon')) assert.match(llms, /No app is on sale/)
})
