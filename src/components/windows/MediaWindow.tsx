import { Icon, type IconName } from '../Icon'
import { posters } from './AssetsWindow'
import { Frame } from './Frame'

const files = [
  { name: 'trail-001.jpg', from: '4000 × 3000', to: '1600 × 1200', done: true },
  { name: 'trail-002.jpg', from: '4000 × 3000', to: '1600 × 1200', done: true },
  { name: 'ridge-tall.jpg', from: '3000 × 4000', to: '1200 × 1600', done: true },
  { name: 'camp-014.jpg', from: '4000 × 3000', to: '1600 × 1200', done: false },
  { name: 'river-020.jpg', from: '4000 × 3000', to: '1600 × 1200', done: false },
] as const

const tools: ReadonlyArray<{ name: string; icon: IconName; on?: boolean }> = [
  { name: 'Images', icon: 'image', on: true }, { name: 'Video', icon: 'film' }, { name: 'Audio', icon: 'wave' }, { name: 'PDF', icon: 'page' },
]

export function MediaWindow() {
  return <Frame title="Batch resize" className="win-media" actions={<span className="win-btn">Add files</span>}>
    <div className="win-main">
      <div className="media-tools">{tools.map(({ name, icon, on }) => <span key={name} className={on ? 'on' : undefined}><Icon name={icon}/>{name}</span>)}</div>
      <div className="media-list">{files.map((file, i) => <span key={file.name} className={file.done ? 'media-row done' : 'media-row'}>
        <svg viewBox="0 0 80 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{posters[[0, 7, 3, 8, 4][i]].art}</svg>
        <b>{file.name}</b><span className="dims"><span>{file.from}</span><Icon name="arrow"/><em>{file.to}</em></span><span className="state">{file.done ? <Icon name="check"/> : <i/>}</span>
      </span>)}</div>
    </div>
    <div className="win-inspect media-options">
      <span className="opt"><span>Longest side</span><b className="input">1600 px</b></span>
      <span className="opt"><span>Format</span><b className="input">WebP</b></span>
      <span className="opt"><span>Quality</span><i className="slider"/></span>
      <span className="opt row"><span>Preview</span><i className="switch"/></span>
      <span className="win-btn solid wide">Export 5 images</span>
      <small>Files stay on this computer.</small>
    </div>
  </Frame>
}
