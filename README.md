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
- data/tours.ts has routes, interests, daily plans and overnight towns. Each last day has no overnight. data/editorial.ts contains guides, FAQ, planning steps and privacy copy. Set page metadata in data/pages.ts.
- Translated strings use English, Sinhala and Tamil separated by a vertical bar in locale order. Form and navigation labels live alongside the controls in components/flow.tsx and components/site.tsx. Have native speakers check translations. Do not enable new languages without translating the entire interface and content.
- Replace public/photos WebP files and corresponding -sm variants together. Record rights in docs/assets.md. Public brand artwork is in public/brand.svg and app/icon.svg. Adjust layout, typography, overlays and breakpoints in app/site.css.
- Enquiries are drafts saved in sessionStorage, shared across forms in the same browser tab. Language preference is remembered by a cookie. Visitors review their draft, open WhatsApp or the platform share/SMS composer and decide whether to send. Quotes, park access, vehicle availability and extras require direct confirmation. No automated booking or delivery receipt is implemented.

## Publish a private source repository and public review site

Run from a clean authenticated Git checkout with no existing origin. If starting from the source archive, initialize the repository and commit first.

```sh
git init -b main
git add .
git commit -m "Build Conch Lanka Explore travel website"
gh auth login
gh auth setup-git
name=conch-lanka-explore
if gh repo view "naflan222/$name" >/dev/null 2>&1; then name="$name-$(date +%Y%m%d%H%M%S)"; fi
gh repo create "naflan222/$name" --private --source . --remote origin --push
git ls-remote origin refs/heads/main
git rev-parse HEAD
```

Only continue if the remote SHA matches. If a name conflict occurs during creation, choose an unused suffix. Never point origin at an existing unrelated repository.

Create a new project at https://vercel.com/new and import the new private repository. Grant the Vercel GitHub integration access to that repository if needed. Choose Next.js, repository root, Node 24, the default build and main as the production branch. Select an existing account eligible for commercial use without purchasing a plan. Set ALLOW_INDEXING=false and leave SITE_URL unset to use the generated Vercel host. Deploy. Use the generated production .vercel.app address for public review and keep all other projects, domains and DNS untouched. Check the new project's deployment protection if anonymous access fails.

```sh
read -r -p 'Vercel HTTPS origin without trailing slash: ' BASE_URL
export BASE_URL
curl -fsSI "$BASE_URL/"
npm run e2e
```

Check the home page, /tours/tea-country, /destinations/ella, /vehicle-with-driver and /contact on a signed-out phone. Verify the WhatsApp recipient and stop before sending. After launch approval, set SITE_URL to the final HTTPS origin, set ALLOW_INDEXING=true, rebuild, review sitemap.xml, robots.txt and the response headers. The automated review sweep expects noindex and is designed for prelaunch use.
