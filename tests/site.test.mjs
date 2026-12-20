import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { routes } from '../.build/render.js'

const html = (path) => readFileSync(join('dist', path, 'index.html'), 'utf8')
test('pre-rendered catalog includes at least the five initial products', () => {
  const apps = routes.filter(r => r.path.startsWith('/apps/') && r.path !== '/apps/')
  assert.ok(apps.length >= 5)
  for (const app of apps) {
    assert.ok(html('/').includes('href="' + app.path + '"'))
    assert.ok(html('/bundle/').includes('href="' + app.path + '"'))
  }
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
      assert.ok(paths.has(href) || existsSync(join('dist', href)), href)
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
    assert.match(html('/apps/offline-developer-toolbox/'), /"@type":"SoftwareApplication"/)
  } else {
    assert.ok(!existsSync('dist/sitemap.xml'))
    assert.doesNotMatch(robots, /Sitemap:/)
    for (const route of routes) {
      assert.match(html(route.path), /noindex,follow/)
      assert.doesNotMatch(html(route.path), /rel="canonical"/)
    }
  }
})
