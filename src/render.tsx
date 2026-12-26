import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Layout } from './components/Layout'
import { BrandMark } from './components/Mark'
import { SocialCard } from './components/SocialCard'
import { articles, type Article } from './content/articles'
import { practicePath } from './content/practice'
import { bundleProducts, products, statusLabels, type Product } from './content/catalog'
import { appQuestions, storeQuestions, type Question } from './content/faq'
import { site } from './config/site'
import { anyDownload, anyOnSale, BUNDLE, checkCommerce, listings, offerFor } from './config/commerce'
import { appBreadcrumb, articleBreadcrumb, type Breadcrumb } from './config/breadcrumbs'
import {
  ArticlePage, ArticlesPage, BundlePage, CatalogPage, DownloadPage, HomePage, NotFoundPage, PricingPage, PrivacyPage, ProductPage, SupportPage, TermsPage,
} from './pages/Pages'

export { checkCommerce, offerFor }

type Node = Record<string, unknown>

type Route = {
  path: string
  title: string
  description: string
  view: ReactElement
  /** Structured data for the page. Everything in it must also be visible on the page. */
  graph?: (url: (path: string) => string) => Node[]
  breadcrumb?: Breadcrumb
  /** Social card in public/og, without the extension. */
  card?: string
  /** Set to false for pages with nothing worth finding in search yet. */
  index?: boolean
  script?: string
}

export const practiceFiles = articles.flatMap(article => article.sections.flatMap(section =>
  (section.practice ?? []).map(file => ({ path: practicePath(article.slug, file), content: file.content }))))

const faqNode = (questions: readonly Question[]): Node => ({
  '@type': 'FAQPage',
  mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

function softwareNode(app: Product, url: (path: string) => string): Node {
  const { price } = listings[app.slug] ?? {}
  const live = offerFor(app.slug).state !== 'soon'
  return {
    '@type': 'SoftwareApplication',
    '@id': url('/apps/' + app.slug + '/') + '#app',
    name: app.name,
    description: app.definition,
    url: url('/apps/' + app.slug + '/'),
    operatingSystem: app.platforms.join(', '),
    applicationCategory: app.schemaCategory,
    featureList: app.features.map(feature => feature.title),
    publisher: { '@id': url('/') + '#store' },
    ...(live && price
      ? { offers: { '@type': 'Offer', price: price.amount, priceCurrency: price.currency, availability: 'https://schema.org/InStock', url: url('/apps/' + app.slug + '/') } }
      : { creativeWorkStatus: statusLabels[app.maturity] }),
  }
}

const listNode = (name: string, apps: readonly Product[], url: (path: string) => string): Node => ({
  '@type': 'ItemList', name, numberOfItems: apps.length,
  itemListElement: apps.map((app, i) => ({ '@type': 'ListItem', position: i + 1, name: app.name, url: url('/apps/' + app.slug + '/') })),
})

const cardFor = (article: Article) => products.find(app => article.related.includes(app.slug))?.slug

export const routes: readonly Route[] = [
  {
    path: '/', title: 'Offline desktop apps for Mac and Windows', description: site.baseDescription, view: <HomePage/>,
    graph: url => [
      { '@type': 'WebSite', '@id': url('/') + '#site', name: site.name, url: url('/'), publisher: { '@id': url('/') + '#store' } },
      { '@type': 'Organization', '@id': url('/') + '#store', name: site.name, url: url('/'), logo: url('/og/logo.png') },
      faqNode(storeQuestions),
    ],
  },
  { path: '/apps/', title: 'All desktop apps: what each one does and runs on', description: 'Compare seven offline apps for Mac and Windows: developer tools, file conversion, a design library, desktop search and more, with platforms and release status.', view: <CatalogPage/>, graph: url => [listNode('Abu Store desktop apps', products, url)] },
  ...products.map((app): Route => ({
    path: '/apps/' + app.slug + '/',
    title: app.seoTitle,
    description: app.short + ' ' + app.metaExtra,
    view: <ProductPage app={app}/>,
    breadcrumb: appBreadcrumb(app.name),
    card: app.slug,
    graph: url => [softwareNode(app, url), faqNode(appQuestions(app))],
  })),
  { path: '/bundle/', title: 'Five-app desktop software bundle', description: 'What is in the Abu Store bundle: developer tools, quick access, a design library, file conversion and desktop search for Mac and Windows.', view: <BundlePage/>, graph: url => [listNode('Five-app bundle', bundleProducts, url)] },
  { path: '/pricing/', title: 'Pricing for every app and the bundle', description: 'What each Abu Store desktop app costs, what it runs on, and what the five-app bundle includes.', view: <PricingPage/>, index: anyOnSale },
  { path: '/download/', title: 'Downloads for Mac, Windows and Linux', description: 'Find the Abu Store apps for your computer and see which ones are ready to download.', view: <DownloadPage/>, index: anyDownload, script: '/os.js' },
  { path: '/support/', title: 'Support and known limits', description: 'Answers about offline use, supported computers and file types, plus what each Abu Store app does not do yet.', view: <SupportPage/> },
  { path: '/articles/', title: 'Guides for working with files offline', description: 'Learn how to work with local files and choose offline desktop tools with step-by-step examples and comparisons.', view: <ArticlesPage/> },
  ...articles.map((article): Route => ({
    path: '/articles/' + article.slug + '/',
    title: article.title,
    description: article.description,
    view: <ArticlePage article={article}/>,
    breadcrumb: articleBreadcrumb(article.title),
    card: cardFor(article),
    graph: url => [{ '@type': 'Article', headline: article.title, description: article.description, mainEntityOfPage: url('/articles/' + article.slug + '/'), publisher: { '@type': 'Organization', name: site.name, url: url('/') } }],
  })),
  { path: '/privacy/', title: 'Privacy', description: 'What the Abu Store website collects and how it differs from the desktop apps and future checkout.', view: <PrivacyPage/>, index: false },
  { path: '/terms/', title: 'Terms and refunds', description: 'Licence, refund and site terms for Abu Store.', view: <TermsPage/>, index: false },
]

export function resolveRoute(path: string) {
  const normalized = path === '/' ? path : path.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
  return routes.find((route) => route.path === normalized)
}

const notFound: Route = { path: '/404.html', title: 'Page not found', description: 'Return to the Abu Store app catalog.', view: <NotFoundPage/>, index: false }

export function renderDocument(template: string, route?: Route, origin?: string) {
  const page = route ?? notFound
  const url = (path: string) => new URL(path, origin).href
  const canonical = origin && page.index !== false ? url(page.path) : undefined
  const title = page.title + ' | ' + site.name
  const nodes: Node[] = canonical && page.graph ? page.graph(url) : []
  if (canonical && page.breadcrumb) {
    const { parent, href, name } = page.breadcrumb
    const trail = [
      { name: 'Home', item: url('/') },
      { name: parent, item: url(href) },
      { name, item: canonical },
    ]
    nodes.push({ '@type': 'BreadcrumbList', itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem', position: i + 1, ...crumb,
    })) })
  }
  const graph = nodes.length
    ? JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')
    : undefined
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    <meta name="description" content={page.description}/>
    <meta name="robots" content={canonical ? 'index,follow,max-image-preview:large' : 'noindex,follow'}/>
    {canonical && <link rel="canonical" href={canonical}/>}
    <meta property="og:site_name" content={site.name}/>
    <meta property="og:title" content={title}/>
    <meta property="og:description" content={page.description}/>
    <meta property="og:type" content={page.path.startsWith('/articles/') && page.path !== '/articles/' ? 'article' : 'website'}/>
    {canonical && <meta property="og:url" content={canonical}/>}
    {origin && <>
      <meta property="og:image" content={url('/og/' + (page.card ?? 'home') + '.png')}/>
      <meta property="og:image:width" content="1200"/>
      <meta property="og:image:height" content="630"/>
      <meta name="twitter:card" content="summary_large_image"/>
    </>}
    {graph && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }}/>}
    {page.script && <script src={page.script} defer/>}
  </>)
  const body = renderToStaticMarkup(<Layout path={page.path}>{page.view}</Layout>)
  if (!template.includes('<!--abu:head-->') || !template.includes('<!--abu:body-->')) throw new Error('Missing document markers in the Vite template.')
  return template.replace('<!--abu:head-->', () => head).replace('<!--abu:body-->', () => body)
}

