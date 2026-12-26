import type { Article } from '../content/articles'
import { products as all, type Product } from '../content/catalog'
import { scenes } from '../content/presentation'
import { Icon } from './Icon'
import { Mark, Wallpaper } from './Mark'
import { Status } from './Offer'
import { Scene } from './Scene'

/** Home page showcase. Each tile leads with a job and shows the part of the app that does it. */
export function Showcase() {
  return <ul className="showcase">{all.map(app => <li key={app.slug} className={'tile tile-' + app.mark + ' hue-' + app.mark}>
    <a className="tile-link" href={'/apps/' + app.slug + '/'}>
      <Wallpaper name={app.mark}/>
      <div className="tile-copy">
        <h3>{scenes[app.mark].job}</h3>
        <p><Mark name={app.mark}/><span><strong>{app.name}</strong><Status app={app}/></span></p>
      </div>
      <Scene app={app} crop/>
    </a>
  </li>)}</ul>
}

/** A scannable list of apps, used wherever people compare rather than browse. */
export function AppList({ products }: { products: readonly Product[] }) {
  return <ul className="app-list">{products.map(app => <li key={app.slug}>
    <a className={'product-link hue-' + app.mark} href={'/apps/' + app.slug + '/'}>
      <Mark name={app.mark}/>
      <div><h3>{app.name}</h3><p>{app.short}</p></div>
      <p className="card-platforms">{app.platforms.join(' · ')}</p>
      <Status app={app}/>
      <Icon name="arrow"/>
    </a>
  </li>)}</ul>
}

export function ArticleGrid({ articles }: { articles: readonly Article[] }) {
  return <div className="article-grid">{articles.map((article) =>
    <article key={article.slug} className="article-card">
      <a href={'/articles/' + article.slug + '/'}>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <span className="text-link">{article.category} <Icon name="arrow"/></span>
      </a>
    </article>
  )}</div>
}
