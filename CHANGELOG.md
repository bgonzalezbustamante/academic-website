# CHANGELOG

## Unreleased — v6.1.3 "Calm Orbit"

Calm Orbit is a patch release. It ports three fixes to the Weekly timeline, stops every page from downloading the 404 illustration, paginates the Release Notes and applies the open dependency and security updates.

### Weekly timeline

- Ported three fixes from weekly-penguin-timeline v0.1.0-beta.6:
  - an ordinary future day is now described as "Monday: Upcoming" instead of "Monday: 0h, 0 coffees", through a new `describeDay()` helper;
  - the daily indicators say "Work" and "Coffee" to assistive technology, the day cards' scrolling area is a named region, and the indicators, shortcuts and legend have `role="group"`, so their labels are exposed. Nothing changes visually;
  - the latest year requested from the Academic API follows the Europe/Amsterdam date instead of UTC. On 1 January, today's work and coffee were shown as zero from 00:00 to 01:00.
- Added `npm run check:weekly-timeline`, which covers the day descriptions and the New Year rule, to `npm run check`.

### Performance

- Every page preloaded the 404 illustration (39 KB at 390 px wide, 70 KB at 1440 px) without showing it: Next.js includes the not-found page in every route, and React preloads any image in it that is not lazy. The illustration now uses `loading="lazy"`.

### Release Notes

- `/release-notes` now shows three releases per page, with `?page=2` addresses and Previous and Next links that work without JavaScript. Each page has its own title and canonical address. Invalid page numbers open the first page, and numbers past the end open the last one. The route is now rendered per request instead of cached for a day.

### Population progress

- Raised the publications intended to ingest from 66 to 68, and extended the yearly strips from 2026 to 2027.

### Software Ecosystem

- Unlisted the page: Home no longer links to `/software`, the sitemap leaves it out, and it asks search engines not to index it. The page still opens from its address, and `SOFTWARE_SETTINGS.listed` in `content/software.ts` lists it again.

### Security and dependencies

- Applied `npm audit fix` to the lockfile: `js-yaml` 4.4.1 (GHSA-2xrw-5p2q-h55j, high), `minimatch` 11.0.33 (GHSA-p9q2-3w37-w9wr and GHSA-69rp-mmxg-f33g, moderate) and `@isaacs/nonrecursive-glob-match` 1.1.15. All three are development-only. `npm audit` reports 0 vulnerabilities, development dependencies included.
- Updated `react-simple-maps` from 5.0.5 to 5.1.0, pinned exactly; applies Dependabot PR #34. Version 5.1.0 also draws maps on the server, which took the HTML of `/conferences` from about 18 KB to 215 KB compressed, so `AcademicWorldMap` now draws the country outlines only in the browser, as before.
- Updated `actions/setup-node` from 7.1.0 to 7.2.0 in the CI workflow, pinned by commit; applies Dependabot PR #35.
- Updated `@bgonzalezbustamante/catholic-calendar` from 0.1.0-beta.2 to 0.2.0-beta.1, which adds Mary, Untier of Knots (28 September) as an optional memorial. The full 2000–2100 footer audit passes and the longest composition is still 85 characters. One footer fixture moved to 27 September 2031, because the new memorial shortens the countdown it used.

## v6.1.2 "Distant Crown" (22 Dec 2026)

Distant Crown is a patch release. It updates Next.js past the advisories of 15 Dec 2026, clears every `npm audit` finding and makes every page lighter by dropping the Supabase library from the footer.

### Security and dependencies

- Updated `next` and `eslint-config-next` from 16.4.6 to 16.5.3, pinned exactly. Eight Next.js advisories published on 15 Dec 2026 affect versions up to 16.5.1. By their stated conditions only GHSA-ccxq-p9j9-rxm5 applies to this site: `next/font/google` with Turbopack trusted compromised certificate authorities when downloading fonts at build time. The others need Server Actions, route handlers, a proxy, a custom `distDir`, attacker-supplied images or links built from visitor input, none of which this site has.
- Updated `sharp` to 0.35.6, `@supabase/supabase-js` to 2.121.0, `@types/react` to 19.3.4 and `@types/node` to 22.20.8, and applied `npm audit fix` to the lockfile (development-only `cross-spawn`, `minimatch` and `semver`). `npm audit` now reports 0 vulnerabilities, development dependencies included. Covers Dependabot PRs #31 and #32.

### Performance

- The Catholic Calendar footer now reads its public settings with a plain `fetch` request instead of the Supabase library, which was loaded on every page for that single call. The payload checks, the five-minute refresh and the fallback are unchanged. The environment checks moved to `lib/supabase/env.ts`, which has no library import.

### Documentation

- `ARCHITECTURE.md` now names the installed Catholic Calendar version (0.1.0-beta.2) and describes the footer's request.

## v6.1.1 "Verdant Quartz" (23 Nov 2026)

Verdant Quartz is a patch release. It redirects the historical document validation pages to the public document verifier and applies routine dependency updates; no security advisory affected the previous release.

### Redirects

- Added a permanent redirect for the 12 historical document validation pages (20 July 2022 – 4 January 2024): `/validation/docs/:slug` matching `YYYY-MM-DD-document` now goes to `https://verify.bgonzalezbustamante.com/legacy/:slug`, where the public document verifier shows each record. Links with the original trailing slash reach it in two permanent hops. Other `/validation/` paths still return 404, in keeping with the no-catch-all rule.

### Dependencies

- Updated `next` and `eslint-config-next` from 16.4.5 to 16.4.6 (backported bug fixes, including automatic compression of route handler responses) and `@supabase/supabase-js` from 2.118.0 to 2.119.2, pinned exactly; applies Dependabot PR #28. No security advisory affects 16.4.5 or 16.4.6: the 3 Nov Next.js advisories affect versions up to 16.4.4.

