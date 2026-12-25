import type { ReactNode } from 'react'
import { site } from '../config/site'
import type { Breadcrumb } from '../config/breadcrumbs'
import { products } from '../content/catalog'

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="shell header-row">
        <Brand />
        <nav aria-label="Main navigation">
          {site.navigation.map(({ href, label }) => <a key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(href) ? 'location' : undefined}>{label}</a>)}
        </nav>
        <span className="header-tag"><i/> INDEPENDENT SOFTWARE</span>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Brand /><p>Offline desktop apps for work and creative projects.</p></div>
          <nav aria-label="Footer apps"><h2>Explore apps</h2>{products.map((app) => <a key={app.slug} href={'/apps/' + app.slug + '/'}>{app.name}</a>)}</nav>
          <nav aria-label="Footer resources"><h2>Resources</h2><a href="/articles/">Articles &amp; guides</a><a href="/bundle/">Five-app bundle</a><a href="/privacy/">Privacy</a></nav>
        </div>
        <div className="footer-note"><span>{site.name}</span><span>BUILT FOR LOCAL WORK</span></div>
      </div>
    </footer>
  </>
}

function Brand() {
  return <a className="brand" href="/"><img width="33" height="33" alt="" src="/mark.svg"/>{site.name}</a>
}

export function PageTop({ eyebrow, heading, lead, children }: { eyebrow: string; heading: string; lead: string; children?: ReactNode }) {
  return <section className="shell page-top"><p className="eyebrow">{eyebrow}</p><h1>{heading}</h1><p className="lead">{lead}</p>{children}</section>
}

export function Crumb({ parent, href, name }: Breadcrumb) {
  return <nav className="shell crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href={href}>{parent}</a><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>
}
