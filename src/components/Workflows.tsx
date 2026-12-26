import { articles } from '../content/articles'
import { products } from '../content/catalog'
import { workflows } from '../content/workflows'
import { Icon } from './Icon'
import { Mark } from './Mark'

export function Workflows() {
  return <section id="workflows" className="shell section" aria-labelledby="workflows-title">
    <div className="section-top"><h2 id="workflows-title">Two apps, one job</h2><p>You move the files between the apps yourself. The apps do not connect to each other.</p></div>
    <div className="pairs">{workflows.map(({ title, steps, guide }) => {
      const article = articles.find(item => item.slug === guide.slug)
      if (!article) throw new Error('Unknown workflow guide: ' + guide.slug)
      return <article key={title}>
        <h3>{title}</h3>
        <ol>{steps.map(({ slug, detail }) => {
          const app = products.find(product => product.slug === slug)
          if (!app) throw new Error('Unknown workflow app: ' + slug)
          return <li key={slug}><Mark name={app.mark}/><div><a href={'/apps/' + slug + '/'}>{app.name}</a><p>{detail}</p></div></li>
        })}</ol>
        <a className="text-link" href={'/articles/' + article.slug + '/'}>{guide.label} <Icon name="arrow"/></a>
      </article>
    })}</div>
  </section>
}