## v6.1.0 "Jade Prairie" (4 Nov 2026)

Jade Prairie is the first minor v6 release, brought forward from 1 Dec 2026. It improves accessibility (text-safe coral, a 3:1 focus outline and the restored Weekly timeline focus ring), search visibility (crawlable publication links, structured data, Google Scholar tags, sitemap dates and a social preview card), loading speed (a lighter favicon and 404 illustration and long-term caching of generated images) and resilience to new Dashboard values, and adds Dependabot, CI and repository security settings.

### Dependencies

- Applied Dependabot PR #24: `@supabase/supabase-js` 2.117.1 → 2.118.0 and `@types/node` 22.20.4 → 22.20.5, now pinned exactly (its `react`/`react-dom` 19.3.1 bump was already on the branch).
- Updated `next` and `eslint-config-next` from 16.4.4 to 16.4.5 (3 Nov 2026), pinned exactly. Its seven moderate advisories do not apply to this site: it uses no `'use cache'` or Cache Components, no Edge runtime routes and no proxy, and does not pass SVGs through the image optimiser; the image, Edge-cookie and binary-argument advisories also stop at 16.4.2, below production's 16.4.3. This is routine maintenance.
- Updated `@bgonzalezbustamante/catholic-calendar` from 0.1.0-beta.1 to 0.1.0-beta.2 "Ivory Delta", pinned exactly. It names the celebration that impedes another instead of a generic label, orders equal-rank celebrations deterministically without changing any supported date, and adds `isSupportedCalendarDate()`. `check:calendar-footer` and the full 2000–2100 `audit:calendar-footer` pass; the longest footer composition stays at 85 characters.
- Updated `next` and `eslint-config-next` from 16.4.3 to 16.4.4, and `react` and `react-dom` from 19.2.8 to 19.3.1 (with `scheduler` 0.28.0), pinned exactly. No published advisory affected the previous versions; this is routine maintenance.

### Freshness

- Added daily revalidation (`revalidate = 86400`) to `/trajectory`, `/credit`, `/dora`, `/paintings` and `/release-notes`. These pages were fully static, so the footer copyright year and the current-year logic on Academic trajectory would only have changed on the next deploy after New Year.

### Resilience

