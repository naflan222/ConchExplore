# Historical prelaunch verification for the original three-language build

Production build on Node 24.22.3 with local Chromium. The checks below apply to the site running in the build workspace.

| Check | Result |
| --- | --- |
| ESLint, Next route types, TypeScript, production build | Passed |
| Node unit tests | 9 passed, including all 5 required fee examples, invalid input, time zone, translation and message checks |
| Sitemap and routes | 39 pages in each of en, si and ta, plus a real HTTP 404 |
| Responsive route sweep | 118 URLs at 360, 390, 768, 800, 1024 and 1440 px. No detected horizontal overflow, broken images, missing headings or browser exceptions |
| Navigation | Mobile menu, dropdown keyboard activation, back, reload, itinerary expansion, interest and duration filters, reset, 404 return and map URL passed |
| Enquiries | Reversed dates rejected, same-day trip accepted, fields retained, daily distances restored after a day-count change, language and package retained. WhatsApp destination and encoded text inspected without sending |
| Mobile emulation | Both telephone numbers, hire prices, same-distance shortcut and WhatsApp preview checked in all three languages |
| Accessibility sampling | axe-core WCAG A/AA rules returned no violations for the three homepages and English vehicle hire, contact, gallery and tea-country pages. Keyboard gallery arrows, Escape and reduced-motion mode exercised |

The private comparison PDF uses the supplied 800 px desktop kit screenshots, a 1440 px build and a 390 px build. Template gaps are filled with content. The home and listing tour cards follow the two four-card rows in the kit data. Header navigation collapses slightly earlier than the kit to fit translated labels. Destination browsing uses six tiles per page. Phone layouts stack the quote and calculator above the article. The driver and guide adaptations have different heights from the tour template.

Approved content substitutions include planning tips in place of reviews, trip-request forms, planning steps, a destination slideshow and real hire facts. The address and route panels open map searches or directions rather than embedding an unverified location. The article layout omits comments, demo authors and third-party trackers. The travel images and decorative elements differ from the kit. The temporary logo is a traced interpretation of the inline reference.

Automated tests cannot verify native translation quality, real phone app handoff, actual trip availability, image accuracy at each landmark, or delivery to a recipient. The public Vercel deployment still needs a signed-out smoke test after account access is available.
