export const site = {
  name: 'Abu Store',
  baseDescription: 'Explore offline and local desktop apps for development, productivity, creative work, file conversion, personal search, and research.',
  navigation: [
    { label: 'Apps', href: '/apps/' },
    { label: 'Bundle', href: '/bundle/' },
    { label: 'Articles', href: '/articles/' },
  ],
} as const

export const store = {
  commerceEnabled: false,
  checkoutMessage: 'Purchases are not open yet. Pricing and release details will be confirmed before checkout becomes available.',
} as const