- An unknown conference presentation type or a presentation without dates no longer empties the Projects and Conferences data: `normalizeConferencePresentations()` in `lib/conferences.ts` (used by `listPublicConferencePresentations` and by each project's presentations in `lib/projects.ts`) drops and logs the invalid row. `listPublicSoftware` does the same for an unknown category, development stage, status or repository visibility; dropping the whole row keeps an unrecognised visibility from ever exposing a repository link. `check:public-contract` still fails on these values, so they are caught at the release gate. This is how a new Dashboard value such as "Guest lecture" previously broke these pages. The Weekly timeline port keeps upstream's strict validation.

### Search visibility

- `app/sitemap.ts` now gives `lastModified` where the data dates the content: each publication's date, the latest past publication date for `/publications`, and for each project the latest past date among its publications and conference presentations (74 of 94 entries). Other pages carry no date rather than an invented one, and forthcoming dates are never used.
- Publication links from the Dashboard that still use `http://doi.org` or `http://dx.doi.org` (11 links across DOI, publication, preprint, dataset and project URLs) are normalised to `https://doi.org` in `lib/publications.ts`, so visitors and crawlers skip a redirect and the structured data uses the canonical form.
- `/publications` now renders every filtered publication card on the server and hides those outside the current page with the HTML `hidden` attribute, so all publication detail links are present in the HTML. Previously only the first 10 were, because pagination is client-side and uses buttons; the other pages were reachable only through the sitemap. The visible layout and pagination are unchanged.

- Added site-wide Open Graph and Twitter defaults in the root layout (`og:site_name`, `en_GB` locale, `summary_large_image`) and a 1200 × 630 social preview card, `app/opengraph-image.tsx`, generated at build time from the portrait source with the name, research areas and site address. Publication and project pages, which define their own Open Graph data, restate the card explicitly because a page-level `openGraph` replaces the inherited one.

- Added structured data through a small `JsonLd` component: a `Person` on Home (name, portrait, current roles and affiliations, research areas and ORCID, GitHub, Google Scholar and LinkedIn profiles) and a `ScholarlyArticle` on every publication page (title, authors, publication date unless forthcoming, venue, plain-text abstract, language and DOI).
- Added Google Scholar (Highwire) `citation_*` meta tags to publication pages: title, each author, publication date (`YYYY/MM/DD`, or the year for forthcoming work), venue, DOI, language and the abstract page URL. DOIs are read from `doi_url` or, as is the case for all 35 current DOIs, from `publication_url`.
- Publication and project meta descriptions now use a plain-text summary of the abstract (`lib/plain-text.ts`) truncated to about 160 characters, instead of the full Markdown/LaTeX abstract.

### Accessibility

- Added a text-safe coral token, `--oxford-coral-text` (`#B8322C`, 5.95:1 on white and about 5.3:1 on the off-white page background), and applied it to every rule where coral colours text: eyebrow and kicker labels, link, navigation and card-title hovers, highlighted citation names, pagination and map-selector hover, footer link hovers and the Weekly timeline chips. Bright Oxford coral (`#FE615A`, 2.97:1) remains for icons, list markers, underlines, borders and backgrounds.
- Ported weekly-penguin-timeline beta.3's compact Weekly timeline metric chips (`c57d3ee`): the tighter gap, inline padding and 0.62rem font now apply up to 1180px instead of 760px, so long Work/Coffee labels such as `10–12h`, `12h+`, `8–10` and `11+` also fit on tablet widths, where the seven-day grid sits at its 1050px minimum. The rest of the port already matched upstream beta.3, including Guest lecture support and the redrawn artwork.
- The keyboard focus outline now uses a `--focus-ring` token set to the text-safe coral `#B8322C` instead of bright coral `#FE615A`, in the site-wide `:focus-visible` rule, the skip link, the publication filters and the conference map region buttons. Bright coral reached only 2.97:1 on white and 2.62:1 on the `#F2F0F0` page background, below the 3:1 that WCAG 1.4.11 asks of focus indicators; the new colour reaches 5.95:1 and 5.24:1. Width and offset are unchanged. Found while comparing the site with organisation-site-template, which keeps its focus colour as a separate token.
- Restored the visible keyboard focus ring on the Weekly timeline week navigation, page and jump buttons. Their `:focus-visible` rules set `outline: none`, which overrode the site-wide coral focus outline and left only a low-contrast aqua border; the border remains as an additional cue.

### Image uploads

- Made the `check:public-contract` image guard compare every path segment with the exact directory listing. Windows ignores filename case, so a Dashboard filename such as `nwo.jpg` previously passed against `NWO.jpg` locally while the case-sensitive manifest and Netlify's Linux build would show no image. Aliases now also require their target to exist with the exact case.

### 404 page

- Replaced the 404 illustration, a 3.4 MB SVG that only wrapped a base64 PNG and was preloaded on every missing URL (about 2.5 MB compressed), with responsive WebP generated by `scripts/build-images.mjs` from the 4096px original, now at `assets/sources/errors/404_penguin.png`: 39 KB at 320px, 70 KB at 480px and 194 KB at 960px, with its transparent background preserved. Removed the SVG and the unused 2048px PNG (12.7 MB of public assets in total), and added `/errors/generated/*` to the one-year image caching in `netlify.toml`.

- The 404 page now has its own "Page not found" title and robots metadata (`noindex, follow`). Previously it inherited the root layout's `index, follow` in production alongside the `noindex` tag Next.js adds to 404 responses, giving search engines conflicting directives.

### Favicon

- Replaced the 512 × 512px, 169 KB favicon (`app/icon.png`, a copy of the full Leiden seal) with a 192 × 192px palette PNG of about 19 KB, keeping its transparent corners. It was the largest image on most pages, and 192px is a multiple of 48px, as Google Search asks for favicons.

### Caching

- Added a headers-only root `netlify.toml` that serves the content-hashed images under `/{profile,paintings,branding,logos,projects,publication-highlights}/generated/` with `Cache-Control: public, max-age=31536000, immutable`. Netlify serves `public/` files directly, so `next.config.ts` headers never reached them and they were revalidated on every visit. Build settings remain in the Netlify UI.

### Maintenance automation

- Added Dependabot (`.github/dependabot.yml`, PR #23, which lands on `main` ahead of this release): weekly grouped npm minor and patch updates with majors ignored, and monthly grouped GitHub Actions updates, all with a `[skip netlify]` commit prefix. Dependabot alerts and security updates are enabled for the repository.
- Added GitHub Actions CI (`.github/workflows/ci.yml`): `npm ci`, `npm audit --omit=dev --audit-level=high` and `npm run check` on Node 22 and 24 for every pull request and push to `main`, with actions pinned by commit SHA. The production build and `check:public-contract` stay in the local gate because they need the Supabase environment.
- Grouped Dependabot security updates for npm into one pull request (PR #25); they still open as soon as an advisory is published.
- Hardened the repository: the "Protect main" ruleset now requires both CI checks to pass before anything merges into `main` (it already required a pull request and blocked force-pushes and deletion), CodeQL default setup scans the JavaScript, TypeScript and workflows, and private vulnerability reporting and Dependabot malware alerts are enabled.
- Pinned the Netlify build to Node 24 LTS (`[build.environment] NODE_VERSION` in `netlify.toml`) and added `.nvmrc` with `24`, matching organisation-site-template and local development; a file-based value also takes precedence over the Netlify UI. `package.json` `engines` still allows Node 22, and CI tests both 22 and 24.
- Added `.gitattributes` (`* text=auto eol=lf`), as in organisation-site-template, so text files keep LF line endings on every platform.
- Switched off Netlify Deploy Previews and branch deploys, so pull requests and branch pushes never start a build; only `main` deploys, and `[skip netlify]` remains a second safeguard.

### Clean-up

- Refreshed outdated README and ARCHITECTURE wording: the legacy-redirect rule no longer refers to the Swift Harbour release candidate, the Weekly timeline note no longer mentions rc.2, and ARCHITECTURE's "Immediate data sources" and "Legacy academic website" sections became "Data sources", covering the Dashboard RPCs, local presentation content and what remains only in the archived legacy repository.
- Removed the unused `FeaturedProjectsCarousel` component and its styles, plus other `app/globals.css` rules whose classes no longer appear anywhere (`.hero-actions`, `.publication-date`, `.project-card-map-visual`, `.conference-table-link`): 17 rules.
- Removed 56 rules carried over from the standalone Weekly Penguin Timeline that this site never renders (state tester, state matrix, special-state gallery, notes grid and release pagination) from `app/weekly-timeline/weekly-timeline.css`.
- Removed the unused `WORK_BUCKETS` and `COFFEE_BUCKETS` constants and the `yearsForCurrentWeek` and `yearsForWorkAnalytics` helpers from `lib/weekly-timeline/`.
- Removed the `images` block from `next.config.ts`: no image requests a non-default `quality`, and the Weekly timeline penguins are `unoptimized`, so `qualities` and the `timeline.bgonzalezbustamante.com` `remotePatterns` entry were unused.

### Notices

- Added `NOTICE` sections for the flag-icons SVG flags in `public/flags` (MIT, with its copyright and permission notice), the world-atlas/Natural Earth map data including the derived `public/data/europe-map-50m.json` (ISC, with its notice) and the TERGAP snapshot `public/data/tergap-map.json`. The Weekly Penguin Timeline section now covers the 404 illustration, which is part of the same CC BY-NC 4.0 artwork and is kept at `assets/sources/errors/404_penguin.png`.

### Legacy website

- Retired the pre-v6 deployment at `legacy-bgonzalezbustamante.netlify.app`: it now redirects every path permanently (301) to the same path on `https://bgonzalezbustamante.com`, so it is no longer indexable as a duplicate site and no longer loads Google Analytics. The change lives in the archived `academic-kickstart` repository; this repository's README and ARCHITECTURE were updated accordingly.

## v6.0.0 "Crimson Delta" (2 Nov 2026)

Crimson Delta is the first stable v6 release. It refines navigation, the Catholic Calendar footer, project browsing, the conference map and the Weekly timeline, and compiles project, publication and logo images into responsive WebP. Some security and public-API compatibility fixes were deployed independently during stabilisation.

### Navigation

- Updated primary navigation so hover and keyboard-focus highlights use Oxford coral, while the active section remains Oxford blue.
- Added active-section indicators for Home, Publications, Projects, Conferences and Teaching, including nested publication and project detail pages.

### Security and dependencies

- Updated `sharp` from 0.35.4 to 0.35.5 and its matching libvips binaries from 1.3.3 to 1.3.4 to address the high-severity librsvg advisory CVE-2026-96889 (GHSA-wq5f-xc86-pv6w). Updated the npm lockfile for all supported platforms without changing unrelated dependencies.
- Updated the declared `next` and `eslint-config-next` versions from `16.3.8` to `16.4.3` to incorporate October 2026 Next.js security fixes: Cache Components remote-code execution (GHSA-673q-mjm6-r5xr), Server Actions denial of service (GHSA-p3m5-59mp-jv5r), and Image Optimisation remote-code execution (GHSA-2464-fhr4-w9xw). The independent `sharp@0.35.5` protection remains in place.

### Footer

- Prefixed the Catholic Calendar footer display with a small calendar icon and its effective date in `D Mon YYYY` format (for example, `7 Oct 2026`), separated from the daily display by a subtle middle dot.
- Kept the date and observance display on the same Amsterdam-local calendar day; Dashboard stress-test mode shows its fixture date alongside the corresponding fixture display.
- Preserved the compact single-line treatment on wider screens; on mobile, the date and each composed calendar item occupy their own row with separators removed, while long labels can still wrap within their row.
- Let the wider-screen display wrap between the date and observance groups when space runs out, instead of clipping it inside a hidden horizontal scroll area. `scripts/check-calendar-footer.mjs` now also checks the full dated display against a 100-character envelope (the 85-character composition plus the longest date prefix, `16 Sept 2026 · `).

### Weekly timeline

- Tightened the Work/Coffee metric-chip spacing in the embedded Weekly timeline across desktop and mobile, with an additional compact mobile treatment, so the longest working-time label, `10–12h`, remains inside its chip without changing the seven-day horizontal timeline layout.

### Population progress

- Aligned the section-level population progress information icon directly beside its explanatory text, replacing the spaced-apart alignment.
- Updated the manually maintained Teaching population target in `lib/site-population.ts` from 35 to 51 records.

### Projects

- Kept Featured projects visible above the portfolio and added client-side pagination for remaining public projects (six per page), with First/Previous/Next/Last controls both above and below the cards, a visible result range and keyboard-accessible page changes. The public RPC and ordering are unchanged.
- Page changes scroll the portfolio to just below the sticky site header, measured at run time so the wrapped mobile header is respected, before moving keyboard focus to its heading.
- Portfolio cards now receive only the fields they render (`ProjectCardData`), so abstracts, funder notes, publication slugs and conference presentations are no longer serialised to the browser for the paginated list.
- Added local project images for "From Bronze to Benchmark" and "Executive Triangle in the Chilean Case" under `assets/sources/projects/<slug>/`.

### Images

- Moved project figures, publication Key highlight figures, and funder and teaching logos from `public/` into `assets/sources/{projects,publication-highlights,logos}/`, and extended `scripts/build-images.mjs` to compile them into content-hashed, responsive WebP with a manifest, as already done for the portrait, paintings and branding. Dashboard filenames are unchanged; old direct URLs such as `/projects/<slug>/<file>` and `/funders/<file>` now return 404.
- PNG figures stay lossless where that is not much heavier than quality-95 WebP; flat-colour charts up to 2400px keep their exact original pixels when that is lightest; other figures use quality-95 WebP. Logos fit within 400 × 400px. Outputs are cached by content and settings, so only new or changed images are encoded.
- Pages now serve these images as native `<img>` elements with `srcSet` instead of full-size originals or a second Next.js encode. For example, the CPS Ranking figure falls from 1.2 MB to 99 KB, and homepage, `/projects` and `/teaching` logo payloads fall from 165, 295 and 218 KB to 50, 65 and 60 KB. The unused `ResilientLocalImage` component was removed.
- Removed duplicate sources: the ENUT spider plot and the rule-of-law pipeline each serve a project and a publication highlight through aliases in `assets/sources/figures.json`, and the UDP and Usach logos are shared by funders and teaching. A light unsharp mask (σ 0.6) is applied to the two softest originals, `secuencia_politicos.png` and `educational_subjects.png`.
- `npm run check:public-contract` now fails when a public project, funder, course or highlight image filename has no uploaded source.
- Added Key highlight figures for "Machine Learning and Political Events" and "Uncovering the Rule of Law in European Countries".

### Conference map

- Added an accessible Europe / World selector to the Conferences choropleth, defaulting to a closer Europe view centred at 10° E, 51° N (Equal Earth scale 700; 800 × 510 viewport). The World view retains its original framing.
- Used the existing `world-atlas` 1:50m country boundaries and finer, rounded strokes for Europe while preserving the 1:110m World map, global country counts, shared blue/aqua scale, tooltips and the TERGAP Africa view. Virtual presentations remain excluded from mapped totals; no new dependencies.
- Replaced the full 1:50m atlas in the Europe view with `public/data/europe-map-50m.json`, a derived subset of the 74 countries visible in that viewport, reducing the atlas payload on `/conferences` from about 756 KB to 224 KB (about 73 KB gzipped). `npm run map:europe` regenerates it deterministically with `scripts/build-europe-map.mjs`.
- Kept countries that fall entirely outside the visible map area out of the keyboard tab order in every view, including the TERGAP Africa view.

### Public API compatibility

- Accepted the new `Guest lecture` presentation type in public Conferences, project-linked presentations, the homepage and the embedded Weekly timeline, and updated the contract checker to recognise it; previously, these records could cause entire sections to report unavailable.
- Added `Dataset` after `Preprint` in the Publications index filter and publication-profile ordering. Publication indexes remain string-valued, so future dataset records will not themselves cause an availability error.

### Release preparation

- Corrected the README's repository visibility and stable-release instructions; documented reproducible local setup, the full-history secret scan and the approved-only Netlify deployment workflow, including merge-message skip markers.

## v6.0.0-rc.2 "Bold River" (6 Oct 2026)

Bold River adds Software Ecosystem, Selected paintings and Weekly timeline, alongside improvements to academic activity, imagery, footer presentation and public-data safeguards.

### Software Ecosystem

- Added `/software`, an unlisted-in-primary-navigation catalogue supplied exclusively through `list_public_software()`. Cards show category, current version, lifecycle years, status, Featured state and available Live/Code/Documentation links.
- Added colour-coded Alpha, Beta, Release candidate, Stable and Maintenance stages with a legend beneath the software cards, and linked Software ecosystem below Academic trajectory on Home.
- Suppressed repository URLs when the public software record is marked `private`; validated the RPC detail and listing contracts without directly querying Dashboard tables.

### Selected paintings

- Added `/paintings`, a manually curated nine-artwork mosaic with visible museum, image source and licence links. Original catalogue-language titles are retained, including the Prado's attribution of `The Colossus`.
- Arranged the uncropped desktop mosaic in 8+4, 4+4+4, 7+5 and 5+7 grid rows (ending with `The Colossus` and `The Tower of Babel`); mobile uses natural image proportions in one column.
- Added compact institutional links and copyright explanations for works by Leonora Carrington, Matthew Wong and Pablo Picasso whose reproductions are not republished.
- Linked Selected paintings beneath Main Interests on Home, left-aligned on desktop and right-aligned on mobile; on mobile, both appear after Academic Profile. Reproductions are locally generated, source-attributed WebPs.

### Weekly timeline

- Integrated the standalone Weekly Penguin Timeline's seven-day component at `/weekly-timeline`, preserving rolling daily/weekly navigation and the roughly three-month window on either side of today. Tester, full state gallery and standalone release notes remain separate.
- Ported its validated public work/coffee, conference, availability, Teaching-season and Catholic Calendar rules into `lib/weekly-timeline/`, using the website's existing anonymous-safe Supabase client.
- Reused the standalone site's optimised penguin WebP illustrations (CC BY-NC 4.0) without copying its large PNG source collection. Recorded the external image-host dependency and source revision in the documentation and rights notices.
- Scoped timeline styles to the route, added sitemap and metadata coverage, and linked it beneath the Home Activity over time heatmap. Added a compact information icon to the explanatory note linking to the standalone timeline site.

### Profile, imagery and footer

- Built and validated a deterministic Sharp pipeline for `assets/sources/` portrait, paintings and institutional logos. It generates ignored, content-hashed WebPs and a local manifest: portrait up to 660px at quality 95, responsive quality-95 paintings, lossless 168px logos, and checks for dimensions, `srcSet` candidates and transparency. Image credits remain available.
- Centralised current appointments in `content/positions.ts`, so the Home position list and navbar logos share the same order; retired unused branding WebPs.
- Reused the Academic trajectory Home link on Selected paintings, Software Ecosystem, Weekly timeline, DORA and CRediT; refined private-repository lock spacing and restored the external-link arrow on the CRediT source citation.
- Standardised most general-purpose information and Google Scholar SVG icons to Oxford coral; retained Oxford blue for Home academic links, the Academic trajectory legend and unusually large collaboration exclusion cues, alongside existing state-specific colours.
- Added a two-item Catholic Calendar footer display using the published package, 0.95rem coral Christicons and Dashboard-controlled visibility/stress settings. Added deterministic long-label regression fixtures and a separate full 2000–2100 audit.
- Moved the Creative Commons/year/name footer line above the email address; aligned the Website Carbon note with the other footer information on mobile.
- Updated 404 penguin artwork and the post-rc.1 publication-population targets.

### Research data, security and public readiness

- Matched TERGAP Dashboard's Africa-centred Equal Earth projection (15° E, 5° N; scale 245) in the project's choropleth without changing the shared Conferences world map.
- Aligned the Activity over time heatmap with Research Dashboard's six revised working-time intervals (`0h`, `<4h`, `4–8h`, `8–10h`, `10–12h`, `12h+`).
- Normalised and deduplicated publication authors before co-authorship analysis; excluded the exceptional large collaboration by stable paper slug rather than title text.
- Expanded the public-contract checker to validate Software controlled vocabularies and repository privacy, calendar settings, author arrays, timeline conference/travel flags, coffee counts, public availability and the Teaching-season flag.
- Hardened preview SEO safeguards by embedding Netlify's deployment context in Next.js metadata and `robots.txt` logic; added regression checks for production and preview indexing.
- Updated `source-map-js` to 1.2.2 to clear the reported production advisory. The unpatched `braces` advisory remains confined to development-tooling dependencies; no forced ESLint downgrade was applied.
- Added `LICENSE` (MIT software), `CONTENT-LICENSE.md` (CC BY 4.0 original editorial content) and `NOTICE` (third-party images, Christicons and CC BY-NC penguin artwork) to make rights boundaries explicit before any future repository visibility change.

## v6.0.0-rc.1 "Swift Harbour" (1 Oct 2026)

### Summary

- Rebuilt `bgonzalezbustamante.com` as a Next.js 16 / TypeScript public academic website while preserving continuity with the previous Hugo/Wowchemy site in [`academic-kickstart`](https://github.com/bgonzalezbustamante/academic-kickstart).
- Established Research Dashboard's curated anonymous-safe Supabase RPCs as the only dynamic research-data boundary; runtime code does not query private Dashboard tables directly or use service-role credentials.
- Completed the local-first release-candidate workflow and production cut-over: Swift Harbour now serves `bgonzalezbustamante.com` from the Netlify project `bgonzalezbustamante`, while the predecessor remains temporarily available at `legacy-bgonzalezbustamante.netlify.app` as a rollback copy.
- Closed `v6.0.0-rc.1` on 1 Oct 2026 after local validation, temporary-deployment smoke testing, quality hardening, legacy-redirect verification, production-domain migration and post-cut-over Website Carbon re-testing.

### Application foundation and design

- Added the Next.js App Router, React 19, TypeScript, Node.js 22+ requirement, reproducible npm lockfile and local validation scripts; the pre-cut-over security pass moves Next.js and `eslint-config-next` to 16.3.8.
- Added responsive global navigation, footer, error handling, stable public detail routes and a shared site shell.
- Refined the global 404 page with the local transparent penguin illustration, using a responsive two-column desktop composition that stacks cleanly on smaller screens while preserving the existing 404 copy and home action.
- Redirect the production Netlify hostname (`bgonzalezbustamante.netlify.app`) permanently to the canonical `https://bgonzalezbustamante.com` host while preserving the requested path.
- Added a keyboard-accessible “Skip to main content” link at the root layout level so keyboard users can bypass the repeated header/navigation on every route.
- Standardised the visual system around Roboto interface typography, Noto Serif editorial text, Oxford blue and Oxford coral, with Oxford aqua reserved for limited interaction states and washed Oxford-blue supporting surfaces.
- Standardised interface, academic-profile and research-resource iconography on locally bundled Font Awesome 7; the pre-cut-over quality pass removed the runtime Academicons CDN stylesheet/font dependency.
- Replaced the legacy header treatment with a three-affiliation home link using Leiden University, Universidad Diego Portales and OCPSG logos; institutional marks remain monochrome at rest and reveal their original colour on hover/focus.
- Added a content-hashed profile-portrait workflow: one JPG/JPEG/PNG source in `public/profile` is copied to a generated hash-named asset before development, checks and builds so image replacements invalidate caches automatically.
- Standardised safe Markdown rendering for publication/project abstracts and publication Key highlights, supporting headings, emphasis, lists, links, code and blockquotes without executing raw HTML.
- Added an optional manually maintained Website Carbon footer note as the first row of the right-hand footer metadata, followed by the Creative Commons/year/name line and the release version. `content/site-carbon.ts` stores the measured/report URLs, CO₂e-per-view estimate, rating, cleaner-than percentile and test date; `showInFooter` can suppress the public note without deleting the stored snapshot. The public label is intentionally compact (`Website Carbon · ~X.XX g CO₂e/view · Rating X`), and no Website Carbon API request is made at runtime.
- Re-tested Website Carbon on the live production domain after cut-over and restored the footer snapshot at ~0.08 g CO₂e/view, Rating B, cleaner than 85% of tested sites (1 Oct 2026).

### Academic profile and research practice

- Reworked Home around a portrait-led academic profile with three current positions, research interests, external-link cues, public contact information and institutional branding.
- The profile icon row begins with the public email contact, followed by ORCID, Google Scholar, GitHub and LinkedIn.
- Added paired DORA signer and Pro CRediT cards beneath the profile, plus dedicated `/dora` and `/credit` pages with local badge assets.
- Added a non-navigation `/trajectory` Academic trajectory page linked from the Home biography. It presents selected education, faculty appointments, research positions, teaching positions and consultancy as overlapping interval bands from 2004 to the present.
- The trajectory uses Oxford blue for completed periods and coral for ongoing periods; desktop uses a shared year axis and mobile collapses to grouped vertical entries.
- `content/trajectory.ts` is an intentionally manually maintained content source, grouped by category for straightforward editing and supporting optional `order` values as tie-breakers for identical intervals.
- Trajectory section icons identify Education, Faculty appointments, Research positions, Teaching positions and Consultancy. The bottom legend separates Building Columns = Tenure track, Research/Teaching icons = Non-tenure track, and Completed/Ongoing colour status.

### Public data boundary

- Public research data is consumed only through curated Research Dashboard RPCs: `list_public_papers()`, `get_public_paper(slug)`, `list_public_projects()`, `get_public_project(slug)`, `list_public_conference_presentations()`, `list_public_teaching()` and `get_public_work_analytics(year)`.
- Public-contract validation rejects private identifiers, workflow data, notes, activity-label relationships, tracked work-session detail, private links and other Dashboard-only metadata.
- Unknown public paper/project slugs map to the normal Next.js not-found behaviour; zero-row public lists are treated as valid empty states rather than triggering private-data fallbacks.
- The site uses the Supabase publishable/anonymous boundary only; service-role credentials are not part of the public application.

### Publications

- Added a full-width Publications browser with fixed Publication Index taxonomy, Year/Index filters, ten-record pagination with First/Previous/Next/Last controls, and KPI cards for Papers, distinct Journals/Venues and first-author percentage.
- Publication cards use the public citation when available, support safe Markdown abstracts and expose public DOI/Publication, Preprint, Project, Code, Dataset and SI File resources while keeping Overleaf private.
- Publication metadata supports English, Spanish, Portuguese, Dutch, German, French and Italian with accessible local SVG flags.
- Future publication dates are consistently treated as `Forthcoming`; publication details distinguish published month/year from forthcoming year.
- Detail pages support optional Key highlights with local images, alt text and captions, and reverse public Project relationships so multiple associated projects can be shown.
- The public paper client consumes only the latest stored Google Scholar citation snapshot exposed by Research Dashboard: nullable citation count plus capture date, never citation history or source metadata.
- Added `/publications/profile` with output-over-time, latest Google Scholar citation profile, publication-index/language composition, average citations by index/language/authorship, and authorship structure.
- Publication-profile co-author/average-author KPIs exclude the exceptional 494-author collaboration `Investigating the analytical robustness of the social and behavioural sciences`; other profile analyses continue to use the complete public corpus.
- Added `/publications/coauthorship`, excluding publications with more than five authors. Node size represents publications in the displayed network and edge width represents joint publications.
- Co-authorship layout uses deterministic weighted modularity on the collaborator-only graph (central-profile edges excluded from community detection). Repeated co-authorship to the profile shortens central links; within-community collaborator links use a common preferred distance.
- Cross-community bridge ties remain visible and exert only weak long-range attraction. Community-envelope spacing, cross-community collision buffers and node-level collision resolution preserve distinct groups while allowing bridge relationships to influence orientation.

### Projects

- Added `/projects` and `/project/[slug]` using only public Project RPCs, with Featured/Other grouping and one shared ordering rule: later `end_year`, later `start_year`, then title.
- Project cards and detail pages support status/period tags, funder notes, canonical project URLs and optional local funder/project imagery.
- Detail pages follow About the project → visual/map → Research outputs → Funding.
- Research outputs combine associated public publications and project-linked public conference presentations; the conference table is shared with Conferences, including Keynote markers.
- Publication detail pages reverse the public `publication_slugs` relationship to show associated projects.
- Added the TERGAP 47-country derived map snapshot under `public/data/tergap-map.json` using `react-simple-maps`, `world-atlas` and ISO-country conversion. The website stores only the compact derived snapshot, not the source dashboard dataset.
- TERGAP uses its ERC funding asset as a configured presentation fallback where no public funder-image filename is supplied. PNG project figures/logos are served losslessly; other detail imagery can use quality 90.

### Conferences

- Added `/conferences` as a dashboard-style public presentation record with KPI cards, Presentation map, paginated Overview table with First/Previous/Next/Last controls, and full current-year roadmap.
- Public conference data supports ordered authors, event short names, start/end date ranges, location, presentation type and optional external URL; private notes and Dashboard paper relationships remain excluded.
- Presentation types are constrained to Conference paper, Keynote and Workshop. Keynotes carry a small coral marker and legend in the shared conference table.
- Country totals/maps exclude `Virtual` presentations and report the virtual count separately.
- Conference presentation titles become external links when a public URL exists; the former trailing external-link column is not rendered.
- The full current-year roadmap is a multi-row continuous snake timeline ordered by `start_date`, with state determined by `end_date`; labels show short event name plus location.
- Home uses a compact five-presentation timeline instead, prioritising ongoing/forthcoming presentations and then the most recently completed presentations.

### Teaching

- Added `/teaching`, backed exclusively by `list_public_teaching()`, with no Teaching detail routes.
- Teaching cards expose only public course name, institution, summary, controlled role, period/current status, levels, times taught, cumulative students and optional local image filename. The role is rendered as a metadata tag after the academic level tag(s), using the controlled values Course Convenor, Lecturer, Tutor, Thesis Supervisor and Examiner.
- Cards use a one-per-row layout, alternate image placement across the complete ordered list, collapse to image-above-content on mobile and paginate at five records with First/Previous/Next/Last controls.
- Teaching imagery uses the Project logo/contain treatment inside an Oxford-blue-wash visual area, with a local teaching icon fallback.
- KPI cards report cumulative Teaching/Supervision occurrences, distinct Institutions and cumulative Students.
- Public-contract checks validate the controlled Teaching role when present and explicitly reject internal Teaching IDs, activity-label relationships, tracked hours/sessions and owner metadata.

### Home population, activity and roadmap

- Home order is Academic profile → DORA/CRediT → Population in progress → Featured publications → Featured projects → Activity over time → compact Conferences timeline.
- Featured publications are capped at four; Featured projects use the shared public project ordering and two-column layouts on wider screens.
- Added Population in progress using live public record counts against deliberately manual intended-ingestion targets maintained in `lib/site-population.ts`.
- Added `POPULATION_SETTINGS.showProgress` as the single manual display switch for population progress; setting it to `false` hides both the Home population card and all section-level progress strips without removing targets, periods or coverage logic.
- Population year strips use domain-specific periods and align to a common Home grid. Publications, Projects, Conferences and Teaching also expose lightweight section-level population strips.
- Site population readiness uses fixed category weights of 35/30/15/20 for Publications/Projects/Conferences/Teaching and marks a 60% launch threshold.
- Added current-year aggregate Activity over time using `get_public_work_analytics(year)`, with daily net-minute heatmap bins plus Working hours per day and Coffee per working day annual averages. Individual work sessions and daily coffee counts are never exposed.

### Maps, dates and shared presentation behaviour

- Conferences and TERGAP share the same responsive geographic-map system and no-data canvas treatment while retaining domain-specific colour scales and hover states.
- Conference and Roadmap date handling uses explicit start/end ranges; future/past state and ordering no longer depend on the deprecated single presentation-date model.
- Shared conference tables are reused in project Research outputs to keep presentation formatting, external links and Keynote markers consistent.
- Public page introductions for Publications, Projects, Conferences, Teaching, Publication profile, Co-authorship network and Academic trajectory use the full site-shell width where appropriate.

### SEO and metadata

- Standardised explicit canonical metadata across the public surface. Home now declares `/`, while DORA, CRediT and Release Notes declare `/dora`, `/credit` and `/release-notes`; existing section/detail canonicals remain unchanged and resolve against `NEXT_PUBLIC_SITE_URL`.
- Added an environment-aware `robots.txt` route: only the final HTTPS production hosts (`bgonzalezbustamante.com` and `www.bgonzalezbustamante.com`) are indexable; localhost, Netlify previews and temporary deployment URLs are disallowed by default.
- Added matching metadata-level `noindex`/nofollow protection for non-production hosts so preview URLs are protected even beyond crawler-level `robots.txt` controls.
- Added a generated `/sitemap.xml` covering static public routes plus live public publication/project detail routes; production `robots.txt` advertises it.
- Added author/creator/publisher root metadata while preserving per-route canonical metadata.

### Accessibility, security and performance

- Added a consistent visible keyboard focus treatment, restored focus visibility on interactive map countries, and added table captions/column scopes for conference and CRediT tables.
- Added reduced-motion handling for global smooth scrolling/transitions and the Featured projects carousel.
- Added baseline response hardening with a restrictive framing/object/base CSP, Permissions Policy, strict-origin referrer policy, MIME sniffing protection and frame denial.
- Removed the external Academicons runtime request by using bundled Font Awesome equivalents for ORCID and Google Scholar and a local link icon for DOI.
- Parallelised independent homepage public-data requests with `Promise.allSettled()` while retaining independent failure/empty states.

### Legacy URL migration

- Added permanent Next.js redirects for the legacy Publications and Projects section indexes, the former author profile, the CPS Ranking landing page, and legacy Project URLs with clear Swift Harbour replacements.
- Preserved publication detail URLs wherever the Hugo/Wowchemy slug already matches the current public publication slug, avoiding unnecessary redirect hops.
- Intentionally avoided catch-all redirects for legacy publications, projects and specialist pages that have no current equivalent; those continue to use normal not-found behaviour rather than soft-404-style generic destinations.

### Release notes and documentation

- Established `v6.0.0-rc.1 "Swift Harbour"` as the first Next.js release-candidate identity; package version and footer use the same release data.
- Added structured public Release Notes as a plain-language capability summary; detailed implementation history remains in this CHANGELOG.
- Release Notes link to the current v6 CHANGELOG and the legacy `academic-kickstart` CHANGELOG without duplicating pre-v6 technical history.
- The Release Notes introductory description now uses the full site-shell width rather than the generic narrow reading measure.
- Marked `v6.0.0-rc.1 "Swift Harbour"` as the current release with a release date of 1 Oct 2026; the final tag is created only after the release-finalisation changes are merged into `main`.
- Reworked README around the current rc.1 architecture, public surface, intentionally manual population/trajectory/carbon sources, validation commands and the final production deployment topology.

### Validation and production deployment

- `npm run check` runs ESLint and TypeScript; `npm run check:public-contract` validates anonymous-safe RPC payloads; `npm run build` performs the production Next.js build.
- Profile portrait synchronisation runs automatically before development, checks and builds.
- Local-first validation remains the default: release-candidate changes pass the npm/public-contract/build gate before integration into `main`.
- The temporary Netlify deployment and manual public-surface smoke test completed successfully before the quality-hardening pass.
- Production cut-over completed successfully: the Netlify project `bgonzalezbustamante` serves `https://bgonzalezbustamante.com`, `www` redirects to the apex host, and `bgonzalezbustamante.netlify.app` redirects permanently to the canonical domain while preserving paths.
- The predecessor is retained temporarily at `legacy-bgonzalezbustamante.netlify.app` as a rollback copy and can be archived after the post-migration observation period.
- Deployment-level redirect verification, production-domain SEO verification and the post-cut-over Website Carbon re-test all completed before rc.1 finalisation.

## Previous implementation

This repository continues the academic website maintained in [`academic-kickstart`](https://github.com/bgonzalezbustamante/academic-kickstart), whose final legacy release is **v5.4.9 (21 Sep 2026)**.

The pre-v6 site evolved through several generations of the Academic/Wowchemy Hugo stack and Netlify deployment, adding publication management and automation, academic profile content, projects and resources, presentations, and other research-facing material. The complete historical record remains in the [academic-kickstart CHANGELOG](https://github.com/bgonzalezbustamante/academic-kickstart/blob/master/CHANGELOG.md) and is intentionally not duplicated here.
