import { products, type Product } from '../content/catalog'
import { site } from '../config/site'
import { BrandMark, Mark, Wallpaper } from './Mark'
import { Scene } from './Scene'

/** 1200 × 630 pictures for link previews. Rendered to public/og by scripts/social-cards.mjs. */
export function SocialCard({ app }: { app?: Product }) {
  const shown = app ?? products[0]
  return <div className={'card hue-' + shown.mark}>
    <Wallpaper name={shown.mark}/>
    <div className="card-copy">
      <span className="card-id">{app ? <><Mark name={app.mark}/>{app.name}</> : <><BrandMark/>{site.name}</>}</span>
      <strong>{app ? app.heading : 'Desktop apps for files you’d rather not upload.'}</strong>
      <span className="card-foot">{!app ? 'For Mac and Windows' : app.maturity === 'development' ? 'In development at ' + site.name : site.name}</span>
    </div>
    <Scene app={shown} crop/>
  </div>
}
