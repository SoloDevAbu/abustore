import { Arrow } from '../components/Arrow'
import { ArticleGrid, ProductGrid } from '../components/Cards'
import { Crumb, PageTop } from '../components/Layout'
import { CollectionArtwork, ProductArtwork } from '../components/Showcase'
import { articles, type Article } from '../content/articles'
import { products, statusLabels, type Product } from '../content/catalog'
import { store } from '../config/site'

export function HomePage() {
  return <>
    <section className="shell hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="eyebrow signal"><i/> FOR MAC &amp; WINDOWS</p>
        <h1 id="home-title">Desktop apps<br/> that work <span>offline.</span></h1>
        <p className="lead">Developer tools, a productivity overlay, an asset library, file conversion, and personal search. Keep your work on your computer.</p>
        <div className="actions"><a className="button" href="#apps">Explore all apps <Arrow direction="down"/></a><a className="plain-link" href="/bundle/">See the bundle <Arrow/></a></div>
        <p className="hero-note">Pre-release catalog. Explore what’s in development.</p>
      </div>
      <CollectionArtwork products={products}/>
    </section>
    <section id="apps" className="shell section ruled">
      <div className="section-top"><div><p className="eyebrow">01 / THE COLLECTION</p><h2>Find your next desktop tool.</h2></div><a className="plain-link" href="/apps/">Browse the catalog <Arrow/></a></div>
      <ProductGrid products={products} />
    </section>
    <section className="shell section bundle-spot">
      <div><p className="eyebrow">02 / THE BUNDLE</p><h2>Get the whole collection.</h2><p>Bundle pricing will be lower than buying every app individually.</p></div>
      <a className="button button-light" href="/bundle/">Explore the bundle <Arrow/></a>
    </section>
    <section className="shell section ruled"><div className="section-top"><div><p className="eyebrow">03 / GUIDES</p><h2>Work locally, with less friction.</h2></div><a className="plain-link" href="/articles/">All articles <Arrow/></a></div><ArticleGrid articles={articles} /></section>
  </>
}

export function CatalogPage() {
  return <><PageTop eyebrow="The collection" heading="Offline desktop apps." lead="Find a tool for your exact job: developing, organizing creative assets, editing files, staying focused, or searching locally."/><section className="shell section compact"><h2 className="sr-only">The app collection</h2><ProductGrid products={products}/></section></>
}

export function ProductPage({ app }: { app: Product }) {
  return <>
    <Crumb parent="Apps" href="/apps/" name={app.name}/>
    <section className="shell product-hero" aria-labelledby="app-title">
      <div className="hero-copy">
        <p className="eyebrow signal"><i/> {app.name}</p>
        <h1 id="app-title">{app.heading}</h1>
        <p className="lead">{app.heroLead}</p>
        <div className="actions"><a className="button" href="#features">Explore features <Arrow direction="down"/></a><a className="plain-link" href="#availability">Availability <Arrow/></a></div>
        <div className="product-meta"><span className="badge">{statusLabels[app.maturity]}</span><span>{app.platforms.join(' · ')}</span></div>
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
      <div className="actions"><a className="plain-link" href="/bundle/">Explore the all-app bundle <Arrow/></a><a className="plain-link" href="/apps/">Back to all apps <Arrow/></a></div>
    </section>
  </>
}

export function BundlePage() {
  return <>
    <section className="shell hero" aria-labelledby="bundle-title">
      <div className="hero-copy"><p className="eyebrow signal"><i/> THE ALL-APP BUNDLE</p><h1 id="bundle-title">The desktop collection, together.</h1>
      <p className="lead">Buy individual apps when you only need one. If several fit your workflow, the planned bundle will cost less than buying them separately.</p>
      <div className="actions"><a className="button" href="#included">See what’s included <Arrow direction="down"/></a></div></div>
      <CollectionArtwork products={products}/>
    </section>
    <section id="included" className="shell section compact ruled"><h2>Planned bundle apps.</h2><ProductGrid products={products}/><p className="note">{store.checkoutMessage}</p></section>
  </>
}
export function ArticlesPage() {
  return <><PageTop eyebrow="Resources" heading="Guides for working offline." lead="Decide when a local tool is the better choice, and learn how to organize and find the files you use."/><section className="shell section compact"><h2 className="sr-only">Latest guides</h2><ArticleGrid articles={articles}/></section></>
}

export function ArticlePage({ article }: { article: Article }) {
  return <><Crumb parent="Articles" href="/articles/" name={article.title}/><article>
    <PageTop eyebrow={article.category} heading={article.title} lead={article.description}/>
    <div className="shell prose">{article.sections.map(({title, paragraphs}) => <section key={title}><h2>{title}</h2>{paragraphs.map((p) => <p key={p}>{p}</p>)}</section>)}</div>
    </article><section className="shell section compact ruled"><h2>Related apps.</h2><ProductGrid products={products.filter((p) => article.related.includes(p.slug))}/></section></>
}

export function PrivacyPage() {
  return <><PageTop eyebrow="About this website" heading="Privacy" lead="This version of the storefront is a public catalog, not a checkout."/>
    <div className="shell prose"><h2>What the site does today</h2><p>This version does not ask you to create an account, upload files, or enter payment information. Its pages do not include third-party analytics or advertising scripts. The hosting service may process normal request information to deliver and protect the site.</p><h2>Desktop apps are separate</h2><p>See each app’s page for its local workflow and release status. Payment and account details will be documented before those features are turned on.</p></div></>
}

export function NotFoundPage() {
  return <><PageTop eyebrow="404" heading="Page not found." lead="The link may have changed. You can still find our desktop apps in the catalog."/><div className="shell section compact"><a className="button" href="/apps/">Go to the app catalog</a></div></>
}
