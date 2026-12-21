export type Breadcrumb = { parent: string; href: string; name: string }

export const appBreadcrumb = (name: string): Breadcrumb => ({ parent: 'Apps', href: '/apps/', name })
export const articleBreadcrumb = (name: string): Breadcrumb => ({ parent: 'Articles', href: '/articles/', name })
