import { Arrow } from './Arrow'
import { statusLabels, type Product } from '../content/catalog'
import type { Article } from '../content/articles'
import { Mark } from './Mark'

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return <div className="product-grid">{products.map((app) =>
    <article key={app.slug} className={'product-card product-card-' + app.mark}>
      <a className="product-link" href={'/apps/' + app.slug + '/'}>
        <div className="card-top"><Mark name={app.mark}/><span className="badge">{statusLabels[app.maturity]}</span></div>
        <div>
          <p className="eyebrow">{app.category}</p>
          <h3>{app.name} <Arrow/></h3>
          <p>{app.short}</p>
        </div>
      </a>
    </article>
  )}</div>
}

export function ArticleGrid({ articles }: { articles: readonly Article[] }) {
  return <div className="article-grid">{articles.map((article) =>
    <article key={article.slug} className="article-card">
      <a href={'/articles/' + article.slug + '/'}>
        <p className="eyebrow">{article.category}</p>
        <h3>{article.title} <Arrow/></h3>
        <p>{article.description}</p>
      </a>
    </article>
  )}</div>
}
