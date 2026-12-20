import { ArticleGrid, ProductGrid } from '../components/Cards'
import { Crumb, PageTop } from '../components/Layout'
import { Mark } from '../components/Mark'
import { articles, type Article } from '../content/articles'
import { products, statusLabels, type Product } from '../content/catalog'
import { store } from '../config/site'

export function HomePage() {
  return <>
    <section className="shell hero">
      <div>
        <p className="eyebrow">Independent desktop software</p>
        <h1>Useful tools.<br/><em>Your computer.</em></h1>
        <p className="lead">A collection of desktop apps for developers, creatives, and anyone who wants to do more locally.</p>
        <div className="actions"><a className="button" href="#apps">Explore the apps <span aria-hidden="true">↓</span></a><a className="plain-link" href="/bundle/">See the bundle <span aria-hidden="true">↗</span></a></div>
      </div>
      <aside className="hero-board" aria-label="App collection">
        <div className="board-head"><span>THE COLLECTION</span><span>{String(products.length).padStart(2, '0')} APPS</span></div>
        {products.map((app, i) => <a className="board-row" key={app.slug} href={'/apps/' + app.slug + '/'}><span className="board-num">{String(i + 1).padStart(2, '0')}</span><Mark name={app.mark} /><span>{app.name}</span><span aria-hidden="true">↗</span></a>)}
      </aside>
    </section>
    <section id="apps" className="shell section">
      <div className="section-top"><div><p className="eyebrow">The catalog</p><h2>Find the app for the job.</h2></div><a className="plain-link" href="/apps/">View all apps <span aria-hidden="true">↗</span></a></div>
      <ProductGrid products={products} />
    </section>
    <section className="shell section bundle-spot">
      <div><p className="eyebrow">The all-app bundle</p><h2>More than one tool in your workflow?</h2><p>Explore the collection together. Bundle pricing will be set below the combined individual prices.</p></div>
      <a className="button" href="/bundle/">Explore the bundle <span aria-hidden="true">↗</span></a>
    </section>
    <section className="shell section"><div className="section-top"><div><p className="eyebrow">Field notes</p><h2>Guides for working locally.</h2></div><a className="plain-link" href="/articles/">All articles <span aria-hidden="true">↗</span></a></div><ArticleGrid articles={articles} /></section>
  </>
}

export function CatalogPage() {
  return <><PageTop eyebrow="The catalog" heading="Desktop apps" lead="Explore local tools for development, productivity, creative libraries, media, and personal search."/><section className="shell section compact"><h2 className="sr-only">The app collection</h2><ProductGrid products={products}/></section></>
}

export function ProductPage({ app }: { app: Product }) {
  return <>
    <Crumb parent="Apps" href="/apps/" name={app.name}/>
    <section className="shell page-top product-hero"><div>
      <p className="eyebrow">{app.category} · {app.name}</p><h1>{app.heading}</h1><p className="lead">{app.intro}</p>
    </div><aside className="spec-box" aria-label="App details">
      <Mark name={app.mark}/><p className="badge">{statusLabels[app.maturity]}</p><h2>{app.name}</h2><ul className="platforms">{app.platforms.map((label) => <li key={label}>{label}</li>)}</ul>
    </aside></section>
    <section className="shell section compact"><h2>{app.maturity === 'development' ? 'What’s planned' : 'What you can do'}</h2>
      <div className="feature-grid">{app.features.map(({title, detail}) => <article className="feature" key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
      <p className="note"><strong>Good to know:</strong> {app.note}</p>
    </section>
    <section className="shell section compact"><h2>Availability</h2><p>{store.checkoutMessage}</p><a className="plain-link" href="/bundle/">Explore the all-app bundle <span aria-hidden="true">↗</span></a></section>
  </>
}

export function BundlePage() {
  return <><PageTop eyebrow="The all-app bundle" heading="Get the collection together" lead="Buy individual apps when you only need one, or choose the all-app bundle when several fit your workflow. The all-app bundle will cost less than buying each app separately."/>
    <section className="shell section compact"><h2>Included in the planned bundle</h2><ProductGrid products={products}/><p className="note">{store.checkoutMessage}</p></section></>
}

export function ArticlesPage() {
  return <><PageTop eyebrow="Abu Store resources" heading="Articles & guides" lead="Practical ways to decide what to keep offline, organize a local library, and choose a desktop tool."/><section className="shell section compact"><h2 className="sr-only">Latest guides</h2><ArticleGrid articles={articles}/></section></>
}

export function ArticlePage({ article }: { article: Article }) {
  return <><Crumb parent="Articles" href="/articles/" name={article.title}/><article>
    <PageTop eyebrow={article.category} heading={article.title} lead={article.description}/>
    <div className="shell prose">{article.sections.map(({title, paragraphs}) => <section key={title}><h2>{title}</h2>{paragraphs.map((p) => <p key={p}>{p}</p>)}</section>)}</div>
    </article><section className="shell section compact"><h2>Related apps</h2><ProductGrid products={products.filter((p) => article.related.includes(p.slug))}/></section></>
}

export function PrivacyPage() {
  return <><PageTop eyebrow="About this website" heading="Privacy" lead="This version of the storefront is a public catalog, not a checkout."/>
    <div className="shell prose"><h2>What the site does today</h2><p>This version does not ask you to create an account, upload files, or enter payment information. Its pages do not include third-party analytics or advertising scripts. The hosting service may process normal request information to deliver and protect the site.</p><h2>Desktop apps are separate</h2><p>See each app’s page for its local workflow and release status. Payment and account details will be documented before those features are turned on.</p></div></>
}

export function NotFoundPage() {
  return <><PageTop eyebrow="404" heading="That page isn’t here" lead="The link may have changed. You can still find all our desktop apps in the catalog."/><div className="shell section compact"><a className="button" href="/apps/">Go to the app catalog</a></div></>
}
