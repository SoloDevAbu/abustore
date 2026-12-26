# Abu Store

A storefront for local desktop apps, including products in development. The planned bundle includes only the apps explicitly marked in the catalog. The buy and download flow is built, but no app is on sale yet, so the site shows no buy or download buttons. It runs no analytics.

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
| **Prices, checkout links, download files** | `src/config/commerce.ts` ([how to sell an app](docs/commerce.md)) |
| Brand, navigation, support email, refund policy | `src/config/site.ts` |
| App names, slugs, platforms, features, status, questions | `src/content/catalog.ts` |
| Store-wide questions | `src/content/faq.ts` |
| App windows in the illustrations | `src/components/windows/` |
| App icons and wallpapers | `src/components/Mark.tsx` |
| Guides and related app slugs | `src/content/articles.ts` |
| Page layout | `src/pages/Pages.tsx` |
| Routes, titles, structured data, `llms.txt` | `src/render.tsx` |
| Design tokens, app colors, responsive styles | `src/styles/` |
| Link-preview pictures | `public/og/`, redrawn by `node scripts/social-cards.mjs` after a build |

Adding a product or article adds its static route, cards, and production sitemap entry automatically. Changing a published slug requires a 301 redirect and a link review; do not silently rename URLs after launch. Keep pre-release and planned capabilities separate. The app windows are drawn in HTML from each app's listed features and are labeled as illustrations, not screenshots. Replace a window with a real screenshot once one shows the actual build.

## Build and deploy

Vite compiles the stylesheet and builds the React renderer. The build then writes a complete HTML file per URL, without shipping a JavaScript bundle. The hero's app switcher is radio buttons and CSS. The only script is `public/os.js`, an optional check on the Downloads page. It emits a custom 404 and headers suitable for a static Cloudflare Pages project. Use `npm run build` with output directory `dist` ([Cloudflare build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)). Cloudflare deployment itself is not configured by this repository.

**Previews are noindex.** Once the final HTTPS domain and public launch are approved, set `ABU_SITE_ORIGIN` and `ABU_INDEXABLE=true` in Cloudflare's production environment only. The build also checks the Cloudflare production branch (defaults to `main`; override with `ABU_PRODUCTION_BRANCH` if needed). Indexable builds add canonical URLs, XML sitemap, and relevant structured data. Keep previews separate; do not submit the sitemap or change Search Console without authorization.

## Search and AI search

Proven: complete HTML in the first response, unique titles and descriptions, canonical URLs, a sitemap, fast pages, and letting each engine's search crawler in. Google's [guide to its AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) asks for the same basics and no special files. OpenAI needs [`OAI-SearchBot`](https://developers.openai.com/api/docs/bots) allowed before a site can appear in ChatGPT search answers.

Common practice, no proven effect: `llms.txt`, which Google says it ignores. It is generated from the same data as the pages, so it costs nothing to keep.

Structured data describes only what the page shows. Google stopped showing FAQ results in May 2026, and shows [software results](https://developers.google.com/search/docs/appearance/structured-data/software-app) only for apps with a price and a real rating or review. Never add a rating that did not come from a customer.

`robots.txt` also lets AI training crawlers in. To keep them out, add rules for `GPTBot`, `ClaudeBot` and `Google-Extended` in `scripts/prerender.mjs`. Search is not affected.

Pages with nothing to find yet (Pricing and Downloads before the first release, Privacy, Terms) stay out of the index. Pricing and Downloads join it by themselves once a listing is filled in.

## Fonts

Mona Sans and Geist Mono are served from `public/fonts` under the SIL Open Font License.
