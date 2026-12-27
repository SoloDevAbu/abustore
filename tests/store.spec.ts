import { expect, test } from '@playwright/test'

const desktopPlatforms = 'Apple silicon Mac · Windows x64'
const targetPlatforms = 'Apple silicon Mac (target) · Windows x64 (target)'
const appHeroes = [
  ['offline-developer-toolbox', 'Offline Developer Toolbox', 'Format and compare JSON offline.', desktopPlatforms],
  ['dynamic-notch', 'Dynamic Notch', 'Keep files, notes, and timers within reach.', desktopPlatforms],
  ['digital-asset-manager', 'Digital Asset Manager', 'Organize and find creative assets locally.', desktopPlatforms + ' · Linux x64 (development builds)'],
  ['file-media-toolbox', 'File & Media Toolbox', 'Convert images, video, and PDFs offline.', desktopPlatforms],
  ['offline-personal-search', 'Offline Personal Search', 'Search your files without a cloud index.', targetPlatforms],
  ['workspace-manager', 'Workspace Manager', 'Organize the desktop setups you use every day.', targetPlatforms],
  ['visual-knowledge-manager', 'Visual Knowledge Manager', 'A local canvas for notes and research.', targetPlatforms],
] as const

test('browse the store, the bundle, and the guides with JavaScript off', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Desktop apps for files you’d rather not upload.')
  for (const href of ['/apps/', '/pricing/', '/articles/', '/support/']) {
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).locator('a[href="' + href + '"]')).toBeVisible()
  }
  await page.getByRole('link', { name: 'See the apps' }).click()
  await expect(page).toHaveURL(/#apps$/)
  await page.locator('#apps').getByRole('link', { name: /Developer Toolbox/ }).click()
  await expect(page).toHaveURL(/\/apps\/offline-developer-toolbox\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Format and compare JSON offline.')
  await page.getByRole('link', { name: /Availability/ }).click()
  await expect(page).toHaveURL(/#availability$/)
  await expect(page.getByRole('heading', { name: 'Offline Developer Toolbox is not on sale yet' })).toBeVisible()
  await expect(page.getByRole('link', { name: /^(buy|download for|try on)/i })).toHaveCount(0)
  await page.getByRole('link', { name: /Part of the five-app bundle/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Five desktop apps, one bundle')
  await page.getByRole('link', { name: 'Guides', exact: true }).first().click()
  await page.getByRole('link', { name: /Asset libraries vs. desktop search/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Asset libraries vs. desktop search: which do you need?')
  await page.getByRole('main').getByRole('link', { name: /Offline Personal Search/ }).click()
  await expect(page.getByRole('heading', { name: 'What the development build does' })).toBeVisible()
})

test('all product landing pages put the name, purpose, platform and action above the fold', async ({ page }) => {
  for (const [slug, name, heading, platforms] of appHeroes) {
    const r = await page.goto('/apps/' + slug + '/')
    expect(r?.status()).toBe(200)
    const hero = page.getByRole('region', { name: heading })
    await expect(hero.getByText(name, { exact: true })).toBeInViewport()
    await expect(hero.getByRole('heading', { level: 1 })).toBeInViewport()
    const compatibility = hero.getByText('Platforms: ' + platforms, { exact: true })
    await expect(compatibility).toBeInViewport({ ratio: 1 })
    await expect(compatibility).toBeVisible()
    await expect(hero.getByRole('link', { name: 'See what it does' })).toBeInViewport()
    expect(await page.locator('body').evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  }
})

test('every product platform line wraps and remains above the fold at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  for (const [slug,,, platforms] of appHeroes) {
    await page.goto('/apps/' + slug + '/')
    const hero = page.locator('.product-hero')
    const compatibility = hero.getByText('Platforms: ' + platforms, { exact: true })
    await expect(compatibility).toBeInViewport({ ratio: 1 })
    await expect(hero.getByRole('link', { name: 'See what it does' })).toBeInViewport({ ratio: 1 })
    expect(await compatibility.evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(await compatibility.evaluate(el => el.clientWidth))
    expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(320)
  }
})

test('the new JSON guide is readable and the bundle excludes newer apps', async ({ page }) => {
  await page.goto('/apps/offline-developer-toolbox/')
  await page.getByRole('link', { name: /How to compare two JSON API responses offline/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How to compare two JSON API responses offline')
  await expect(page.getByRole('figure', { name: 'Exported diff' })).toContainText('/account/status')
  expect(await page.locator('body').evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  await page.goto('/bundle/')
  const included = page.locator('#included')
  await expect(included.locator('.product-link')).toHaveCount(5)
  await expect(included.getByRole('link', { name: /Workspace Manager|Visual Knowledge Manager/ })).toHaveCount(0)
})

test('keyboard users can skip the header', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})

test('resize guide is discoverable from the media toolbox and links back', async ({ page }) => {
  await page.goto('/apps/file-media-toolbox/')
  await page.getByRole('link', { name: 'How to batch-resize images offline on Mac and Windows' }).click()
  await expect(page).toHaveURL('/articles/batch-resize-images-offline/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How to batch-resize images offline on Mac and Windows')
  await expect(page.getByText(/1600 × 1200 from a 4000 × 3000 original/)).toBeVisible()
  expect(await page.locator('body').evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  await page.getByRole('main').getByRole('link', { name: /File & Media Toolbox/ }).click()
  await expect(page).toHaveURL('/apps/file-media-toolbox/')
})

test('the hero desktop switches apps with the mouse and the arrow keys, without JavaScript', async ({ page }) => {
  await page.goto('/')
  const caption = page.locator('.desk-caption:visible')
  const picker = page.getByRole('group', { name: 'Choose an app to preview' })
  await expect(caption).toHaveCount(1)
  await expect(caption).toContainText('Offline Developer Toolbox')
  await picker.locator('label').nth(3).click()
  await expect(caption).toContainText('File & Media Toolbox')
  await expect(page.locator('.desk-media')).toBeVisible()
  await expect(page.locator('.desk-code')).toBeHidden()
  await page.keyboard.press('ArrowRight')
  await expect(caption).toContainText('Offline Personal Search')
  await caption.getByRole('link', { name: /About Offline Personal Search/ }).click()
  await expect(page).toHaveURL('/apps/offline-personal-search/')
})

test('prices, downloads and support say plainly that nothing is on sale yet', async ({ page }) => {
  await page.goto('/pricing/')
  await expect(page.getByRole('table').getByText('Not set yet')).toHaveCount(7)
  // The price must be readable on a phone without scrolling the table sideways.
  expect(await page.locator('.price-scroll').evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0)
  await page.goto('/download/')
  await expect(page.getByText('There is nothing to download yet.', { exact: false })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Windows' })).toBeVisible()
  await page.goto('/support/')
  await expect(page.getByText('There is no support address yet', { exact: false })).toBeVisible()
  for (const path of ['/', '/pricing/', '/download/', '/support/', '/bundle/', '/apps/']) {
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
  }
})

test.describe('with JavaScript', () => {
  test.use({ javaScriptEnabled: true, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' })
  test('the Downloads page brings the visitor’s computer to the top', async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, 'platform', { get: () => 'Win32' }))
    await page.addInitScript(() => Object.defineProperty(navigator, 'userAgentData', { get: () => undefined }))
    await page.goto('/download/')
    await expect(page.locator('[data-platform]').first()).toHaveAttribute('data-platform', 'windows')
    await expect(page.locator('.your-computer:visible')).toHaveCount(1)
    await expect(page.locator('[data-platform="windows"] .your-computer')).toBeVisible()
  })
})
