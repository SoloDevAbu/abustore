import { Arrow } from './Arrow'
import type { Product } from '../content/catalog'
import { scenes } from '../content/presentation'
import { Mark } from './Mark'

export function CollectionArtwork({ products, platformCaption = 'MAC + WINDOWS' }: { products: readonly Product[]; platformCaption?: string }) {
  return <figure className="collection-art" aria-label="An illustration of the desktop app collection">
    <div className="art-meta"><span><i/> THE DESKTOP COLLECTION</span><span>{String(products.length).padStart(2, '0')} APPS</span></div>
    <div className="collection-grid" aria-hidden="true">
      <div className="collection-emblem"><svg viewBox="0 0 180 160" fill="none" aria-hidden="true"><path d="M12 146 78 16h28l62 130h-31l-14-31H59l-15 31H12Z" fill="currentColor"/><path d="m72 88 19-41 19 41H72Z" fill="var(--panel)"/><path d="M20 151h140M90 6v147" stroke="var(--panel)" strokeWidth="1.2" strokeDasharray="3 5"/></svg><span>ABU / STORE</span></div>
      {products.slice(0, 5).map((app, i) => <div className={'art-tile art-tile-' + app.mark} key={app.slug}><span>{String(i + 1).padStart(2, '0')}</span><Mark name={app.mark}/><strong>{app.category}</strong></div>)}
    </div>
    <figcaption className="art-meta"><span>{products.length > 5 ? 'FIVE APPS SHOWN' : 'BUILT FOR LOCAL WORK'}</span><span>{platformCaption}</span></figcaption>
  </figure>
}

export function ProductArtwork({ app }: { app: Product }) {
  const scene = scenes[app.mark]
  return <figure className={'workflow workflow-' + app.mark} aria-label={app.name + ' workflow illustration, not a screenshot'}>
    <div className="art-meta"><span><i/> {app.category.toUpperCase()}</span><span>WORKFLOW ILLUSTRATION</span></div>
    <div className="workflow-window" aria-hidden="true">
      <div className="window-bar"><span><b/><b/><b/></span><span>{scene.title}</span><span>LOCAL</span></div>
      <div className="window-content">
        <div className="window-caption"><Mark name={app.mark}/><span>{scene.command}</span></div>
        <div className="window-items">
          {scene.entries.map((entry, i) => <div key={entry}><span>{String(i + 1).padStart(2, '0')}</span><strong>{entry}</strong><Arrow/></div>)}
        </div>
      </div>
    </div>
    <figcaption>{scene.detail}</figcaption>
  </figure>
}
