import { Icon } from '../Icon'
import { Frame, Side } from './Frame'

const records = [
  { name: 'Development', detail: 'Editor, terminal, API docs', tone: 'a', star: true },
  { name: 'Study', detail: 'Reader, notes, timer', tone: 'b', star: true },
  { name: 'Video edit', detail: 'Editor, footage folder, music', tone: 'c', star: false },
  { name: 'Client calls', detail: 'Calendar, notes, deck', tone: 'd', star: false },
]

export function WorkspaceWindow() {
  return <Frame title="Workspace library" className="win-workspace" actions={<span className="win-btn">New workspace</span>}>
    <Side groups={[
      { label: 'Library', items: [{ name: 'All workspaces', icon: <Icon name="laptop"/>, on: true }, { name: 'Favorites', icon: <Icon name="star"/> }] },
      { label: 'Desktop', items: [{ name: 'Running apps', icon: <Icon name="bolt"/> }] },
    ]}/>
    <div className="win-main">
      <div className="space-top"><span className="win-field"><Icon name="search"/>Name or description</span><span className="sort">Recently changed</span></div>
      <div className="spaces">{records.map(item => <span key={item.name} className={'space space-' + item.tone}>
        <i><Icon name="laptop"/></i><span><b>{item.name}</b>{item.detail}</span><em className={item.star ? 'on' : undefined}><Icon name="star"/></em>
      </span>)}</div>
      <p className="planned">Capture and one-shortcut restore are planned.</p>
    </div>
  </Frame>
}
