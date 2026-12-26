# Selling an app

Everything a visitor sees about price, checkout and downloads comes from one file: `src/config/commerce.ts`. An empty listing shows "not on sale yet" everywhere and renders no button.

## Put an app on sale

1. Create the product in the payment provider and copy its hosted checkout link.
2. In `src/config/commerce.ts`, fill in the app's `price` and `checkoutUrl`. Add `downloads` only for a trial or a free app.
3. In `src/config/site.ts`, fill in `contact.supportEmail` and `contact.refundPolicy`.
4. If the app is still marked `development` in `src/content/catalog.ts`, change it to `preview`.
5. Run `npm test`. The build stops if a price has no checkout, a link is not https, the bundle is not cheaper than its apps, or support and refund details are missing.
6. Make a test purchase and check the price, tax, receipt, licence key and installer on Mac and Windows.

The buy button, pricing page, Downloads page, FAQ, structured data and `llms.txt` then update together.

## Choosing a provider

Use a merchant of record. It sells to the buyer on your behalf, and collects and pays sales tax and VAT worldwide. Checked on December 26, 2026, at each provider's own site:

| Provider | Seller in India | Fee per sale | Licence keys and file delivery |
| --- | --- | --- | --- |
| [Dodo Payments](https://dodopayments.com/pricing) | Yes | 4% + 15¢ for payments in India, plus 1.5% on payments outside the US | Included |
| [Polar](https://polar.sh/docs/merchant-of-record/fees) | Yes, [payouts to India](https://polar.sh/docs/merchant-of-record/supported-countries) | 5% + 50¢, plus 1.5% for cards from outside the US | [Included](https://polar.sh/docs/merchant-of-record/introduction) |

Dodo Payments fits this site best, because every product has a [static checkout link](https://docs.dodopayments.com/developer-resources/integration-guide) that can go straight into `checkoutUrl`. Its pricing page says both that standard payouts are free and that payouts under $1,000 cost $5, so ask before relying on either.

## Rules that stay

- The price on this site is a label. The provider's checkout decides what the buyer pays, so keep the two equal.
- Keep app slugs stable, because product pages and listings are matched by slug.
- Do not put provider secrets, signed installer links or fulfilment logic in this repository.
- Deliver paid installers and updates from the provider after payment. Never put a paid build in `public/` or in `downloads`.
- Treat the provider's own payment record as proof of purchase, not the buyer returning to this site.
