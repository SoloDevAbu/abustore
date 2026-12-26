import { Arrow } from '../components/Arrow'
import { ArticleGrid, ProductGrid } from '../components/Cards'
import { Workflows } from '../components/Workflows'
import { Crumb, PageTop } from '../components/Layout'
import { CollectionArtwork, ProductArtwork } from '../components/Showcase'
import { articles, type Article } from '../content/articles'
import { practicePath } from '../content/practice'
import { bundleProducts, products, statusLabels, type Product } from '../content/catalog'
import { store } from '../config/site'
import { appBreadcrumb, articleBreadcrumb } from '../config/breadcrumbs'

const HOME_GUIDE_LIMIT = 4

export function HomePage() {
  return <>
    <section className="shell hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="eyebrow signal"><i/> FOR MAC &amp; WINDOWS</p>
        <h1 id="home-title">Desktop apps<br/> that work <span>offline.</span></h1>
        <p className="lead">Developer tools, file conversion, and a growing collection of desktop software. Keep your work on your computer.</p>
        <div className="actions"><a className="button" href="#apps">Explore all apps <Arrow direction="down"/></a><a className="plain-link" href="/bundle/">See the bundle <Arrow/></a></div>
        <p className="hero-note">Pre-release catalog. Explore what’s in development.</p>
      </div>
      <CollectionArtwork products={products}/>
    </section>
    <section id="apps" className="shell section ruled">
      <div className="section-top"><div><p className="eyebrow">01 / THE COLLECTION</p><h2>Find your next desktop tool.</h2></div><a className="plain-link" href="/apps/">Browse the catalog <Arrow/></a></div>
      <ProductGrid products={products} />
      <div className="actions"><a className="plain-link" href="/apps/#workflows">Explore app combinations <Arrow/></a></div>
    </section>
    <section className="shell section bundle-spot">
      <div><p className="eyebrow">02 / THE BUNDLE</p><h2>Explore the planned five-app bundle.</h2><p>Planned to cost less than the five apps bought separately. Purchases are not open yet.</p></div>
      <a className="button button-light" href="/bundle/">Explore the bundle <Arrow/></a>
    </section>
    <section className="shell section ruled"><div className="section-top"><div><p className="eyebrow">03 / GUIDES</p><h2>Work locally, with less friction.</h2></div><a className="plain-link" href="/articles/">All articles <Arrow/></a></div><ArticleGrid articles={articles.slice(0, HOME_GUIDE_LIMIT)} /></section>
  </>
}

export function CatalogPage() {
  return <><PageTop eyebrow="The collection" heading="Offline desktop apps." lead="Find a tool for your exact job: developing, organizing creative assets, editing files, staying focused, or searching locally."><div className="actions"><a className="plain-link" href="#workflows">Jump to app combinations <Arrow direction="down"/></a></div></PageTop><section className="shell section compact"><h2 className="sr-only">The app collection</h2><ProductGrid products={products}/></section><Workflows/></>
}

