import type { ReactNode } from 'react'
import { site } from '../config/site'
import { products } from '../content/catalog'

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="shell header-row">
        <Brand />
        <nav aria-label="Main navigation">
          {site.navigation.map(({ href, label }) => <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>)}
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Brand /><p>Desktop tools for the work you want to keep on your computer.</p></div>
          <nav aria-label="Footer apps"><h2>Apps</h2>{products.map((app) => <a key={app.slug} href={'/apps/' + app.slug + '/'}>{app.name}</a>)}</nav>
          <nav aria-label="Footer resources"><h2>Resources</h2><a href="/articles/">Articles &amp; guides</a><a href="/bundle/">All-app bundle</a><a href="/privacy/">Privacy</a></nav>
        </div>
        <div className="footer-note">{site.name}<span>Independent desktop software</span></div>
      </div>
    </footer>
  </>
}

function Brand() {
  return <a className="brand" href="/"><img width="32" height="32" alt="" src="/mark.svg"/>{site.name}</a>
}

export function PageTop({ eyebrow, heading, lead }: { eyebrow: string; heading: string; lead: string }) {
  return <section className="shell page-top"><p className="eyebrow">{eyebrow}</p><h1>{heading}</h1><p className="lead">{lead}</p></section>
}

export function Crumb({ parent, href, name }: { parent: string; href: string; name: string }) {
  return <nav className="shell crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href={href}>{parent}</a><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>
}
