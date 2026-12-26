import { Icon } from '../Icon'
import { textPractice } from '../../content/practice'
import { Frame, Side } from './Frame'

const phrase = 'copper lighthouse'

function Snippet({ text }: { text: string }) {
  const at = text.indexOf(phrase)
  return at < 0 ? <>{text}</> : <>{text.slice(0, at)}<mark>{phrase}</mark>{text.slice(at + phrase.length)}</>
}

const results = [
  { name: textPractice.match.filename, text: textPractice.match.content.trim(), where: 'Documents / Samples', why: 'Text match', on: true },
  { name: textPractice.control.filename, text: textPractice.control.content.trim(), where: 'Documents / Samples', why: 'Name match' },
  { name: 'trip-ideas.md', text: 'Day two: walk out to the copper lighthouse before noon.', where: 'Notes / Travel', why: 'Text match' },
  { name: 'places.csv', text: '14, copper lighthouse, north pier', where: 'Projects / Map', why: 'Text match' },
]

export function SearchWindow() {
  return <Frame title="Personal search" className="win-search">
    <Side groups={[
      { label: 'Indexed folders', items: ['Documents', 'Notes', 'Projects'].map((name, i) => ({ name, icon: <Icon name="folder"/>, on: i === 0 })) },
      { label: 'Index', items: [{ name: 'Rescan folders', icon: <Icon name="clock"/> }] },
    ]}/>
    <div className="win-main">
      <span className="search-field"><Icon name="search"/>{phrase}<i className="caret"/></span>
      <div className="filters"><span className="on">Text files</span><span>Any date</span><span>Any size</span></div>
      <div className="hits">{results.map(hit => <span key={hit.name} className={hit.on ? 'hit on' : 'hit'}>
        <Icon name="file"/><span><b><Snippet text={hit.name}/></b><span className="snippet"><Snippet text={hit.text}/></span></span><span className="where">{hit.why}<em>{hit.where}</em></span>
      </span>)}</div>
    </div>
  </Frame>
}