/** Markup for the pictures in public/og. Not part of any page. */
export const socialCards = [
  { name: 'home', size: { width: 1200, height: 630 }, html: renderToStaticMarkup(<SocialCard/>) },
  ...products.map(app => ({ name: app.slug, size: { width: 1200, height: 630 }, html: renderToStaticMarkup(<SocialCard app={app}/>) })),
  { name: 'logo', size: { width: 512, height: 512 }, html: renderToStaticMarkup(<div className="logo-card"><BrandMark/></div>) },
]

/** A plain-text summary for AI assistants that look for one. Built from the same data as the pages. */
export function renderLlms(origin?: string) {
  const link = (name: string, path: string) => '[' + name + '](' + (origin ? new URL(path, origin).href : path) + ')'
  const state = (key: string, soon: string) => { const offer = offerFor(key); return offer.state === 'sale' ? 'On sale, ' + offer.price : offer.state === 'free' ? 'Free download' : soon }
  return [
    '# ' + site.name, '',
    '> ' + site.baseDescription, '',
    anyOnSale || anyDownload ? 'Apps without a price or download below are not released yet.' : 'No app is on sale or available to download yet.', '',
    '## Apps', '',
    ...products.map(app => '- ' + link(app.name, '/apps/' + app.slug + '/') + ': ' + app.definition + ' Platforms: ' + app.platforms.join(', ') + '. Status: ' + state(app.slug, statusLabels[app.maturity] + ', not on sale') + '. Limits: ' + app.note),
    '- ' + link('Five-app bundle', '/bundle/') + ': ' + bundleProducts.map(app => app.name).join(', ') + '. Status: ' + state(BUNDLE, 'planned, not on sale') + '.', '',
    '## Guides', '',
    ...articles.map(article => '- ' + link(article.title, '/articles/' + article.slug + '/') + ': ' + article.description), '',
    '## Help', '',
    '- ' + link('Support and known limits', '/support/'),
    '- ' + link('All apps', '/apps/'), '',
  ].join('\n')
}
