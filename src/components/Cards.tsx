import { statusLabels, type Product } from '../content/catalog'
import type { Article } from '../content/articles'
import { Mark } from './Mark'

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return <div className="product-grid">{products.map((app) =>
    <article key={app.slug} className="product-card">
      <div className="card-top"><Mark name={app.mark} /><span className="badge">{statusLabels[app.maturity]}</span></div>
      <p className="eyebrow">{app.category}</p>
      <h3><a href={'/apps/' + app.slug + '/'}>{app.name} <span aria-hidden="true">↗</span></a></h3>
      <p>{app.short}</p>
    </article>
  )}</div>
}

export function ArticleGrid({ articles }: { articles: readonly Article[] }) {
  return <div className="article-grid">{articles.map((article) =>
    <article key={article.slug} className="article-card">
      <p className="eyebrow">{article.category}</p>
      <h3><a href={'/articles/' + article.slug + '/'}>{article.title} <span aria-hidden="true">↗</span></a></h3>
      <p>{article.description}</p>
    </article>
  )}</div>
}
