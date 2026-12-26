import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { Frame, Side } from './Frame'

/** Small original compositions that stand in for a design library. */
export const posters: ReadonlyArray<{ name: string; stars: number; art: ReactNode }> = [
  { name: 'poster-sun.png', stars: 5, art: <><rect width="80" height="60" fill="#f7d9c4"/><circle cx="40" cy="34" r="17" fill="#e4452c"/><path d="M0 46h80v14H0z" fill="#25324f"/></> },
  { name: 'stairs-02.png', stars: 4, art: <><rect width="80" height="60" fill="#1b4d5a"/><path d="M0 60V46h16V34h16V22h16V10h32v50z" fill="#f2c14e"/></> },
  { name: 'type-study.svg', stars: 4, art: <><rect width="80" height="60" fill="#ece7df"/><path d="M14 48 28 12h8l14 36h-9l-3-8H26l-3 8zm14-15h8l-4-11z" fill="#14161b"/><circle cx="60" cy="42" r="7" fill="#2b62e3"/></> },
  { name: 'pattern-leaf.png', stars: 3, art: <><rect width="80" height="60" fill="#d8e6cf"/><g fill="#2f6b46"><path d="M8 30C8 14 20 6 32 6c0 16-8 24-24 24zM44 30C44 14 56 6 68 6c0 16-8 24-24 24zM26 56c0-16 12-24 24-24 0 16-8 24-24 24z"/></g></> },
  { name: 'cover-orbit.png', stars: 5, art: <><rect width="80" height="60" fill="#15182b"/><g fill="none" stroke="#8fb3ff" strokeWidth="1.5"><ellipse cx="40" cy="30" rx="30" ry="11"/><ellipse cx="40" cy="30" rx="30" ry="11" transform="rotate(60 40 30)"/></g><circle cx="40" cy="30" r="8" fill="#ffb84d"/></> },
  { name: 'logo-draft-a.svg', stars: 2, art: <><rect width="80" height="60" fill="#fff"/><path d="M26 16h14a14 14 0 0 1 0 28H26z" fill="#c2276b"/><path d="M46 16h8v28h-8z" fill="#14161b"/></> },
  { name: 'tiles-warm.png', stars: 4, art: <><rect width="80" height="60" fill="#e9b44c"/><path d="M0 0h20v20H0zM40 0h20v20H40zM20 20h20v20H20zM60 20h20v20H60zM0 40h20v20H0zM40 40h20v20H40z" fill="#9c2f1f"/></> },
  { name: 'wave-print.png', stars: 4, art: <><rect width="80" height="60" fill="#cfe3f5"/><path d="M0 26c14-12 26 12 40 0s26 12 40 0v34H0z" fill="#3f7fbf"/><path d="M0 40c14-12 26 12 40 0s26 12 40 0v20H0z" fill="#174a80"/></> },
  { name: 'arch-room.jpg', stars: 3, art: <><rect width="80" height="60" fill="#e8d5c4"/><path d="M22 60V32a18 18 0 0 1 36 0v28z" fill="#b5583b"/><path d="M31 60V35a9 9 0 0 1 18 0v25z" fill="#5e2518"/></> },
]

function Stars({ count }: { count: number }) {
  return <span className="stars">{[1, 2, 3, 4, 5].map(i => <i key={i} className={i <= count ? 'on' : undefined}/>)}</span>
}

export function AssetsWindow() {
  const picked = posters[4]
  return <Frame title="Creative library" className="win-assets" actions={<span className="win-field"><Icon name="search"/>Search tags and files</span>}>
    <Side groups={[
      { label: 'Library', items: [{ name: 'All assets', icon: <Icon name="image"/>, on: true }, { name: 'Favorites', icon: <Icon name="star"/> }, { name: 'Videos', icon: <Icon name="film"/> }] },
      { label: 'Smart folders', items: [{ name: 'Posters, 4 stars up', icon: <Icon name="folder"/> }, { name: 'Logo drafts', icon: <Icon name="folder"/> }] },
      { label: 'Tags', items: [{ name: 'print', icon: <i className="dot dot-a"/> }, { name: 'brand', icon: <i className="dot dot-b"/> }, { name: 'reference', icon: <i className="dot dot-c"/> }] },
    ]}/>
    <div className="win-main asset-grid">{posters.map(item => <span key={item.name} className={item === picked ? 'asset on' : 'asset'}>
      <svg viewBox="0 0 80 60" aria-hidden="true">{item.art}</svg><b>{item.name}</b><Stars count={item.stars}/>
    </span>)}</div>
    <div className="win-inspect">
      <svg viewBox="0 0 80 60" aria-hidden="true">{picked.art}</svg>
      <b>{picked.name}</b><Stars count={picked.stars}/>
      <dl><dt>Type</dt><dd>PNG image</dd><dt>Size</dt><dd>2400 × 1800</dd><dt>Tags</dt><dd><span className="tag">print</span><span className="tag">brand</span></dd></dl>
      <span className="win-btn wide">Compare two</span>
    </div>
  </Frame>
}
