import { ArticleGrid, AppList, Showcase } from '../components/Cards'
import { Desk } from '../components/Desk'
import { Faq } from '../components/Faq'
import { Icon } from '../components/Icon'
import { Crumb, PageTop } from '../components/Layout'
import { Mark } from '../components/Mark'
import { OfferActions, Status } from '../components/Offer'
import { Scene } from '../components/Scene'
import { Workflows } from '../components/Workflows'
import { appBreadcrumb, articleBreadcrumb } from '../config/breadcrumbs'
import { anyDownload, anyOnSale, BUNDLE, offerFor, platformLabels, type Platform } from '../config/commerce'
import { site } from '../config/site'
import { articles, type Article } from '../content/articles'
import { bundleProducts, products, statusLabels, type Product } from '../content/catalog'
import { appQuestions, storeQuestions } from '../content/faq'
import { practicePath } from '../content/practice'

const HOME_GUIDE_LIMIT = 4
const bundleOffer = offerFor(BUNDLE)
const notOnSale = 'Not on sale yet. Prices and downloads appear here when each app is ready.'

export function HomePage() {
  return <>
    <section className="hero" aria-labelledby="home-title">
      <div className="shell hero-copy">
        <h1 id="home-title">Desktop apps for files you’d rather not upload.</h1>
        <div>
          <p className="lead">Compare JSON, convert photos and PDFs, sort design files, search your folders. Seven apps for Mac and Windows that do the work on your own computer.</p>
          <div className="actions">{anyOnSale || anyDownload ? <a className="button" href="/pricing/">See prices</a> : <a className="button" href="#apps">See the apps</a>}<a className="text-link" href="/bundle/">Five-app bundle <Icon name="arrow"/></a></div>
        </div>
      </div>
      <div className="shell-wide"><Desk/>
        <p className="shell fineprint">Drawn from each app’s listed features. These are illustrations, not screenshots. {!anyOnSale && notOnSale}</p>
      </div>
    </section>

    <section id="apps" className="shell section" aria-labelledby="apps-title">
      <div className="section-top"><h2 id="apps-title">What do you need to get done?</h2><p>Each app does one kind of job. Pick the one you need, or <a href="/apps/">compare all seven</a>.</p></div>
      <Showcase/>
    </section>

    <LocalStory/>

    <section className="shell section bundle-spot" aria-labelledby="bundle-spot-title">
      <div className="bundle-icons" aria-hidden="true">{bundleProducts.map(app => <Mark key={app.slug} name={app.mark}/>)}</div>
      <div>
        <h2 id="bundle-spot-title">Take five apps as one bundle</h2>
        <p>{bundleOffer.price ? 'All five for ' + bundleOffer.price + ', less than buying them separately.' : 'Planned to cost less than buying the five separately. The price is not set yet.'}</p>
        <div className="actions"><OfferActions sku={BUNDLE} name="the bundle"/><a className="text-link" href="/bundle/">Explore the bundle <Icon name="arrow"/></a></div>
      </div>
    </section>

    <Faq questions={storeQuestions}/>

    <section className="shell section" aria-labelledby="guides-title">
      <div className="section-top"><h2 id="guides-title">Useful before you buy anything</h2><p>Step-by-step guides that work with tools you already have. <a href="/articles/">All guides</a></p></div>
      <ArticleGrid articles={articles.slice(0, HOME_GUIDE_LIMIT)}/>
    </section>
  </>
}

/** The reason the store exists, drawn as the two routes a file can take. */
function LocalStory() {
  return <section className="local" aria-labelledby="local-title">
    <div className="shell">
      <h2 id="local-title">An online converter needs a copy of your file. A desktop app doesn’t.</h2>
      <div className="routes">
        <figure className="route route-web"><figcaption>A typical online tool</figcaption>
          <ol><li><Icon name="laptop"/>Your computer</li><li><Icon name="server"/>Someone’s server</li><li><Icon name="laptop"/>Your computer</li></ol>
          <p>Upload, wait, download. A copy has been on a machine you don’t control.</p>
        </figure>
        <figure className="route route-local"><figcaption>An Abu Store app</figcaption>
          <ol><li><Icon name="laptop"/>Your computer</li></ol>
          <p>Open, change, save. You can switch the Wi-Fi off and carry on.</p>
        </figure>
      </div>
    </div>
  </section>
}

