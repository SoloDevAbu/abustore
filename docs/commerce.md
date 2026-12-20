# Commerce boundary

The marketing catalog is public and static. The price model, provider, and tax/fulfillment policies are not yet decided.

- Keep product slugs stable; map them to stable server-side SKUs. Start with one SKU per app plus one explicit all-app bundle SKU. Add selectable multi-app pricing after the rules are approved.
- Checkout must resolve SKUs, prices, currency, entitlements, and discounts on the server. Never accept a price or ownership claim from the browser. Confirm that the bundle is cheaper than the corresponding standalone items in each supported currency.
- Use a hosted payment flow and keep provider secrets in server-side Cloudflare configuration. Treat the verified, idempotently handled provider event as the payment record, not the redirect back to the site.
- Serve paid installers and updates only after entitlement checks, using private storage with short-lived delivery authorization. Do not put paid release artifacts in the public storefront or a public repository.
- Before activation, verify refunds and revocations, retry handling, buyer receipts, upgrade paths, and downloads on supported operating systems. Document support, privacy, taxes, and final terms before enabling checkout.

No payment buttons, checkout endpoints, analytics trackers, or installer links ship in the initial storefront.
