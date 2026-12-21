# Abu Store

A storefront for local desktop apps, including products in development. The planned bundle includes only the apps explicitly marked in the catalog. The initial site is a catalog only: it does not take payments, distribute installers, or run analytics.

## Run locally

Use Node 22.12 or newer (the repository pins the Node 22 line).

```sh
npm ci
npm run dev
npm test
npm run preview
```

For browser checks, run `npx playwright install chromium` once, then `npm run test:browser` after building. Set `ABU_CHROMIUM_PATH` to use a compatible installed Chromium instead. Browser tests run at desktop and mobile widths with JavaScript disabled.

## Change something once

| What | Where |
| --- | --- |
| Brand, shared navigation, purchase availability | `src/config/site.ts` |
| App names, slugs, platforms, capabilities, release status | `src/content/catalog.ts` |
| Illustrative workflows shown in app heroes | `src/content/presentation.ts` |
| Guides and related app slugs | `src/content/articles.ts` |
| Shared navigation, footer, cards, and icons | `src/components/` |
| Page layout | `src/pages/Pages.tsx` |
| Routes, titles, HTML rendering, and structured data | `src/render.tsx` |
| Design tokens and responsive styles | `src/styles/site.css` |

Adding a product or article adds its static route, cards, and production sitemap entry automatically. Changing a published slug requires a 301 redirect and a link review; do not silently rename URLs after launch. Keep pre-release and planned capabilities separate. The colored workflow panels are clearly labeled illustrations, not screenshots. Add reviewed product screenshots only when they represent the actual build.

## Build and deploy

Vite compiles the stylesheet and builds the React renderer. The build then writes a complete HTML file per URL, without shipping a JavaScript bundle. It emits a custom 404 and headers suitable for a static Cloudflare Pages project. Use `npm run build` with output directory `dist` ([Cloudflare build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)). Cloudflare deployment itself is not configured by this repository.

**Previews are noindex.** Once the final HTTPS domain and public launch are approved, set `ABU_SITE_ORIGIN` and `ABU_INDEXABLE=true` in Cloudflare's production environment only. The build also checks the Cloudflare production branch (defaults to `main`; override with `ABU_PRODUCTION_BRANCH` if needed). Indexable builds add canonical URLs, XML sitemap, and relevant structured data. Keep previews separate; do not submit the sitemap or change Search Console without authorization.

## Future checkout

Do not put payment secrets, signed installer URLs, or fulfillment logic in React, the catalog, or Vite's public environment. See [commerce boundary](docs/commerce.md). This PR does not configure Cloudflare, billing, analytics, payment accounts, or release publication.