export function CatalogPage() {
  return <>
    <PageTop heading="Offline desktop apps for Mac and Windows" lead="Seven apps, each for one kind of job. Check what every app does, what it runs on and how close it is to release."/>
    <section className="shell section section-first"><h2 className="sr-only">All apps</h2><AppList products={products}/></section>
    <Workflows/>
  </>
}

export function ProductPage({ app }: { app: Product }) {
  const relatedGuides = articles.filter((article) => article.related.includes(app.slug))
  const heroGuide = app.heroGuide
  if (heroGuide && !relatedGuides.some(article => article.slug === heroGuide.slug)) throw new Error('Invalid hero guide: ' + app.slug)
  const offer = offerFor(app.slug)
  return <>
    <Crumb {...appBreadcrumb(app.name)}/>
    <section className="shell product-hero" aria-labelledby="app-title">
      <div className="product-id"><Mark name={app.mark}/><p>{app.name}</p><Status app={app} link/></div>
      <h1 id="app-title">{app.heading}</h1>
      <div>
        <p className="lead">{app.heroLead}</p>
        <p className="hero-platforms">Platforms: {app.platforms.join(' · ')}</p>
        <div className="actions">
          <OfferActions sku={app.slug} name={app.name}/>
          {offer.state === 'soon' && <a className="button" href="#features">See what it does</a>}
          {heroGuide ? <a className="text-link" href={'/articles/' + heroGuide.slug + '/'}>{heroGuide.label} <Icon name="arrow"/></a> : <a className="text-link" href="/apps/">Compare all apps <Icon name="arrow"/></a>}
        </div>
      </div>
    </section>
    <div className="shell-wide product-stage"><Scene app={app}/><p className="shell fineprint">{app.mark === 'knowledge' ? 'A concept drawing of planned tools, not a screenshot.' : 'An illustration of the features listed below, not a screenshot.'}</p></div>

    <section id="features" className="shell section features" aria-labelledby="features-title">
      <div className="section-top"><h2 id="features-title">{app.maturity === 'development' ? 'What the development build does' : 'What you can do with it'}</h2><p>{app.intro}</p></div>
      <dl>{app.features.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
      <p className="limits"><strong>Know before you choose</strong> {app.note}</p>
    </section>

    <section id="availability" className={'shell section availability hue-' + app.mark} aria-labelledby="availability-title">
      <Mark name={app.mark}/>
      <div>
        <h2 id="availability-title">{offer.state === 'sale' ? 'Buy ' + app.name + ' for ' + offer.price : offer.state === 'free' ? 'Download ' + app.name : app.name + ' is not on sale yet'}</h2>
        <p>{offer.state === 'soon' ? 'It is ' + (app.maturity === 'preview' ? 'in pre-release' : 'in development') + '. The price and the download will appear on this page when it is ready.' : 'Runs on ' + app.platforms.join(', ') + '.'}</p>
        <div className="actions"><OfferActions sku={app.slug} name={app.name}/>{app.inBundle && <a className="text-link" href="/bundle/">Part of the five-app bundle <Icon name="arrow"/></a>}</div>
      </div>
      <dl><div><dt>Runs on</dt><dd>{app.platforms.join(', ')}</dd></div><div><dt>Status</dt><dd>{offer.state === 'soon' ? statusLabels[app.maturity] : 'Available'}</dd></div><div><dt>Price</dt><dd>{offer.price ?? (offer.state === 'free' ? 'Free' : 'Not set yet')}</dd></div></dl>
    </section>

    <Faq questions={appQuestions(app)} title={'Questions about ' + app.name}/>

    {relatedGuides.length > 0 && <section className="shell section" aria-labelledby="app-guides">
      <div className="section-top"><h2 id="app-guides">Related guides</h2></div><ArticleGrid articles={relatedGuides}/>
    </section>}
    <section className="shell section" aria-labelledby="more-apps"><div className="section-top"><h2 id="more-apps">More apps</h2></div><AppList products={[1, 2, 3].map(step => products[(products.indexOf(app) + step) % products.length])}/></section>
  </>
}

export function BundlePage() {
  return <>
    <section className="shell page-top bundle-top" aria-labelledby="bundle-title">
      <div className="bundle-icons" aria-hidden="true">{bundleProducts.map(app => <Mark key={app.slug} name={app.mark}/>)}</div>
      <h1 id="bundle-title">Five desktop apps, one bundle</h1>
      <p className="lead">Developer tools, file conversion, a design library, desktop search and quick access. {bundleOffer.price ? 'All five for ' + bundleOffer.price + '.' : 'Planned to cost less together than separately.'}</p>
      <p className="product-meta"><span className={'status status-' + (bundleOffer.state === 'soon' ? 'preview' : 'live')}>{bundleOffer.price ?? 'Not on sale yet'}</span><span>For Apple silicon Mac and Windows x64. Each app’s own platforms are listed below.</span></p>
      <div className="actions"><OfferActions sku={BUNDLE} name="the bundle"/><a className={bundleOffer.state === 'soon' ? 'button' : 'text-link'} href="#included">See what’s included</a></div>
    </section>
    <section id="included" className="shell section" aria-labelledby="included-title"><div className="section-top"><h2 id="included-title">What’s in the bundle</h2><p>Workspace Manager and Visual Knowledge Manager are not part of it.</p></div><AppList products={bundleProducts}/></section>
  </>
}

export function PricingPage() {
  return <>
    <PageTop heading="Pricing" lead={anyOnSale ? 'Buy the app you need, or take five together. Apps without a price are not on sale yet.' : 'No prices yet. The apps are still being finished, and nothing on this site can be bought today.'}/>
    <section className="shell section section-first" aria-labelledby="price-title">
      <h2 id="price-title" className="sr-only">Prices by app</h2>
      <div className="price-bundle">
        <div className="bundle-icons" aria-hidden="true">{bundleProducts.map(app => <Mark key={app.slug} name={app.mark}/>)}</div>
        <div><h3>Five-app bundle</h3><p>{bundleProducts.map(app => app.name).join(', ')}.</p><div className="actions"><OfferActions sku={BUNDLE} name="the bundle"/><a className="text-link" href="/bundle/">What’s in the bundle <Icon name="arrow"/></a></div></div>
        <p className="price">{bundleOffer.price ?? 'Price not set'}<small>{bundleOffer.price ? 'one payment, five apps' : 'planned below the price of the five apps'}</small></p>
      </div>
      <div className="price-scroll"><table className="price-table"><caption className="sr-only">Status and price of each app</caption>
        <thead><tr><th scope="col">App</th><th scope="col">Runs on</th><th scope="col">Status</th><th scope="col">Price</th></tr></thead>
        <tbody>{products.map(app => { const offer = offerFor(app.slug); return <tr key={app.slug}>
          <th scope="row"><a href={'/apps/' + app.slug + '/'}><Mark name={app.mark}/>{app.name}</a></th><td>{app.platforms.join(', ')}</td><td>{offer.state === 'soon' ? statusLabels[app.maturity] : 'Available'}</td><td>{offer.state === 'sale' ? <a className="button button-small" href={offer.checkoutUrl}>Buy for {offer.price}</a> : offer.state === 'free' ? 'Free' : 'Not set yet'}</td>
        </tr> })}</tbody>
      </table></div>
    </section>
  </>
}

const platformNotes: Record<Platform, { needs: string; match: RegExp }> = {
  mac: { needs: 'A Mac with Apple silicon (M1 or later). The apps are not being built for Intel Macs.', match: /Mac/ },
  windows: { needs: 'A 64-bit (x64) Windows PC.', match: /Windows/ },
  linux: { needs: 'A 64-bit (x64) Linux PC. Only development builds exist so far.', match: /Linux/ },
}

export function DownloadPage() {
  return <>
    <PageTop heading="Downloads" lead={anyDownload ? 'Pick your computer, then the app.' : 'There is nothing to download yet. Here is what is being built for each kind of computer.'}/>
    <section className="shell section section-first downloads" aria-label="Downloads by computer">
      {(Object.keys(platformNotes) as Platform[]).map(platform => <section key={platform} id={platform} data-platform={platform} aria-labelledby={platform + '-title'}>
        <div><h2 id={platform + '-title'}>{platformLabels[platform]}</h2><p className="your-computer" hidden>This looks like your computer</p><p>{platformNotes[platform].needs}</p></div>
        <ul>{products.filter(app => app.platforms.some(name => platformNotes[platform].match.test(name))).map(app => {
          const offer = offerFor(app.slug)
          const file = offer.downloads.find(item => item.platform === platform)
          return <li key={app.slug}><Mark name={app.mark}/><a href={'/apps/' + app.slug + '/'}>{app.name}</a>{file ? <a className="button button-small" href={file.url}><Icon name="download"/>{offer.state === 'free' ? 'Download' : 'Free trial'} {file.version}</a> : <Status app={app}/>}</li>
        })}</ul>
      </section>)}
    </section>
  </>
}

export function SupportPage() {
  const { supportEmail } = site.contact
  return <>
    <PageTop heading="Support" lead="Check whether an app fits your computer and your files before you choose it."/>
    <section className="shell section section-first contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>{supportEmail ? <>Write to <a href={'mailto:' + supportEmail}>{supportEmail}</a>. Say which app and version you use, and whether you are on a Mac or Windows.</> : 'There is no support address yet, because no app has been released. It will be listed here before anything goes on sale.'}</p>
    </section>
    <Faq questions={storeQuestions} title="Common questions"/>
    <section className="shell section" aria-labelledby="fit-title">
      <div className="section-top"><h2 id="fit-title">Known limits, app by app</h2><p>What each app does not do today. Read this first if you have an unusual file or setup.</p></div>
      <dl className="limits-list">{products.map(app => <div key={app.slug}><dt><Mark name={app.mark}/><a href={'/apps/' + app.slug + '/'}>{app.name}</a></dt><dd>{app.note}</dd></div>)}</dl>
    </section>
  </>
}

export function ArticlesPage() {
  return <><PageTop heading="Guides for working offline" lead="Step-by-step guides and comparisons for everyday desktop work, with examples you can follow on your computer."/><section className="shell section section-first"><h2 className="sr-only">All guides</h2><ArticleGrid articles={articles}/></section></>
}

export function ArticlePage({ article }: { article: Article }) {
  const moreReading = articles.filter((other) => article.moreReading?.includes(other.slug))
  return <><Crumb {...articleBreadcrumb(article.title)}/><article className="shell article">
    <header className="page-top"><h1>{article.title}</h1><p className="lead">{article.description}</p></header>
    <div className="prose">{article.sections.map(({title, paragraphs, examples, practice}) => <section key={title}><h2>{title}</h2>{paragraphs.map((p) => <p key={p}>{p}</p>)}{!!practice?.length && <div className="practice-files"><strong>Synthetic practice files (not app installers)</strong><ul className="guide-list">{practice.map(file => <li key={file.file}><a href={practicePath(article.slug, file)} download={file.filename}>Download {file.filename}</a></li>)}</ul></div>}{examples?.map(({label, code}) => <figure className="code-example" key={label}><figcaption>{label}</figcaption><pre><code>{code}</code></pre></figure>)}</section>)}
      {!!article.references?.length && <section><h2>References</h2><ul className="guide-list">{article.references.map(({label, href}) => <li key={href}><a href={href}>{label}</a></li>)}</ul></section>}
      {!!moreReading.length && <section><h2>Further reading</h2><ul className="guide-list">{moreReading.map((other) => <li key={other.slug}><a href={'/articles/' + other.slug + '/'}>{other.title}</a></li>)}</ul></section>}
    </div>
    </article><section className="shell section" aria-labelledby="related-title"><div className="section-top"><h2 id="related-title">Related apps</h2></div><AppList products={products.filter((p) => article.related.includes(p.slug))}/></section></>
}

export function PrivacyPage() {
  return <><PageTop heading="Privacy" lead="What this website collects. The apps are separate and keep your files on your computer."/>
    <div className="shell prose"><h2>What the site does today</h2><p>This version does not ask you to create an account, upload files, or enter payment information. Its pages do not include third-party analytics or advertising scripts. The hosting service may process normal request information to deliver and protect the site.</p><p>The Downloads page reads your browser’s own description of your computer to highlight Mac, Windows or Linux. That check runs in your browser and is not sent or stored.</p><h2>Desktop apps are separate</h2><p>See each app’s page for its local workflow and release status. Payment and account details will be documented before those features are turned on.</p></div></>
}

export function TermsPage() {
  const { refundPolicy } = site.contact
  return <><PageTop heading="Terms and refunds" lead={anyOnSale ? 'What applies when you buy an app.' : 'Nothing is on sale yet, so there is nothing to agree to today.'}/>
    <div className="shell prose"><h2>Refunds</h2><p>{refundPolicy ?? 'The refund policy will be published here before the first app goes on sale.'}</p><h2>Licence</h2><p>Each app’s licence, including how many computers it covers and how updates work, will be stated before checkout opens.</p><h2>Using this site</h2><p>Try the steps in a guide on copies of your files first.</p></div></>
}

export function NotFoundPage() {
  return <><PageTop heading="Page not found" lead="The link may have changed. You can still find every app in the catalog."/><div className="shell section section-first"><a className="button" href="/apps/">Go to all apps</a></div></>
}