export function ProductPage({ app }: { app: Product }) {
  const relatedGuides = articles.filter((article) => article.related.includes(app.slug))
  const heroGuide = app.heroGuide
  if (heroGuide && !relatedGuides.some(article => article.slug === heroGuide.slug)) throw new Error('Invalid hero guide: ' + app.slug)
  return <>
    <Crumb {...appBreadcrumb(app.name)}/>
    <section className="shell product-hero" aria-labelledby="app-title">
      <div className="hero-copy">
        <p className="eyebrow signal"><i/> {app.name}</p>
        <h1 id="app-title">{app.heading}</h1>
        <p className="lead">{app.heroLead}</p>
        <div className="actions"><a className="button" href="#features">Explore features <Arrow direction="down"/></a>{heroGuide ? <a className="plain-link" href={'/articles/' + heroGuide.slug + '/'}>{heroGuide.label} <Arrow/></a> : <a className="plain-link" href="#availability">Availability <Arrow/></a>}</div>
        <div className="product-meta">{heroGuide ? <a className="badge" href="#availability">{statusLabels[app.maturity]} · Availability</a> : <span className="badge">{statusLabels[app.maturity]}</span>}<span>{app.platforms.join(' · ')}</span></div>
      </div>
      <ProductArtwork app={app}/>
    </section>
    <section id="features" className="shell section compact ruled">
      <div className="section-top"><div><p className="eyebrow">01 / FEATURES</p><h2>{app.maturity === 'development' ? 'What the development build does.' : 'What you can do.'}</h2></div></div>
      <p className="section-intro">{app.intro}</p>
      <div className="feature-grid">{app.features.map(({title, detail}, i) => <article className="feature" key={title}><span className="eyebrow">{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
      <p className="note"><strong>Good to know:</strong> {app.note}</p>
    </section>
    <section id="availability" className="shell section compact ruled">
      <p className="eyebrow">02 / RELEASE STATUS</p><h2>Availability.</h2><p>{store.checkoutMessage}</p>
      <div className="actions">{app.inBundle && <a className="plain-link" href="/bundle/">Explore the five-app bundle <Arrow/></a>}<a className="plain-link" href="/apps/">Back to all apps <Arrow/></a></div>
    </section>
    {relatedGuides.length > 0 && <section className="shell section compact ruled" aria-labelledby="app-guides">
      <h2 id="app-guides">Related guides</h2><ArticleGrid articles={relatedGuides}/>
    </section>}
  </>
}

export function BundlePage() {
  return <>
    <section className="shell hero" aria-labelledby="bundle-title">
      <div className="hero-copy"><p className="eyebrow signal"><i/> THE FIVE-APP BUNDLE</p><h1 id="bundle-title">Five desktop apps, one bundle.</h1>
      <p className="lead">The original five apps, planned to cost less together than separately. Other apps are not included.</p>
      <p className="product-meta"><span className="badge">Not available to buy yet</span><span>Apple silicon Mac and Windows x64 focus. Check each app below for target platforms and development builds.</span></p>
      <div className="actions"><a className="button" href="#included">See what’s included <Arrow direction="down"/></a></div></div>
      <CollectionArtwork products={bundleProducts} platformCaption="PRE-RELEASE"/>
    </section>
    <section id="included" className="shell section compact ruled"><h2>Planned bundle apps.</h2><ProductGrid products={bundleProducts} showPlatforms/><p className="note">{store.checkoutMessage}</p></section>
  </>
}
export function ArticlesPage() {
  return <><PageTop eyebrow="Resources" heading="Guides for working offline." lead="Step-by-step guides and comparisons for everyday desktop work, with examples you can follow on your computer."/><section className="shell section compact"><h2 className="sr-only">All guides</h2><ArticleGrid articles={articles}/></section></>
}

export function ArticlePage({ article }: { article: Article }) {
  const moreReading = articles.filter((other) => article.moreReading?.includes(other.slug))
  return <><Crumb {...articleBreadcrumb(article.title)}/><article>
    <PageTop eyebrow={article.category} heading={article.title} lead={article.description}/>
    <div className="shell prose">{article.sections.map(({title, paragraphs, examples, practice}) => <section key={title}><h2>{title}</h2>{paragraphs.map((p) => <p key={p}>{p}</p>)}{!!practice?.length && <div className="practice-files"><strong>Synthetic practice files (not app installers)</strong><ul className="guide-list">{practice.map(file => <li key={file.file}><a href={practicePath(article.slug, file)} download={file.filename}>Download {file.filename}</a></li>)}</ul></div>}{examples?.map(({label, code}) => <figure className="code-example" key={label}><figcaption>{label}</figcaption><pre><code>{code}</code></pre></figure>)}</section>)}
      {!!article.references?.length && <section><h2>References</h2><ul className="guide-list">{article.references.map(({label, href}) => <li key={href}><a href={href}>{label}</a></li>)}</ul></section>}
      {!!moreReading.length && <section><h2>Further reading</h2><ul className="guide-list">{moreReading.map((other) => <li key={other.slug}><a href={'/articles/' + other.slug + '/'}>{other.title}</a></li>)}</ul></section>}
    </div>
    </article><section className="shell section compact ruled"><h2>Related apps.</h2><ProductGrid products={products.filter((p) => article.related.includes(p.slug))}/></section></>
}

export function PrivacyPage() {
  return <><PageTop eyebrow="About this website" heading="Privacy" lead="This version of the storefront is a public catalog, not a checkout."/>
    <div className="shell prose"><h2>What the site does today</h2><p>This version does not ask you to create an account, upload files, or enter payment information. Its pages do not include third-party analytics or advertising scripts. The hosting service may process normal request information to deliver and protect the site.</p><h2>Desktop apps are separate</h2><p>See each app’s page for its local workflow and release status. Payment and account details will be documented before those features are turned on.</p></div></>
}

export function NotFoundPage() {
  return <><PageTop eyebrow="404" heading="Page not found." lead="The link may have changed. You can still find our desktop apps in the catalog."/><div className="shell section compact"><a className="button" href="/apps/">Go to the app catalog</a></div></>
}
