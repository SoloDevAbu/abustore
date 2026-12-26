import { products } from '../content/catalog'
import { Icon } from './Icon'
import { Mark } from './Mark'
import { Status } from './Offer'
import { MenuBar, Scene } from './Scene'

/**
 * The hero: a small desktop. Choosing an app in the dock swaps the window and the wallpaper.
 * Radio buttons and CSS do the switching, so it works with JavaScript off and with arrow keys.
 */
export function Desk() {
  return <div className="desk">
    <div className="desk-screen">
      {products.map(app => <div key={app.slug} className={'desk-app desk-' + app.mark}><Scene app={app}/><MenuBar app={app}/></div>)}
      <fieldset className="dock"><legend className="sr-only">Choose an app to preview</legend>
        {products.map((app, i) => <label key={app.slug} className="dock-item">
          <input className="sr-only" type="radio" name="desk" id={'desk-' + app.mark} defaultChecked={i === 0}/>
          <Mark name={app.mark}/><span className="dock-name">{app.name}</span>
        </label>)}
      </fieldset>
    </div>
    <div className="desk-captions">
      {products.map(app => <p key={app.slug} className={'desk-caption caption-' + app.mark}><strong>{app.name}</strong> <Status app={app}/><span>{app.short}</span><a className="text-link" href={'/apps/' + app.slug + '/'}>About {app.name} <Icon name="arrow"/></a></p>)}
    </div>
  </div>
}
