import { Icon } from '../Icon'

export function NotchPanel() {
  return <div className="notch">
    <div className="notch-tabs"><span className="on"><Icon name="file"/>Shelf</span><span><Icon name="note"/>Notes</span><span><Icon name="clipboard"/>Clipboard</span><span><Icon name="bolt"/>Launcher</span></div>
    <div className="notch-body">
      <div className="notch-shelf">
        <span className="chip"><i className="thumb thumb-a"/><b>banner.png</b></span>
        <span className="chip"><i className="thumb thumb-doc"><Icon name="page"/></i><b>brief.pdf</b><em className="pinned"><Icon name="pin"/></em></span>
        <span className="chip"><i className="thumb thumb-b"/><b>cover.jpg</b></span>
        <span className="chip drop"><Icon name="plus"/><b>Drop a file</b></span>
      </div>
      <div className="notch-timer">
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><circle className="ring" cx="32" cy="32" r="28" pathLength="100"/></svg>
        <span><b>18:42</b>Pomodoro</span>
      </div>
      <div className="notch-note"><span>Quick note</span><p><b># Launch list</b></p><p>- Export cover at 1600 px</p><p>- Send brief for review</p></div>
    </div>
  </div>
}
