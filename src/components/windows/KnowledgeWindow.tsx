import { Frame } from './Frame'

export function KnowledgeWindow() {
  return <Frame title="Untitled workspace" className="win-knowledge" actions={<span className="planned-tag">Planned</span>}>
    <div className="win-main canvas">
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M196 104C270 104 270 68 338 68M196 122c70 0 60 132 128 132M470 88c60 0 20 130 44 146"/></svg>
      <span className="ghost g1"><b>Note</b><i/><i/><i/></span>
      <span className="ghost g2"><b>Bookmark</b><i/><i/></span>
      <span className="ghost g3"><b>Reference</b><i/><i/></span>
      <span className="ghost g4"><b>Note</b><i/><i/></span>
    </div>
  </Frame>
}
