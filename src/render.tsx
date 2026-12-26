import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Layout } from './components/Layout'
import { articles } from './content/articles'
import { practicePath } from './content/practice'
import { products } from './content/catalog'
import { site } from './config/site'
import { appBreadcrumb, articleBreadcrumb, type Breadcrumb } from './config/breadcrumbs'
import {
  ArticlePage, ArticlesPage, BundlePage, CatalogPage, HomePage, NotFoundPage, PrivacyPage, ProductPage,
} from './pages/Pages'

type Route = {
  path: string
  title: string
  description: string
  view: ReactElement
  graph?: Record<string, unknown>
  breadcrumb?: Breadcrumb
  index?: false
}

export const practiceFiles = articles.flatMap(article => article.sections.flatMap(section =>
  (section.practice ?? []).map(file => ({ path: practicePath(article.slug, file), content: file.content }))))

export const routes: readonly Route[] = [
  { path: '/', title: 'Local desktop apps for work and creative projects', description: site.baseDescription, view: <HomePage/>, graph: { '@type': 'WebSite', name: site.name } },
  { path: '/apps/', title: 'Explore all desktop apps', description: 'Explore offline apps for development, productivity, file conversion, asset management, and personal search. Compare single tools and app combinations.', view: <CatalogPage/> },
  ...products.map((app): Route => ({
    path: '/apps/' + app.slug + '/',
    title: app.seoTitle,
    description: app.short,
    view: <ProductPage app={app}/>,
    breadcrumb: appBreadcrumb(app.name),
    graph: { '@type': 'SoftwareApplication', name: app.name, operatingSystem: app.platforms.join(', '), applicationCategory: app.category, creativeWorkStatus: app.maturity === 'development' ? 'In development' : 'Pre-release' },
  })),
  { path: '/bundle/', title: 'Five-app desktop software bundle', description: 'Explore the planned Abu Store bundle for local desktop work. Individual app and bundle prices will be announced before checkout opens.', view: <BundlePage/> },
  { path: '/articles/', title: 'Articles & guides for working locally', description: 'Learn how to work with local files and choose offline desktop tools with step-by-step examples and comparisons.', view: <ArticlesPage/> },
  ...articles.map((article): Route => ({
    path: '/articles/' + article.slug + '/',
    title: article.title,
    description: article.description,
    view: <ArticlePage article={article}/>,
    breadcrumb: articleBreadcrumb(article.title),
    graph: { '@type': 'Article', headline: article.title, publisher: { '@type': 'Organization', name: site.name } },
  })),
  { path: '/privacy/', title: 'Storefront privacy', description: 'What the Abu Store catalog collects and how it differs from desktop applications and future checkout.', view: <PrivacyPage/>, index: false },
]

export function resolveRoute(path: string) {
  const normalized = path === '/' ? path : path.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
  return routes.find((route) => route.path === normalized)
}

const notFound: Route = { path: '/404.html', title: 'Page not found', description: 'Return to the Abu Store app catalog.', view: <NotFoundPage/>, index: false }

export function renderDocument(template: string, route?: Route, origin?: string) {
  const page = route ?? notFound
  const canonical = origin && page.index !== false ? new URL(page.path, origin).href : undefined
  const title = page.title + ' | ' + site.name
  const nodes: Array<Record<string, unknown>> = []
  if (canonical && page.graph) nodes.push({ ...page.graph, url: canonical, description: page.description })
  if (canonical && origin && page.breadcrumb) {
    const { parent, href, name } = page.breadcrumb
    const trail = [
      { name: 'Home', item: new URL('/', origin).href },
      { name: parent, item: new URL(href, origin).href },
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
    <meta name="robots" content={canonical ? 'index,follow' : 'noindex,follow'}/>
    {canonical && <link rel="canonical" href={canonical}/>}
    <meta property="og:site_name" content={site.name}/>
    <meta property="og:title" content={title}/>
    <meta property="og:description" content={page.description}/>
    <meta property="og:type" content={page.graph?.['@type'] === 'Article' ? 'article' : 'website'}/>
    {canonical && <meta property="og:url" content={canonical}/>}
    {graph && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }}/>}
  </>)
  const body = renderToStaticMarkup(<Layout path={page.path}>{page.view}</Layout>)
  if (!template.includes('<!--abu:head-->') || !template.includes('<!--abu:body-->')) throw new Error('Missing document markers in the Vite template.')
  return template.replace('<!--abu:head-->', () => head).replace('<!--abu:body-->', () => body)
}
