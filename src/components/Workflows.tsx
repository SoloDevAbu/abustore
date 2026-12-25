import { Arrow } from './Arrow'
import { products } from '../content/catalog'
import { workflows } from '../content/workflows'
import { articles } from '../content/articles'

export function Workflows() {
  return <section id="workflows" className="shell section compact ruled" aria-labelledby="workflows-title">
    <div className="section-top"><div><p className="eyebrow">WORKFLOWS</p><h2 id="workflows-title">Choose tools that work well together.</h2></div></div>
    <p className="section-intro">Explore these pre-release app combinations for different jobs. Each step is manual; no shared integration or pair pricing is announced.</p>
    <div className="article-grid">{workflows.map(({ title, steps, guide }) => {
      const article = articles.find(item => item.slug === guide.slug)
      if (!article) throw new Error('Unknown workflow guide: ' + guide.slug)
      return <article className="feature" key={title}>
        <h3>{title}</h3>
        <ol className="workflow-steps">{steps.map(({ slug, detail }) => {
          const app = products.find(product => product.slug === slug)
          if (!app) throw new Error('Unknown workflow app: ' + slug)
          return <li key={slug}><a className="plain-link" href={'/apps/' + slug + '/'}>{app.name} <Arrow/></a><p>{detail}</p></li>
        })}</ol>
        <p className="workflow-guide"><strong>Try the first step:</strong> <a href={'/articles/' + article.slug + '/'}>{guide.label} <Arrow/></a></p>
      </article>
    })}</div>
    <div className="actions"><a className="plain-link" href="/bundle/">Explore the planned five-app bundle <Arrow/></a></div>
  </section>
}
