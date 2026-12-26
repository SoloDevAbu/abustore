import type { Question } from '../content/faq'
import { Icon } from './Icon'

export function Faq({ questions, id = 'faq', title = 'Questions people ask first' }: { questions: readonly Question[]; id?: string; title?: string }) {
  return <section id={id} className="shell section faq" aria-labelledby={id + '-title'}>
    <h2 id={id + '-title'}>{title}</h2>
    <div className="faq-list">{questions.map(({ q, a }, i) => <details key={q} open={i === 0}><summary><h3>{q}</h3><Icon name="plus"/></summary><p>{a}</p></details>)}</div>
  </section>
}
