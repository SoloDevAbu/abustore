import { expect, test } from '@playwright/test'

test('browse an app, the bundle, the guides and a guide’s related app with JavaScript off', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Useful tools.*Your computer/s)
  for (const href of ['/apps/', '/bundle/', '/articles/']) {
    await expect(page.getByRole('navigation', { name: 'Main navigation' }).locator('a[href="' + href + '"]')).toBeVisible()
  }
  await page.getByRole('complementary', { name: 'App collection' }).getByRole('link', { name: /Developer Toolbox/ }).click()
  await expect(page).toHaveURL(/\/apps\/offline-developer-toolbox\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Developer utilities that work offline')
  await expect(page.getByText('Purchases are not open yet.', { exact: false })).toBeVisible()
  await expect(page.getByRole('button', { name: /buy|purchase|checkout/i })).toHaveCount(0)
  await page.getByRole('link', { name: /Explore the all-app bundle/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Get the collection together')
  await page.getByRole('link', { name: 'Articles & guides', exact: true }).click()
  await page.getByRole('link', { name: /Asset libraries vs. desktop search/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Asset libraries vs. desktop search: which do you need?')
  await page.getByRole('main').getByRole('link', { name: /Offline Personal Search/ }).click()
  await expect(page.getByText('What’s planned')).toBeVisible()
  expect(await page.locator('body').evaluate(el => el.scrollWidth <= window.innerWidth)).toBe(true)
})

test('keyboard users can skip the header', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
})
