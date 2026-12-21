export type Article = {
  slug: string
  title: string
  description: string
  category: string
  sections: ReadonlyArray<{ title: string; paragraphs: readonly string[]; examples?: ReadonlyArray<{ label: string; code: string }> }>
  references?: ReadonlyArray<{ label: string; href: string }>
  moreReading?: readonly string[]
  related: readonly string[]
}

export const articles: readonly Article[] = [
  {
    slug: 'compare-json-api-responses-offline',
    title: 'How to compare two JSON API responses offline',
    description: 'Find the field that changed, ignore reordered object keys, and keep large numeric IDs intact with this tested JSON diff example.',
    category: 'Developer walkthrough',
    sections: [
      { title: '1. Start with both raw responses', paragraphs: [
        'When a response changes after a deploy, compare its JSON structure instead of its lines. Two responses can have different whitespace or object key order and still contain the same values.',
        'In the pre-release Offline Developer Toolbox, open JSON Compare. Paste the following synthetic inputs into Original and Revised. Use the raw response text. If another program has already rounded a numeric ID, a diff cannot recover the original digits.',
      ], examples: [
        { label: 'Original response', code: '{\n  "id": 9007199254740993,\n  "account": { "status": "pending", "tier": "standard" }\n}' },
        { label: 'Revised response', code: '{\n  "account": { "tier": "standard", "status": "active" },\n  "id": 9007199254740993\n}' },
      ] },
      { title: '2. Read the changed field, not the changed lines', paragraphs: [
        'The comparison returned zero additions, zero removals, and one modification. The path /account/status means the status field inside account. The object keys moved, but they are not reported as a change.',
        'The export below is the verified result, formatted for readability. Both inputs were also run through the formatter, which kept 9007199254740993 exactly as written. This example was checked against the app’s JSON engine with synthetic data, not a live API.',
      ], examples: [
        { label: 'Exported diff', code: '{\n  "summary": { "added": 0, "removed": 0, "modified": 1 },\n  "changes": [\n    {\n      "path": "/account/status",\n      "change": "modified",\n      "before": "pending",\n      "after": "active"\n    }\n  ]\n}' },
      ] },
      { title: '3. Check whether array order is meaningful', paragraphs: [
        'Array order is different. When the steps array changes from ["a", "b"] to ["b", "a"], the tested comparison reports changes at /steps/0 and /steps/1. That is useful for an ordered checklist. If your API returns an unordered collection, first decide which field uniquely identifies an item, then compare the matching records rather than assuming they kept their positions.',
      ] },
      { title: 'When you can change the API contract', paragraphs: [
        'If an identifier is not used for arithmetic, consider sending it as a string in future API versions. For JSON numbers, software using common double-precision arithmetic only agrees exactly on integers within the interoperability range described in RFC 8259. Keep the original response before passing it through a parser you have not checked.',
        'Use synthetic or approved sample data in shared bug reports. An offline comparison keeps the operation local, but the exported diff can still contain values from the source files.',
      ] },
    ],
    references: [
      { label: 'JSON Pointer syntax (RFC 6901)', href: 'https://www.rfc-editor.org/rfc/rfc6901' },
      { label: 'JSON number interoperability (RFC 8259, section 6)', href: 'https://www.rfc-editor.org/rfc/rfc8259#section-6' },
    ],
    moreReading: ['choose-a-local-desktop-tool'],
    related: ['offline-developer-toolbox'],
  },
  {
    slug: 'choose-a-local-desktop-tool',
    title: 'When to choose a local desktop tool over a web tool',
    description: 'A practical decision guide for files, text, and other inputs you would rather keep on your computer.',
    category: 'Practical guide',
    sections: [
      { title: 'Start with the input, not the convenience', paragraphs: [
        'A web utility is often the quickest option for public or disposable input. For a document with customer information, an unreleased design, or a real API response, first ask where the input is processed and whether you are allowed to send it there.',
        'A local app avoids an upload step when the task really runs on your computer. Local does not mean encrypted or backed up: a managed library, clipboard record, or export still needs the same care as the source.',
      ] },
      { title: 'Try a representative job first', paragraphs: [
        'Test one non-sensitive file with the same format and rough size. Check the output in the application that will read it. For batch work, confirm the destination and filename handling before selecting a whole folder.',
        'If network independence matters, try that representative job offline after installation. Confirm whether the tool needs an optional codec, document converter, or other dependency before you rely on it away from a connection.',
      ] },
      { title: 'Use an app that fits the operation', paragraphs: [
        'A JSON formatter is useful for inspecting a payload; a media converter is built for file outputs. A library helps when you need to find and compare the same assets across projects. Choose the smallest workflow that solves the actual problem.',
      ] },
    ],
    related: ['offline-developer-toolbox', 'file-media-toolbox', 'digital-asset-manager'],
  },
  {
    slug: 'organize-and-find-local-files',
    title: 'Asset libraries vs. desktop search: which do you need?',
    description: 'Decide whether to curate a reusable library or search files where they already live.',
    category: 'Comparison',
    sections: [
      { title: 'Use a library when the collection is the project', paragraphs: [
        'A collection earns its keep when you reuse and compare items: campaign footage, reference images, or design exports. Ratings and tags capture decisions a folder name cannot, and a saved search can surface assets for a recurring task.',
        'Before importing, check whether the app copies files or references them in place. If it creates a managed copy, decide which copy is the working file and how you will back up the library.',
      ] },
      { title: 'Use desktop search when the folder is unknown', paragraphs: [
        'Desktop search is better when you remember a phrase or approximate date but not the location. Check which folders and file types the index covers, then test search with a few real examples before expecting it to find everything.',
        'Start with a filename and a date range if you know both. Search inside documents only when the index supports their formats. An image-only document may not return text results without OCR.',
      ] },
      { title: 'Use both if you do both jobs', paragraphs: [
        'Keep a curated collection for assets you expect to use again and search the wider set for documents you rarely open. The goal is to avoid spending time classifying a file that a good query can already find.',
      ] },
    ],
    related: ['digital-asset-manager', 'offline-personal-search'],
  },
]
