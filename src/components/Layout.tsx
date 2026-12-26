import type { ReactNode } from 'react'
import { site } from '../config/site'
import type { Breadcrumb } from '../config/breadcrumbs'
import { products } from '../content/catalog'
import { BrandMark } from './Mark'

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const current = (href: string) => path === href ? 'page' as const : path.startsWith(href) ? 'location' as const : undefined
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="shell header-row">
        <Brand />
        <nav aria-label="Main navigation">
          {site.navigation.map(({ href, label }) => <a key={href} href={href} aria-current={current(href)}>{label}</a>)}
        </nav>
        <a className="button button-small" href="/download/" aria-current={current('/download/')}>Downloads</a>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div><Brand /><p>{site.tagline}</p></div>
        <nav aria-label="Footer apps"><h2>Apps</h2>{products.map((app) => <a key={app.slug} href={'/apps/' + app.slug + '/'}>{app.name}</a>)}</nav>
        <nav aria-label="Footer store"><h2>Store</h2><a href="/apps/">All apps</a><a href="/bundle/">Five-app bundle</a><a href="/pricing/">Pricing</a><a href="/download/">Downloads</a></nav>
        <nav aria-label="Footer help"><h2>Help</h2><a href="/support/">Support</a><a href="/articles/">Guides</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms and refunds</a></nav>
      </div>
    </footer>
  </>
}

function Brand() {
  return <a className="brand" href="/"><BrandMark/>{site.name}</a>
}

export function PageTop({ heading, lead, children }: { heading: string; lead: string; children?: ReactNode }) {
  return <section className="shell page-top"><h1>{heading}</h1><p className="lead">{lead}</p>{children}</section>
}

export function Crumb({ parent, href, name }: Breadcrumb) {
  return <nav className="shell crumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href={href}>{parent}</a><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>
}
