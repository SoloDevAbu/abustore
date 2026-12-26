// Redraws the link-preview pictures in public/og. Run after changing an app name, heading, icon or color:
//   npm run build && node scripts/social-cards.mjs
import { chromium } from '@playwright/test'
import { preview } from 'vite'
import { socialCards } from '../.build/render.js'

const server = await preview({ preview: { host: '127.0.0.1', port: 4180, strictPort: true } })
const browser = await chromium.launch({ executablePath: process.env.ABU_CHROMIUM_PATH || undefined })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const { name, html, size } of socialCards) {
    await page.setViewportSize(size)
    await page.goto('http://127.0.0.1:4180/')
    await page.evaluate((markup) => { document.body.innerHTML = markup }, html)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: 'public/og/' + name + '.png' })
  }
} finally {
  await browser.close()
  await server.close()
}
