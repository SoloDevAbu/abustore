import type { ReactNode } from 'react'

/** Window chrome shared by the product illustrations. Sizes are in em, so the stage scales the whole window. */
export function Frame({ title, className, actions, children }: { title: string; className: string; actions?: ReactNode; children: ReactNode }) {
  return <div className={'win ' + className}>
    <div className="win-bar"><span className="lights"><i/><i/><i/></span><span className="win-title">{title}</span><span className="win-actions">{actions}</span></div>
    <div className="win-body">{children}</div>
  </div>
}

export function Side({ groups }: { groups: ReadonlyArray<{ label: string; items: ReadonlyArray<{ name: string; icon?: ReactNode; on?: boolean }> }> }) {
  return <div className="win-side">{groups.map(({ label, items }) => <div key={label}>
    <span className="side-label">{label}</span>
    {items.map(({ name, icon, on }) => <span key={name} className={on ? 'side-item on' : 'side-item'}>{icon}{name}</span>)}
  </div>)}</div>
}
