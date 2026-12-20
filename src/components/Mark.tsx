import type { Product } from '../content/catalog'

export function Mark({ name }: { name: Product['mark'] }) {
  const lines = {
    code: <><path d="m20 13-8 8 8 8m8-16 8 8-8 8m-2-18-4 20"/></>,
    notch: <><path d="M10 14h28v18H10zm7 0 3 6h8l3-6M17 36h14"/></>,
    assets: <><rect x="11" y="11" width="11" height="11" rx="2"/><rect x="26" y="11" width="11" height="11" rx="2"/><rect x="11" y="26" width="11" height="11" rx="2"/><rect x="26" y="26" width="11" height="11" rx="2"/></>,
    media: <><rect x="10" y="12" width="28" height="24" rx="4"/><path d="m22 18 8 6-8 6v-12Z"/></>,
    search: <><circle cx="21" cy="21" r="9"/><path d="m28 28 9 9"/></>,
  }
  return <span className={'app-mark mark-' + name}><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{lines[name]}</svg></span>
}
