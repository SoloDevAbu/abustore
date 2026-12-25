export const workflows = [
  {
    title: 'Prepare images for reuse.',
    guide: { slug: 'batch-resize-images-offline', label: 'Resize a batch of images on Mac or Windows' },
    steps: [
      { slug: 'file-media-toolbox', detail: 'Resize or convert copies of images for delivery.' },
      { slug: 'digital-asset-manager', detail: 'Import selected reusable assets, then tag and rate them. Imports create managed copies.' },
    ],
  },
  {
    title: 'Debug an API and keep track of the work.',
    guide: { slug: 'compare-json-api-responses-offline', label: 'Compare two JSON responses with the worked example' },
    steps: [
      { slug: 'offline-developer-toolbox', detail: 'Compare JSON responses and inspect the fields that changed.' },
      { slug: 'dynamic-notch', detail: 'Keep a separate Markdown note of the next debugging steps. Leave credentials and private response data out of the note.' },
    ],
  },
] as const
