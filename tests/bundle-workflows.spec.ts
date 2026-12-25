import { expect, test } from '@playwright/test'

const bundleSlugs = [
  'offline-developer-toolbox', 'dynamic-notch', 'digital-asset-manager',
  'file-media-toolbox', 'offline-personal-search',
]
const productHrefs = bundleSlugs.map(slug => '/apps/' + slug + '/').sort()

test('bundle clearly explains availability and platform scope before purchase', async ({ page }) => {
  await page.goto('/bundle/')
  const hero = page.getByRole('region', { name: 'Five desktop apps, one bundle.' })
  await expect(hero.getByText('Not available to buy yet')).toBeInViewport({ ratio: 1 })
  await expect(hero.getByText(/Apple silicon Mac and Windows x64 focus/)).toBeInViewport({ ratio: 1 })
  const cta = hero.getByRole('link', { name: /See what’s included/ })
  await expect(cta).toBeInViewport({ ratio: 1 })
  await cta.click()
  await expect(page).toHaveURL(/#included$/)
  const included = page.locator('#included')
  const cards = included.locator('a.product-link')
  expect((await cards.evaluateAll(links => links.map(link => link.getAttribute('href')))).sort()).toEqual(productHrefs)
  const search = included.locator('a[href="/apps/offline-personal-search/"]')
  await expect(search).toContainText('Apple silicon Mac (target) · Windows x64 (target)')
  await expect(included.locator('.card-platforms').filter({ hasText: /Linux/ })).toHaveCount(1)
  await expect(included.locator('a[href="/apps/digital-asset-manager/"]')).toContainText('Linux x64 (development builds)')
  expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
})

test('discover a complementary app pair from home and follow each product link', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Explore app combinations/ }).click()
  await expect(page).toHaveURL(/\/apps\/#workflows$/)
  const section = page.getByRole('region', { name: 'Choose tools that work well together.' })
  await expect(section.getByText(/Each step is manual/)).toBeVisible()
  const pair = section.getByRole('article').filter({ hasText: 'Prepare images for reuse.' })
  const media = pair.getByRole('link', { name: /File & Media Toolbox/ })
  const assets = pair.getByRole('link', { name: /Digital Asset Manager/ })
  await expect(pair).toContainText('Imports create managed copies.')
  await expect(media).toHaveAttribute('href', '/apps/file-media-toolbox/')
  await expect(assets).toHaveAttribute('href', '/apps/digital-asset-manager/')
  expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  await media.click()
  await expect(page).toHaveURL('/apps/file-media-toolbox/')
  await page.goBack()
  await assets.click()
  await expect(page).toHaveURL('/apps/digital-asset-manager/')
})

test('direct catalog visitors can jump to each workflow and follow its first-step guide', async ({ page }) => {
  await page.goto('/apps/')
  const jump = page.getByRole('link', { name: 'Jump to app combinations' })
  await expect(jump).toBeInViewport({ ratio: 1 })
  for (let i = 0; i < 15 && !(await jump.evaluate(el => el === document.activeElement)); i++) {
    await page.keyboard.press('Tab')
  }
  await expect(jump).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/apps\/#workflows$/)
  const section = page.getByRole('region', { name: 'Choose tools that work well together.' })
  await section.getByRole('link', { name: 'Resize a batch of images on Mac or Windows' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How to batch-resize images offline on Mac and Windows')
  await page.goBack()
  await section.getByRole('link', { name: 'Compare two JSON responses with the worked example' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How to compare two JSON API responses offline')
  await expect(page.getByRole('figure', { name: 'Local comparison commands' })).toContainText('git --no-pager diff --no-index')
  await expect(page.getByRole('figure', { name: 'Observed changed lines' })).toContainText('"status": "active"')
  await expect(page.getByRole('figure', { name: 'Exported diff' })).toContainText('/account/status')
  expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
})
