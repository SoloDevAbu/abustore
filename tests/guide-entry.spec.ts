import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const cases = [
  ['offline-developer-toolbox', 'Read the JSON comparison guide', 'compare-json-api-responses-offline', 'How to compare two JSON API responses offline', ['original.json','revised.json']],
  ['file-media-toolbox', 'Read the batch resize guide', 'batch-resize-images-offline', 'How to batch-resize images offline on Mac and Windows', []],
  ['offline-personal-search', 'Read the file search guide', 'search-inside-files-mac-windows', 'How to search inside files on Mac and Windows', ['notes.txt','copper lighthouse.txt']],
] as const

test('product first screens offer a practical guide and keep availability accessible', async ({ page }) => {
  for (const [appSlug, label, guideSlug, heading, downloads] of cases) {
    await page.goto('/apps/' + appSlug + '/')
    const hero = page.locator('.product-hero')
    const guide = hero.getByRole('link', { name: label })
    await expect(guide).toBeInViewport({ ratio: 1 })
    await expect(hero.locator('.product-meta')).toBeInViewport({ ratio: 1 })
    await expect(hero.getByRole('link', { name: /Explore features/ })).toBeInViewport({ ratio: 1 })
    const availability = hero.getByRole('link', { name: /Availability/ })
    await expect(availability).toHaveAttribute('href', '#availability')
    for (let i = 0; i < 14 && !(await guide.evaluate(el => el === document.activeElement)); i++) {
      await page.keyboard.press('Tab')
    }
    await expect(guide).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/articles/' + guideSlug + '/')
    await expect(page.getByRole('heading', {level: 1})).toHaveText(heading)
    for (const filename of downloads) {
      const link = page.getByRole('link', {name: 'Download ' + filename, exact: true})
      const [download] = await Promise.all([page.waitForEvent('download'), link.click()])
      expect(download.suggestedFilename()).toBe(filename)
      const bytes = await readFile((await download.path())!, 'utf8')
      if (filename.endsWith('.json')) expect(bytes).toContain('9007199254740993')
      if (filename === 'notes.txt') expect(bytes).toBe('The sample phrase is copper lighthouse.\n')
      if (filename === 'copper lighthouse.txt') expect(bytes).toBe('This file is the filename-only control.\n')
    }
  }
  await page.goto('/apps/dynamic-notch/')
  await expect(page.locator('.product-hero').getByRole('link', {name:'Availability'})).toHaveAttribute('href','#availability')
})

test('guide-entry pages reflow at 320 CSS pixels', async ({page}) => {
  await page.setViewportSize({width:320,height:800})
  for (const [appSlug,, guideSlug] of cases) {
    for (const path of ['/apps/' + appSlug + '/', '/articles/' + guideSlug + '/']) {
      await page.goto(path)
      expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(320)
    }
  }
})
