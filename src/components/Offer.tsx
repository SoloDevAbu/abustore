import { offerFor, platformLabels, type Offer } from '../config/commerce'
import { statusLabels, type Product } from '../content/catalog'
import { Icon } from './Icon'

export function Status({ app, link = false }: { app: Product; link?: boolean }) {
  const { state, price } = offerFor(app.slug)
  const className = 'status status-' + (state === 'soon' ? app.maturity : 'live')
  const label = state === 'sale' ? price : state === 'free' ? 'Free' : statusLabels[app.maturity]
  return link ? <a className={className} href="#availability">{label} · Availability</a> : <span className={className}>{label}</span>
}

export function Downloads({ offer, trial }: { offer: Offer; trial: boolean }) {
  return <>{offer.downloads.map(({ platform, url, version, size }) => <a key={platform} className={trial ? 'button button-quiet' : 'button'} href={url}>
    <Icon name="download"/><span>{trial ? 'Try on ' : 'Download for '}{platformLabels[platform]}<small>{[version, size].filter(Boolean).join(' · ')}</small></span>
  </a>)}</>
}

/** Buy and download buttons for an app or the bundle. Renders nothing it cannot honour. */
export function OfferActions({ sku, name }: { sku: string; name: string }) {
  const offer = offerFor(sku)
  if (offer.state === 'soon') return null
  return <>
    {offer.state === 'sale' && <a className="button" href={offer.checkoutUrl}>Buy {name} for {offer.price}</a>}
    <Downloads offer={offer} trial={offer.state === 'sale'}/>
  </>
}
