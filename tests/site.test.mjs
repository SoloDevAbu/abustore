import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { routes } from '../.build/render.js'

const html = (path) => readFileSync(join('dist', path, 'index.html'), 'utf8')
test('pre-rendered catalog includes the new apps and preserves the bundle', () => {
  const apps = routes.filter(r => r.path.startsWith('/apps/') && r.path !== '/apps/')
  assert.ok(apps.length >= 7)
  for (const app of apps) {
    assert.ok(html('/').includes('href="' + app.path + '"'))
    assert.ok(html('/apps/').includes('href="' + app.path + '"'))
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
    assert.doesNotMatch(page, /<script(?! type="application\/ld\+json")/)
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
      assert.match(html(route.path), /content="index,follow"/)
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
    assert.match(html('/apps/offline-developer-toolbox/'), /"@type":"SoftwareApplication"/)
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
  const cardLinks = (path) => [...html(path).matchAll(/<article class="article-card">\s*<a href="(\/articles\/[^"/]+\/)">\s*<p class="eyebrow">[^<]+<\/p>\s*<h3[^>]*>[^<]+/g)].map(match => match[1])
  assert.deepEqual(cardLinks('/articles/').sort(), articlePaths.sort())
  const homeLinks = cardLinks('/')
  assert.equal(homeLinks.length, Math.min(articlePaths.length, 4))
  assert.match(html('/'), /href="\/articles\/"[^>]*>All articles/)
  assert.match(html('/apps/offline-personal-search/'), /Related guides/)
  assert.ok(html('/apps/offline-personal-search/').includes('href="/articles/search-inside-files-mac-windows/"'))
})
