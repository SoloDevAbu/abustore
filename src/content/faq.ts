import { offerFor, BUNDLE, anyOnSale } from '../config/commerce'
import { bundleProducts, products, type Product } from './catalog'

export type Question = { q: string; a: string }

const list = (names: readonly string[]) => names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]
const bundle = offerFor(BUNDLE)

export const storeQuestions: readonly Question[] = [
  { q: 'Do the apps upload my files?', a: 'No. The apps are built to work on files on your computer, so there is no upload step. If you save a file into a folder that iCloud, OneDrive or Dropbox syncs, that service still handles it as usual.' },
  { q: 'Do they work without an internet connection?', a: 'Yes, that is what they are for. You need a connection to download an app. A few optional parts, such as the media kit for Dynamic Notch or LibreOffice for some older Office files, are separate installs you can add beforehand.' },
  { q: 'Which computers do they run on?', a: 'Macs with Apple silicon (M1 or later) and 64-bit Windows PCs. Digital Asset Manager also has development builds for 64-bit Linux. Intel Macs are not on the list.' },
  { q: 'Can I buy or download an app today?', a: anyOnSale
    ? 'Yes, for every app that shows a price. The others are marked pre-release or in development and cannot be bought yet.'
    : 'Not yet. ' + list(products.filter(app => app.maturity === 'preview').map(app => app.name)) + ' are in pre-release, and the others are still in development. Prices and downloads appear on this site when each app is ready.' },
  { q: 'What is in the bundle?', a: 'Five apps: ' + list(bundleProducts.map(app => app.name)) + '. ' + (bundle.price ? 'It costs ' + bundle.price + ', less than the five apps bought separately.' : 'It is planned to cost less than buying the five separately.') },
]

export function appQuestions(app: Product): readonly Question[] {
  const offer = offerFor(app.slug)
  return [
    { q: 'What is ' + app.name + '?', a: app.definition },
    { q: 'What does ' + app.name + ' run on?', a: list(app.platforms) + '.' + (app.maturity === 'development' ? ' These are targets, and release checks are still to come.' : '') },
    ...app.questions,
    { q: 'Can I get ' + app.name + ' now?', a: offer.state === 'sale' ? 'Yes. It costs ' + offer.price + ' and you buy it on this page.' : offer.state === 'free' ? 'Yes. It is a free download on this page.' : 'Not yet. It is ' + (app.maturity === 'preview' ? 'in pre-release' : 'in development') + ', with no price or public download so far. This page will show both when it is ready.' },
  ]
}
