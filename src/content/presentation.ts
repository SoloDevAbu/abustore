import type { Product } from './catalog'

type Scene = {
  title: string
  command: string
  entries: readonly [string, string, string]
  detail: string
}

export const scenes: Record<Product['mark'], Scene> = {
  code: { title: 'JSON workspace', command: 'Format → compare → export', entries: ['response.json', 'Indent · 2 spaces', 'Compare changes'], detail: 'A cleaner payload, still on your desktop.' },
  notch: { title: 'Quick access', command: 'Keep your next action close', entries: ['File shelf', 'Quick notes', 'Focus timer'], detail: 'The tools you reach for, without switching apps.' },
  assets: { title: 'Creative library', command: 'Tag → filter → compare', entries: ['References', 'Design exports', 'Smart folders'], detail: 'Find the version worth keeping.' },
  media: { title: 'Batch conversion', command: 'Pick files → choose an output', entries: ['Image → WebP', 'Video → trim', 'PDF → split'], detail: 'Process a batch without uploading it.' },
  search: { title: 'Personal search', command: 'Search chosen folders', entries: ['Filename', 'Folder path', 'Supported text'], detail: 'Search the files you choose to index.' },
}
