/**
 * The only file to edit when an app goes on sale.
 *
 * Leave a listing empty and every page says the app is not on sale yet.
 * Fill it in and the buy and download buttons, the pricing page, the download
 * page and the structured data all follow. The build stops if a listing is
 * incomplete or unsafe (see `checkCommerce`).
 *
 * Example:
 *   'file-media-toolbox': {
 *     price: { amount: 29, currency: 'USD' },
 *     checkoutUrl: 'https://checkout.example.com/buy/PRODUCT_ID',
 *     downloads: { mac: { url: 'https://downloads.example.com/trial.dmg', version: '1.0.0', size: '84 MB' } },
 *   },
 *
 * `downloads` are public files: a free app or a trial. Deliver paid installers
 * and licence keys from the payment provider after payment (docs/commerce.md).
 */
import { products, type Product } from '../content/catalog'
import { site } from './site'

export type Platform = 'mac' | 'windows' | 'linux'

export type Download = { url: string; version: string; size?: string }

export type Listing = {
  price?: { amount: number; currency: string }
  checkoutUrl?: string
  downloads?: Partial<Record<Platform, Download>>
}

export const listings: Readonly<Record<string, Listing>> = {
  'offline-developer-toolbox': {},
  'dynamic-notch': {},
  'digital-asset-manager': {},
  'file-media-toolbox': {},
  'offline-personal-search': {},
  'workspace-manager': {},
  'visual-knowledge-manager': {},
  bundle: {},
}

export const BUNDLE = 'bundle'

export const platformLabels: Record<Platform, string> = { mac: 'Mac', windows: 'Windows', linux: 'Linux' }

export type Offer = {
  /** soon: nothing to buy or download. sale: checkout is open. free: public download, no payment. */
  state: 'soon' | 'sale' | 'free'
  price?: string
  checkoutUrl?: string
  downloads: ReadonlyArray<Download & { platform: Platform }>
}

export function formatPrice({ amount, currency }: { amount: number; currency: string }) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount)
}

export function offerFor(key: string, source: Readonly<Record<string, Listing>> = listings): Offer {
  const { price, checkoutUrl, downloads = {} } = source[key] ?? {}
  const files = (Object.keys(platformLabels) as Platform[]).flatMap(platform => {
    const file = downloads[platform]
    return file ? [{ ...file, platform }] : []
  })
  const state = checkoutUrl && price ? 'sale' : price?.amount === 0 && files.length ? 'free' : 'soon'
  return { state, price: price && price.amount > 0 ? formatPrice(price) : undefined, checkoutUrl: state === 'sale' ? checkoutUrl : undefined, downloads: state === 'soon' ? [] : files }
}

export const anyOnSale = [...products.map(app => app.slug), BUNDLE].some(key => offerFor(key).state === 'sale')
export const anyDownload = products.some(app => offerFor(app.slug).downloads.length > 0)

/** Every problem that would make a buy or download button wrong. The build fails if this returns anything. */
export function checkCommerce(
  source: Readonly<Record<string, Listing>> = listings,
  { catalog = products, contact = site.contact }: { catalog?: readonly Product[]; contact?: { supportEmail?: string; refundPolicy?: string } } = {},
) {
  const problems: string[] = []
  const known = new Set([...catalog.map(app => app.slug), BUNDLE])
  const secure = (value: string) => { try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password } catch { return false } }
  for (const [key, { price, checkoutUrl, downloads }] of Object.entries(source)) {
    if (!known.has(key)) problems.push(key + ': no app with this slug')
    if (price && !(Number.isFinite(price.amount) && price.amount >= 0 && /^[A-Z]{3}$/.test(price.currency))) problems.push(key + ': price needs an amount and a three-letter currency')
    if (checkoutUrl && !secure(checkoutUrl)) problems.push(key + ': checkoutUrl must be an https address')
    if (checkoutUrl && !(price && price.amount > 0)) problems.push(key + ': checkoutUrl needs a price above zero')
    if (price && price.amount > 0 && !checkoutUrl) problems.push(key + ': a price needs a checkoutUrl')
    for (const [platform, file] of Object.entries(downloads ?? {})) {
      if (!(platform in platformLabels)) problems.push(key + ': unknown platform ' + platform)
      if (!secure(file.url)) problems.push(key + ': ' + platform + ' download must be an https address')
      if (!file.version) problems.push(key + ': ' + platform + ' download needs a version')
    }
    if (downloads && Object.keys(downloads).length && !price) problems.push(key + ': a download needs a price (use amount 0 for a free app)')
    if (checkoutUrl && catalog.find(app => app.slug === key)?.maturity === 'development') problems.push(key + ': still marked "development" in the catalog')
  }
  const selling = Object.values(source).some(item => item.checkoutUrl)
  if (selling && !contact.supportEmail) problems.push('site.contact.supportEmail is needed before anything goes on sale')
  if (selling && !contact.refundPolicy) problems.push('site.contact.refundPolicy is needed before anything goes on sale')
  if (source[BUNDLE]?.checkoutUrl) for (const app of catalog) if (app.inBundle && app.maturity === 'development') problems.push('bundle: ' + app.slug + ' is still marked "development" in the catalog')
  const bundle = source[BUNDLE]?.price
  if (bundle) {
    const parts = catalog.filter(app => app.inBundle).map(app => source[app.slug]?.price)
    if (parts.every(part => part?.currency === bundle.currency) && parts.reduce((sum, part) => sum + (part?.amount ?? 0), 0) <= bundle.amount) problems.push('bundle: must cost less than its apps bought separately')
  }
  return problems
}
