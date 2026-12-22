import { expect, test } from '@playwright/test'

const appHeroes = [
  ['offline-developer-toolbox', 'Offline Developer Toolbox', 'Format and compare JSON offline.'],
  ['dynamic-notch', 'Dynamic Notch', 'Keep files, notes, and timers within reach.'],
  ['digital-asset-manager', 'Digital Asset Manager', 'Organize and find creative assets locally.'],
  ['file-media-toolbox', 'File & Media Toolbox', 'Convert images, video, and PDFs offline.'],
  ['offline-personal-search', 'Offline Personal Search', 'Search your files without a cloud index.'],
  ['workspace-manager', 'Workspace Manager', 'Organize the desktop setups you use every day.'],
  ['visual-knowledge-manager', 'Visual Knowledge Manager', 'A local canvas for notes and research.'],
] as const

test('browse the store, the bundle, and the guides with JavaScript off', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Desktop apps that work offline.')
  for (const href of ['/apps/', '/bundle/', '/articles/']) {
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).locator('a[href="' + href + '"]')).toBeVisible()
  }
  await page.getByRole('link', { name: /Explore all apps/ }).click()
  await expect(page).toHaveURL(/#apps$/)
  await page.locator('#apps').getByRole('link', { name: /Developer Toolbox/ }).click()
  await expect(page).toHaveURL(/\/apps\/offline-developer-toolbox\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Format and compare JSON offline.')
  await page.getByRole('link', { name: 'Availability', exact: true }).click()
  await expect(page).toHaveURL(/#availability$/)
  await expect(page.getByText('Purchases are not open yet.', { exact: false })).toBeVisible()
  await expect(page.getByRole('button', { name: /buy|purchase|checkout/i })).toHaveCount(0)
  await page.getByRole('link', { name: /Explore the five-app bundle/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Five desktop apps, one bundle.')
  await page.getByRole('link', { name: 'Articles & guides', exact: true }).click()
  await page.getByRole('link', { name: /Asset libraries vs. desktop search/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Asset libraries vs. desktop search: which do you need?')
  await page.getByRole('main').getByRole('link', { name: /Offline Personal Search/ }).click()
  await expect(page.getByRole('heading', { name: 'What the development build does.' })).toBeVisible()
})

test('all product landing pages put the name, purpose and action above the fold', async ({ page }) => {
  for (const [slug, name, heading] of appHeroes) {
    const r = await page.goto('/apps/' + slug + '/')
    expect(r?.status()).toBe(200)
    const hero = page.getByRole('region', { name: heading })
    await expect(hero.getByText(name, { exact: true })).toBeInViewport()
    await expect(hero.getByRole('heading', { level: 1 })).toBeInViewport()
    await expect(hero.getByRole('link', { name: /Explore features/ })).toBeInViewport()
    expect(await page.locator('body').evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)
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

test('keyboard focus on the dark bundle CTA uses the lighter outline', async ({ page }) => {
  await page.goto('/')
  const link = page.getByRole('link', { name: 'Explore the bundle', exact: true })
  for (let i = 0; i < 40 && !(await link.evaluate((el) => el === document.activeElement)); i++) {
    await page.keyboard.press('Tab')
  }
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-color', 'rgb(243, 125, 87)')
})
