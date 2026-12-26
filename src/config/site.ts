export const site: {
  name: string
  tagline: string
  baseDescription: string
  /** Fill both in before anything goes on sale. The build checks. */
  contact: { supportEmail?: string; refundPolicy?: string }
  navigation: ReadonlyArray<{ label: string; href: string }>
} = {
  name: 'Abu Store',
  tagline: 'Desktop apps for Mac and Windows that work offline.',
  baseDescription: 'Offline desktop apps for Mac and Windows: compare JSON, convert images, video and PDFs, organize design files, and search folders without uploading anything.',
  contact: {},
  navigation: [
    { label: 'Apps', href: '/apps/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Guides', href: '/articles/' },
    { label: 'Support', href: '/support/' },
  ],
}
