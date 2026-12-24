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
    slug: 'batch-resize-images-offline',
    title: 'How to batch-resize images offline on Mac and Windows',
    description: 'Resize batches with Preview or PowerToys without uploading your images. Preserve originals and verify both pixel dimensions and file size before delivery.',
    category: 'File workflow',
    sections: [
      { title: 'Start with the delivery limit', paragraphs: [
        'If a form accepts images up to 1,600 pixels on the longest side, make resized copies without cropping or stretching the originals. On Mac, use Preview; on Windows, use Microsoft PowerToys Image Resizer after installing it. Work in a local, non-synced folder if you also want to avoid cloud sync.',
        'For this example, the expected landscape output is 1600 × 1200 from a 4000 × 3000 original. The expected portrait output is 1200 × 1600 from a 3000 × 4000 original. Each long edge is scaled by 0.4. A 1200 × 900 image already fits; leave it out of the resize batch.',
      ] },
      { title: 'Mac: resize copies in Preview', paragraphs: [
        'Duplicate the images into a working folder before editing. Preview saves changes automatically. Open the copies in one Preview window, then select the landscape images in the thumbnail sidebar and choose Tools → Adjust Size.',
        'Choose pixels and enable Scale proportionally and Resample image. Set the width to 1600 for the landscape batch. Repeat for the portrait batch, setting the height to 1600 instead. Try one file of each orientation first so you can confirm the proportions and the actual pixel dimensions.',
      ] },
      { title: 'Windows: use a square Fit preset in PowerToys', paragraphs: [
        'Select the images in File Explorer and choose Resize with Image Resizer from the right-click menu. Choose a custom size or make a preset set to Fit, 1600 by 1600 pixels. Fit keeps the whole image and its proportions; Fill can crop, and Stretch can distort.',
        'Leave original replacement off. Shrink Only prevents upscaling; it does not guarantee that a selected file will be skipped or copied without re-encoding. If an image already meets the limit, leave it out and copy it unchanged into the delivery folder if you need it there.',
      ] },
      { title: 'Check the delivery folder before sharing', paragraphs: [
        'Reopen one landscape and one portrait output. Check the actual dimensions in Preview’s Inspector or in the file’s Details tab on Windows. Compare them with the expected dimensions above, and check orientation, sharpness and that the originals are untouched.',
        'A pixel limit is not a file-size limit. If the upload form also sets a maximum in MB, check the size of the finished files. Adjust export quality or format only if needed and accepted by the recipient, then check again.',
        'For a single resize job, the tools above are enough. If resizing is one step in a batch that also needs cropping, conversion or compression, see Abu Store’s pre-release File & Media Toolbox below.',
      ] },
    ],
    references: [
      { label: 'Resize images in Preview (Apple)', href: 'https://support.apple.com/guide/preview/prvw2015/mac' },
      { label: 'Save files in Preview (Apple)', href: 'https://support.apple.com/guide/preview/save-files-prvw0b1e8d9e/mac' },
      { label: 'Image Resizer in PowerToys (Microsoft)', href: 'https://learn.microsoft.com/en-us/windows/powertoys/image-resizer' },
    ],
    moreReading: ['choose-a-local-desktop-tool'],
    related: ['file-media-toolbox'],
  },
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
    "slug": "search-inside-files-mac-windows",
    "title": "How to search inside files on Mac and Windows",
    "description": "Find a phrase inside a local text file with Finder or File Explorer, and check whether a missing result is an indexing problem.",
    "category": "File workflow",
    "sections": [
      {
        "title": "Make a two-file test",
        "paragraphs": [
          "These steps use Finder and File Explorer. You do not need Abu Store software. Use a local, non-synced folder so both files are available on your computer.",
          "Save notes.txt with the line “The sample phrase is copper lighthouse.” Save copper lighthouse.txt with the line “This file is the filename-only control.” Use UTF-8 plain text. In TextEdit, choose Format → Make Plain Text before saving; on Windows, use Notepad. Check that both names actually end in .txt."
        ]
      },
      {
        "title": "Mac: start in the folder in Finder",
        "paragraphs": [
          "Open the sample folder in Finder. Type copper lighthouse in the search box and press Return. Choose the folder as the search scope rather than This Mac. Do not select a filename-only suggestion or add a Name criterion for this test.",
          "Look for notes.txt and open it to confirm the phrase. The other file may appear because its name matches. A result is only evidence of a content match once you check what is inside."
        ]
      },
      {
        "title": "Windows: try the same search in File Explorer",
        "paragraphs": [
          "Open the sample folder in File Explorer and enter copper lighthouse in its search box. Open notes.txt if it appears. If only the file named copper lighthouse.txt appears, the name match does not establish that Explorer searched within the files.",
          "If notes.txt is missing, check Windows Search indexing settings. Confirm the folder is included and that the .txt file type is set to index properties and file contents, not properties only. Allow time for any indexing changes."
        ]
      },
      {
        "title": "Check the contents directly if the index misses",
        "paragraphs": [
          "With either command below, first change to the sample folder. These checks are for the two .txt files in that folder, not subfolders, PDFs, Office documents, or scanned images. They read text without relying on the desktop search index.",
          "The expected match is line 1 of notes.txt only. If the direct check finds it but Finder or Explorer does not, check search scope, exclusions, and indexing status before rebuilding an index. If both miss, open the file and confirm the phrase, extension, and location first."
        ],
        "examples": [
          {
            "label": "macOS Terminal",
            "code": "grep -nFi 'copper lighthouse' ./*.txt"
          },
          {
            "label": "Windows PowerShell",
            "code": "Select-String -Path .\\*.txt -SimpleMatch -Pattern 'copper lighthouse'"
          }
        ]
      },
      {
        "title": "When a dedicated local index makes sense",
        "paragraphs": [
          "If you repeatedly search the same set of folders by path, filename or plain text, explore the in-development Offline Personal Search below. Its development build indexes selected folders on demand. It does not search inside PDF or Office files or run OCR."
        ]
      }
    ],
    "references": [
      {
        "label": "Narrow Finder searches (Apple)",
        "href": "https://support.apple.com/guide/mac-help/mh15155/mac"
      },
      {
        "label": "Make plain text in TextEdit (Apple)",
        "href": "https://support.apple.com/en-mide/guide/textedit/txtee6663a0e/1.20/mac/26"
      },
      {
        "label": "Find files with File Explorer (Microsoft)",
        "href": "https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows"
      },
      {
        "label": "Windows search indexing (Microsoft)",
        "href": "https://support.microsoft.com/en-us/windows/experience/performance-optimization/search-indexing-in-windows"
      },
      {
        "label": "PowerShell Select-String (Microsoft)",
        "href": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string"
      }
    ],
    "moreReading": [
      "organize-and-find-local-files"
    ],
    "related": [
      "offline-personal-search"
    ]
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
