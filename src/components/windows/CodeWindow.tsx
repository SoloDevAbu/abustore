import { jsonPractice } from '../../content/practice'
import { Frame, Side } from './Frame'

type Line = { text: string; mark?: 'out' | 'in' }

// The same two practice files and verified result as the JSON comparison guide.
function lines(source: string, value: string, mark: Line['mark']): Line[] {
  return JSON.stringify(JSON.parse(source.replace(/9007199254740993/, '"9007199254740993"')), null, 2)
    .replace('"9007199254740993"', '9007199254740993')
    .split('\n').map(text => text.includes(value) ? { text, mark } : { text })
}

function Pane({ name, rows }: { name: string; rows: Line[] }) {
  return <div className="code-pane"><span className="code-name">{name}</span>
    <div className="code-lines">{rows.map(({ text, mark }, i) => <span key={i} className={mark ? 'code-line ' + mark : 'code-line'}><i>{i + 1}</i><Tokens text={text}/></span>)}</div>
  </div>
}

function Tokens({ text }: { text: string }) {
  const match = text.match(/^(\s*)("[^"]+")(: )(.*?)(,?)$/)
  if (!match) return <code>{text}</code>
  const [, indent, key, colon, value, comma] = match
  const kind = value.startsWith('"') ? 'str' : /^\d/.test(value) ? 'num' : undefined
  return <code>{indent}<b className="key">{key}</b>{colon}{kind ? <b className={kind}>{value}</b> : value}{comma}</code>
}

export function CodeWindow() {
  return <Frame title="Compare JSON" className="win-code" actions={<span className="win-btn">Export diff</span>}>
    <Side groups={[
      { label: 'JSON', items: [{ name: 'Format' }, { name: 'Compare', on: true }] },
      { label: 'Text', items: [{ name: 'Base64' }, { name: 'URL encode' }, { name: 'Markdown' }] },
      { label: 'Generate', items: [{ name: 'UUID' }, { name: 'Mock data' }] },
      { label: 'Inspect', items: [{ name: 'JWT claims' }] },
    ]}/>
    <div className="win-main">
      <div className="code-result">
        <span className="tally"><b>0</b> added</span><span className="tally"><b>0</b> removed</span><span className="tally changed"><b>1</b> modified</span>
        <span className="code-path"><code>/account/status</code><s>pending</s><em>active</em></span>
      </div>
      <div className="code-panes">
        <Pane name="original.json" rows={lines(jsonPractice.original.content, 'pending', 'out')}/>
        <Pane name="revised.json" rows={lines(jsonPractice.revised.content, 'active', 'in')}/>
      </div>
    </div>
  </Frame>
}
