# Conch Lanka Explore

Code-maintained Next.js App Router website. No WordPress server, Elementor editor, database or email service is needed. Built for Node 24 and npm. The public test build defaults to noindex.

## Run and verify

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm start -- -p 3100
```

From another terminal, use `npm run e2e`. The tests use /usr/bin/chromium if present. Otherwise run `npx playwright install chromium` once or set BROWSER_PATH. Use BASE_URL for an HTTPS test deployment, with no trailing slash. Set SHOTS to an output folder outside the repository for full-page desktop and mobile captures. Tests inspect WhatsApp links locally and never send messages. Run `npm run dev` for local editing.

## Maintenance

- Edit data/config.ts for address, numbers, WhatsApp digits, locale list, time zone and LKR rates. Keep SMS unaddressed until confirmed. Mileage is daily by default. Changing poolMileage alters the business rule and requires revised pricing tests.
- data/places.ts holds destination rows in the order slug, translated name, category index, suggested hours, nearby place index, overview, advice. Avoid reordering rows because the itineraries and image IDs reference their indices.
- data/tours.ts has routes, interests, daily plans and overnight towns. Each last day has no overnight. data/editorial.ts contains guides, FAQ, planning steps and privacy copy. Keep routes in data/pages.ts, metadata in data/strategy.ts, visit advice in data/guide.ts and structured data in data/schema.ts.
- Translated strings use English, Sinhala, Tamil, German and French separated by a vertical bar in locale order. Form and navigation labels live alongside the controls in components/flow.tsx and components/site.tsx. Have native speakers check translations. Do not enable new languages without translating the entire interface and content.
- Replace public/photos WebP files and corresponding -sm variants together. Record rights in docs/assets.md. Public brand artwork is in public/brand.svg and app/icon.svg. Adjust layout, typography, overlays and breakpoints in app/site.css.
- Enquiries are drafts saved in sessionStorage, shared across forms in the same browser tab. Language preference is remembered by a cookie. Visitors review their draft, open WhatsApp or the platform share/SMS composer and decide whether to send. Quotes, park access, vehicle availability and extras require direct confirmation. No automated booking or delivery receipt is implemented.

## Deployment and search

Use the existing naflan222/ConchExplore repository. Pushing main triggers the linked Vercel deployment. The default origin is https://conchexplore.vercel.app. Keep ALLOW_INDEXING false until launch approval. Confirm that the public site, every preview and unknown aliases return noindex. Robots permits crawling so crawlers can read those directives.

For an approved launch set SITE_URL to the final HTTPS origin without a path, set ALLOW_INDEXING=true in production only and redeploy. Both the production environment and an exact host match are required. Check canonical, hreflang, sitemap.xml and robots.txt before submitting to Google and Bing. Keep old links redirecting to their exact counterparts if moving hosts. Do not add unused language paths. English uses the root and /en redirects permanently. Append future languages in config and in every translated field. For ru, it, nl, zh and ar also add the correct Open Graph locale, font coverage and native review. Test RTL direction and mirrored alignment before enabling Arabic.

## Measurement

Supply only this business's verification values through GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION. Set either NEXT_PUBLIC_GTM_ID or NEXT_PUBLIC_GA4_ID at build time. GTM takes precedence. No tracking runs by default. Connect a consent manager before activation. After affirmative consent set window.conchAnalyticsConsent to true and dispatch a conch:consent event on window. On withdrawal clear consent, disable tags, remove analytics cookies and reload without permission.

Use only the supplied events and sanitized path, page location and language. Disable automatic click, form, history, URL and user-provided data collection in the analytics property and tag container. Never export draft contents, contact details, link destinations or message text. Confirm the configuration in a separate test property before launch. The browser only prepares a draft. Record a conversion for a confirmed lead separately after receipt. Never treat an opened composer as a successful submission.
