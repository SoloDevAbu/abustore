export type Product = {
  slug: string
  name: string
  seoTitle: string
  category: string
  short: string
  heading: string
  heroLead: string
  heroGuide?: { slug: string; label: string }
  intro: string
  platforms: readonly string[]
  maturity: 'preview' | 'development'
  inBundle: boolean
  features: ReadonlyArray<{ title: string; detail: string }>
  note: string
  mark: 'code' | 'notch' | 'assets' | 'media' | 'search' | 'workspace' | 'knowledge'
}

const desktop = ['Apple silicon Mac', 'Windows x64'] as const

export const products: readonly Product[] = [
  {
    slug: 'offline-developer-toolbox', name: 'Offline Developer Toolbox', category: 'Development', mark: 'code', inBundle: true,
    seoTitle: 'Offline Developer Toolbox for Mac and Windows',
    short: 'Format JSON, compare payloads, and transform text on your computer.',
    heading: 'Format and compare JSON offline.',
    heroGuide: { slug: 'compare-json-api-responses-offline', label: 'Read the JSON comparison guide' },
    heroLead: 'A desktop toolbox for JSON, text, encodings, and test data.',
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
    slug: 'dynamic-notch', name: 'Dynamic Notch', category: 'Productivity', mark: 'notch', inBundle: true,
    seoTitle: 'Dynamic Notch: Local Desktop Productivity Hub',
    short: 'Keep files, notes, timers, and shortcuts within reach.',
    heading: 'Keep files, notes, and timers within reach.',
    heroLead: 'A desktop overlay for quick access without switching between apps.',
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
    slug: 'digital-asset-manager', name: 'Digital Asset Manager', category: 'Creative library', mark: 'assets', inBundle: true,
    seoTitle: 'Digital Asset Manager: Offline Creative Library',
    short: 'Organize, search, and compare creative assets in a local library.',
    heading: 'Organize and find creative assets locally.',
    heroLead: 'A searchable desktop library for design references and production files.',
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
    slug: 'file-media-toolbox', name: 'File & Media Toolbox', category: 'File workflows', mark: 'media', inBundle: true,
    seoTitle: 'File & Media Toolbox: Offline File Converter',
    short: 'Convert, resize, and organize files without sending them to a website.',
    heading: 'Convert images, video, and PDFs offline.',
    heroGuide: { slug: 'batch-resize-images-offline', label: 'Read the batch resize guide' },
    heroLead: 'Batch-edit files and work with documents without uploading them.',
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
    slug: 'offline-personal-search', name: 'Offline Personal Search', category: 'Personal search', mark: 'search', inBundle: true,
    seoTitle: 'Offline Personal Search for Desktop Files',
    short: 'Find files by name, path, or supported text in folders you choose.',
    heading: 'Search your files without a cloud index.',
    heroGuide: { slug: 'search-inside-files-mac-windows', label: 'Read the file search guide' },
    heroLead: 'Find files by name, path, or supported text in folders you choose to index.',
    intro: 'The development build indexes folders you select. Search your filenames, folder paths, and supported plain-text files, and narrow results by file type, date, or size. Indexing runs on demand and stays on your computer.',
    platforms: ['Apple silicon Mac (target)', 'Windows x64 (target)'], maturity: 'development',
    features: [
      { title: 'Local file indexing', detail: 'Build a local index from chosen folders and rescan manually when needed.' },
      { title: 'Find a document by more than its filename', detail: 'Search filenames, folder paths, and supported text files such as TXT, Markdown, and CSV.' },
      { title: 'Narrow a broad search', detail: 'Filter by type, extension, modification date, or size to reduce the result set.' },
    ],
    note: 'The development build does not search inside PDFs or Office documents and does not run OCR. Apple silicon and Windows release checks are still pending.',
  },
  {
    slug: 'workspace-manager', name: 'Workspace Manager', category: 'Workspace setup', mark: 'workspace', inBundle: false,
    seoTitle: 'Workspace Manager for Mac and Windows',
    short: 'Organize desktop setups for work, study, or creative projects. One-shortcut restoration is planned.',
    heading: 'Organize the desktop setups you use every day.',
    heroLead: 'Keep separate setups for coding, study, and creative work. The app is in development; automatic capture and restore are planned.',
    intro: 'The current local workspace library lets you save, name, search, and organize records for different activities. A separate Running Apps view helps you inspect what is open on your desktop.',
    platforms: ['Apple silicon Mac (target)', 'Windows x64 (target)'], maturity: 'development',
    features: [
      { title: 'Create a workspace library', detail: 'Save named workspace records, add descriptions, and choose an icon or color so they are easy to identify.' },
      { title: 'Find a setup quickly', detail: 'Search by name or description, mark favorites, and sort by name, creation date, or recent changes.' },
      { title: 'Inspect running apps', detail: 'See a one-time snapshot of running apps in the native build. On Mac, some window details require an optional Accessibility grant.' },
    ],
    note: 'The current build does not capture or restore setups, launch apps from saved records, or save the Running Apps snapshot.',
  },
  {
    slug: 'visual-knowledge-manager', name: 'Visual Knowledge Manager', category: 'Visual research', mark: 'knowledge', inBundle: false,
    seoTitle: 'Visual Knowledge Manager: Local Research Canvas in Development',
    short: 'An upcoming local-first canvas for notes, bookmarks, and research on Mac and Windows.',
    heading: 'A local canvas for notes and research.',
    heroLead: 'In development: one place to put notes, bookmarks, and references side by side so you can see how they connect.',
    intro: 'Visual Knowledge Manager is intended for research that does not fit in a linear notebook: collecting references, arranging them spatially, and making relationships visible. The current development build is the desktop foundation, not a usable canvas yet.',
    platforms: ['Apple silicon Mac (target)', 'Windows x64 (target)'], maturity: 'development',
    features: [
      { title: 'Open a local workspace shell', detail: 'The development build starts in an empty workspace and does not require an account or network connection at runtime.' },
      { title: 'Adjust the shell theme', detail: 'Try the session appearance settings in the desktop shell. The theme setting is not yet saved across sessions.' },
      { title: 'Initialize local storage', detail: 'The native foundation starts a local SQLite database. Notes, bookmarks, and canvas content are not supported yet.' },
    ],
    note: 'The infinite canvas, rich notes, smart bookmarks, and graph are planned, not shipping features. The app is not available to buy.',
  },

]

export const bundleProducts = products.filter((app) => app.inBundle)

export const statusLabels = { preview: 'Pre-release', development: 'In development' } as const
