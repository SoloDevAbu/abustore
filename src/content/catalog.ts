export type Product = {
  slug: string
  name: string
  seoTitle: string
  category: string
  short: string
  heading: string
  intro: string
  platforms: readonly string[]
  maturity: 'preview' | 'development'
  features: ReadonlyArray<{ title: string; detail: string }>
  note: string
  mark: 'code' | 'notch' | 'assets' | 'media' | 'search'
}

const desktop = ['Apple silicon Mac', 'Windows x64'] as const

export const products: readonly Product[] = [
  {
    slug: 'offline-developer-toolbox', name: 'Offline Developer Toolbox', category: 'Development', mark: 'code',
    seoTitle: 'Offline Developer Toolbox for Mac and Windows',
    short: 'Format JSON, compare payloads, and transform text on your computer.',
    heading: 'Developer utilities that work offline',
    intro: 'When a payload needs debugging, open a dedicated desktop workspace instead of pasting it into a browser tool. Format and compare JSON, encode strings, generate sample data, or work in the plain-text and Markdown workspace.',
    platforms: desktop, maturity: 'preview',
    features: [
      { title: 'Format and compare JSON', detail: 'Find syntax errors, preserve numeric tokens, and inspect additions or changes by JSON path.' },
      { title: 'Convert text and bytes', detail: 'Encode and decode Base64, including file bytes, and inspect or encode URL components.' },
      { title: 'Generate development fixtures', detail: 'Create UUIDs and mock data for tests, demos, and examples without switching between tools.' },
    ],
    note: 'The JWT decoder shows claims for inspection. It does not verify signatures.',
  },
  {
    slug: 'dynamic-notch', name: 'Dynamic Notch', category: 'Productivity', mark: 'notch',
    seoTitle: 'Dynamic Notch: Local Desktop Productivity Hub',
    short: 'Keep files, notes, timers, and shortcuts within reach.',
    heading: 'A desktop shelf for the things you reach for',
    intro: 'Set a file aside, capture a thought, or start a timer without hunting through open windows. Dynamic Notch groups everyday actions into a local desktop overlay.',
    platforms: desktop, maturity: 'preview',
    features: [
      { title: 'Set files aside', detail: 'Drop items on the file shelf, pin what you need, then drag it into another app when you are ready.' },
      { title: 'Capture and retrieve', detail: 'Take quick Markdown notes or enable local clipboard history when it suits your workflow.' },
      { title: 'Launch and focus', detail: 'Open frequent items from Quick Launcher and use Pomodoro, countdown, or stopwatch modes.' },
    ],
    note: 'Clipboard history starts off and is stored locally in plain text when enabled. Video and audio Quick File Tools require the optional media kit.',
  },
  {
    slug: 'digital-asset-manager', name: 'Digital Asset Manager', category: 'Creative library', mark: 'assets',
    seoTitle: 'Digital Asset Manager: Offline Creative Library',
    short: 'Organize, search, and compare creative assets in a local library.',
    heading: 'A searchable home for your creative assets',
    intro: 'Build a local library for design references and production files. Browse it visually, narrow it with filters, and compare two versions before deciding which asset to use.',
    platforms: ['Apple silicon Mac', 'Windows x64', 'Linux x64 (development builds)'], maturity: 'preview',
    features: [
      { title: 'Organize a managed library', detail: 'Import files and folders, then use tags, ratings, favorites, and views that fit the project.' },
      { title: 'Save a repeatable search', detail: 'Combine filters for formats, metadata, and tags and save them as a smart folder.' },
      { title: 'Inspect before opening', detail: 'Preview images, documents, and media; compare two images in a linked or slider view.' },
    ],
    note: 'Imports make managed copies. Media preview support varies by file and platform.',
  },
  {
    slug: 'file-media-toolbox', name: 'File & Media Toolbox', category: 'File workflows', mark: 'media',
    seoTitle: 'File & Media Toolbox: Offline File Converter',
    short: 'Convert, resize, and organize files without sending them to a website.',
    heading: 'Convert and edit files on your desktop',
    intro: 'Work through a batch of photos, prepare a clip, or organize a PDF in one local workspace. Pick the operation and destination rather than uploading a source file to a converter.',
    platforms: desktop, maturity: 'preview',
    features: [
      { title: 'Edit images in batches', detail: 'Resize, crop, convert, and compress images with preview and adjustable export options.' },
      { title: 'Prepare video and audio', detail: 'Use local video, audio, and GIF tools for short edits or format changes.' },
      { title: 'Work with PDFs and documents', detail: 'Organize PDF pages, extract text, and use supported document conversion and export tools.' },
    ],
    note: 'Some legacy Office formats and layout-preserving conversions require a separate LibreOffice installation.',
  },
  {
    slug: 'offline-personal-search', name: 'Offline Personal Search', category: 'Personal search', mark: 'search',
    seoTitle: 'Offline Personal Search for Desktop Files',
    short: 'A forthcoming local search workspace for files on your computer.',
    heading: 'Find your own files without a cloud index',
    intro: 'Offline Personal Search is in development. It is designed around a simple idea: search the files you choose to index without sending their contents to an online service.',
    platforms: ['Apple silicon Mac (target)', 'Windows x64 (target)'], maturity: 'development',
    features: [
      { title: 'Local file indexing', detail: 'Planned: build a searchable index from folders you explicitly choose.' },
      { title: 'Find a document by more than its filename', detail: 'Planned: search supported document content alongside paths and metadata.' },
      { title: 'Narrow a broad search', detail: 'Planned: use filters such as file type and modification date to reduce the result set.' },
    ],
    note: 'These are planned capabilities, not released features. The current foundation does not scan or search files.',
  },
]

export const statusLabels = { preview: 'Pre-release', development: 'In development' } as const
