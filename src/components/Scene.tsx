import type { ReactElement } from 'react'
import type { Product } from '../content/catalog'
import { scenes } from '../content/presentation'
import { Icon } from './Icon'
import { Wallpaper } from './Mark'
import { AssetsWindow } from './windows/AssetsWindow'
import { CodeWindow } from './windows/CodeWindow'
import { KnowledgeWindow } from './windows/KnowledgeWindow'
import { MediaWindow } from './windows/MediaWindow'
import { NotchPanel } from './windows/NotchPanel'
import { SearchWindow } from './windows/SearchWindow'
import { WorkspaceWindow } from './windows/WorkspaceWindow'

const windows: Record<Product['mark'], () => ReactElement> = {
  code: CodeWindow, notch: NotchPanel, assets: AssetsWindow, media: MediaWindow, search: SearchWindow, workspace: WorkspaceWindow, knowledge: KnowledgeWindow,
}

/** An app drawn on its own wallpaper. An illustration of listed features, never presented as a screenshot. */
export function Scene({ app, crop = false }: { app: Product; crop?: boolean }) {
  const Window = windows[app.mark]
  return <div className={'scene hue-' + app.mark + (crop ? ' scene-crop' : '')} role="img" aria-label={scenes[app.mark].alt}>
    {!crop && <Wallpaper name={app.mark}/>}
    <div className="scene-window" aria-hidden="true"><Window/></div>
  </div>
}

export function MenuBar({ app }: { app: Product }) {
  return <div className={'menubar hue-' + app.mark} aria-hidden="true"><b>{app.name}</b><span>File</span><span>Edit</span><span>View</span><span className="menubar-end"><Icon name="wifiOff"/>Wi-Fi off</span></div>
}
