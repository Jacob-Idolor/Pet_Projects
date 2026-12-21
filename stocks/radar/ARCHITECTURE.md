# J Sol architecture

## Purpose and scope

J Sol is Jacob's creator home base, leading with stories, small discoveries and his public personal channels
and keeping practical AI, automation and systems notes and consulting available.
It reuses stockswatch.cc and the existing static Astro/TypeScript application and
Cloudflare Pages hosting. The owner explicitly retired the StocksWatch product
on October 5, 2026. There are no new services, accounts, databases or payments.

## Active pages

- `/` opens with the latest featured reading update, followed by two curated links, the reading shelf and earlier poll, videos, topic cards, references and social channels. Guides and consulting remain accessible through the footer and hub.
- `/reading` collects Jacob's journal, current reading and listening, and a filterable bookshelf. The Books link in the primary navigation opens this page.
- `/guides`: the complete three-guide library.
- `/guides/[slug]`: static articles from `src/data/guides.ts`.
- `/links`: personal referrals with adjacent benefit disclosures, and a shared home for future labeled affiliate links and paid partnerships. Inventory: `src/data/referrals.ts`. No tracking, forms or embeds.
- `/resources`: tools evidenced by this repository, without affiliate links.
- `/consulting`: the approved $750 USD Monitoring & Alert Health Check, with
  clearly illustrative examples and assessment boundaries. The inquiry CTA opens
  the owner's exact public Upwork profile URL in a new tab; there is no email
  inquiry link, embedded form, booking system or payment integration.
- `/about`: owner-provided professional background and project philosophy, plus
  a Connect section before the biography with verified Facebook creator Page, YouTube, Instagram, TikTok, Twitch, Threads, Goodreads and Substack
  channels, a LinkedIn link and directly visible Guru/Upwork consulting links.
  Service context remains in a native keyboard-accessible details disclosure. The footer retains the `/about#profiles` shortcut; platform links open in a new tab.
  There are no channel embeds, live-status badges, highlight placeholders or
  new visitor/click analytics.

`src/data/profiles.ts` is the shared inventory of owner-confirmed public URLs;
`SocialChannels.astro` preserves seven verified profile cards on About. `CoreChannels.astro` and `DestinationCard.astro` render the shared channel shortcuts on Home and Links. J Sol / Jacob is the public brand; existing routes, article content and favicon are retained. Shared design follows the approved Figma concept: warm paper, green ink, locally hosted DM Sans and Playfair Display, and an optimized editorial still life. Connect has a wider creator-focused panel;
article reading width remains bounded. Motion is limited to hover feedback and
disabled for reduced-motion preferences. No remote fonts or image assets are used.
- `/privacy`: current data-handling explanation and legacy-service caveat.
- Retired research/product URLs: noindex retirement notices with a link to guides.

`PersonalLayout.astro`, `personal.css` and `creator.css` provide the active shell and responsive
styles. No client JavaScript is required. Primary links are visible on mobile. Fonts and the optimized hero image are hosted locally, with no third-party asset requests.
Canonicals, sitemap entries and internal links use extensionless routes, matching
Cloudflare Pages' direct 200 responses; the physical build still contains .html files.
Each guide owns its date-only publication/modification values using the owner's
Pacific calendar dates, links to the author and
other guides, and emits article Open Graph plus BlogPosting JSON-LD metadata.
The resources page links to official documentation for the four existing tools.
The unused StocksWatch shell, AdSense component/library, browser dashboard and
their styles have been removed from the active source tree. The tested NBIS
renderer, data tools and dormant Buttondown integration remain available locally.
Archived pages and tests are preserved in
`archive/stockswatch-retired/` outside the application and active browser suite.

## Build and release

`npm run build` writes build metadata and SEO files, builds static pages, and
removes retired market data, health/settings feeds, downloads and advertising
metadata from the distribution. It performs no live market-data requests.
`verify:dist` checks active routes and excludes retired/private artifacts;
`security:dist` scans for credentials. `freshness:live` checks all twelve reader-facing pages, valid build metadata
and the expected revision, plus the exact public robots and sitemap endpoints. It rejects missing pages,
homepage fallbacks, malformed metadata and a different deployed revision. This is only suitable after
this redesign is deployed. The underlying checker is `check-personal-live.mjs`.
Its SEO helper uses strict namespace-aware XML parsing for complete `urlset > url > loc`
entries. Robots validation checks actual reader and discovery paths for the default
group, Googlebot and Bingbot, merging repeated named groups without inheriting the
wildcard group. Prefix/wildcard/anchor matching uses longest-rule precedence with
Allow winning ties; unrelated crawler and private-path restrictions remain valid.

Run npm test, npm run typecheck, npm run build, npm run verify:dist,
npm run security:dist, npm run policy:dist and npm run test:e2e for release verification.

The owner explicitly approved the workflow transition and publication on October 6,
2026. This revision changes the parent publishing workflow to manual dispatch only;
there are no scheduled or push-triggered deployments and no NBIS data fetch.
Dependency audit, source checks, build, release/security scans and browser checks
run before upload. PR/main-push validation retains legacy JavaScript source checks,
standard-library private-pack Python checks and the Terraform job. The separate
`stocks-radar-legacy-validate.yml` workflow retains hash-locked Python 3.13 research
checks for changes to their source, inputs, dependencies, tests or workflow, plus
manual dispatch. Personal page/style edits avoid the market-data dependency
installation. The obsolete NBIS/AdSense build checklist is replaced
by policy:dist, which rejects ads, analytics, forms, iframes and third-party scripts
and requires noindex on error and retirement pages. Existing secrets and hosting
resources are unchanged. Protected-main review/merge requirements still apply.

## Content rules

Keep three loose themes, with no empty category pages. Use real project history or
clearly illustrative examples; do not invent personal experience, savings, revenue,
endorsements or demand. Review owner-attributed copy before publishing. No publishing
quota, paid-product expansion, analytics or newsletter funnel is required for V1.

Private products, sandbox delivery code and external newsletter/payment accounts
have not been deleted or cancelled. They are not linked from the new interface.
Website retirement does not imply cancellation of external billing or subscriptions.

Goodreads is labeled Books & reviews and points to the owner-confirmed public
profile. This is a profile link; it does not imply written reviews or live syncing.

Substack links to the owner-confirmed Jsol’s Space publication at
https://idolorthoughts.substack.com/. This is a public link only; it does not
embed a signup form, synchronize accounts or publish content.


## November 4 creator navigation

The approved Figma home and links concept is implemented in Astro. Home topic cards lead to the owner-confirmed Substack, Goodreads and Twitch URLs; no empty topic pages or invented posts are created. `/links` groups the core channels, reading/writing, resources, personal referrals and professional work. Upwork and Guru have separate links. Facebook links to the owner-confirmed creator Page at `https://www.facebook.com/profile.php?id=61596047859545`; the personal Facebook profile is intentionally separate. Snapchat is omitted. Footer and mobile navigation retain guides, toolkit, consulting and `/about#profiles` access. The HSA referral benefit stays beside its link; privacy and toolkit copy explain the separation.

The original still life from Figma node 2:30 has been retired from the homepage. Font licenses are retained in `public/fonts`. No security-header changes, tracking or embedded channels were added.

The `/about#profiles` section renders the same `facebookPage` destination used by Home and Links, via the shared DestinationCard, before the preserved seven other channel cards.


## November 10 creator content update

The approved book-vote cover links to verified published videos across the core
four platforms. A curated video shelf and creator-first About copy keep books,
reflections and gaming prominent while preserving engineering and consulting.
The shared layout supplies a branded 1200x630 share image. See CONTENT_UPDATES.md
for provenance and maintenance commands.

One shared visible primary navigation wraps on mobile and exposes Stories,
Watch, Links and About. Replacing the popover avoids same-page overlay dismissal
and focus issues without JavaScript or security-header changes. Anchor targets
remain keyboard-focusable with visible focus indicators. Footer navigation
preserves guides, toolkit, consulting, privacy and /about#profiles.

## Reference shelf (November 12, 2026)
/references collects 19 source-verified books plus the official Huberman Lab / Robert Greene episode. src/data/references.ts holds publisher links. PodcastReference uses a locally hosted credited YouTube thumbnail; no iframe, remote asset loads, tracking or personal draft videos. The page is intentionally a growing collection, not a complete posting history.

## Homepage reading feature (December 18, 2026)

`FeaturedReading.astro` keeps the existing `#book-vote` address. The local portrait
cover and watch label form one link to the verified Short. Astro generates WebP
sizes and CSS frames the cover at 2:1. The earlier poll lives under
`#currently-reading` in a native disclosure. The homepage uses a compact header,
Georgia with system serif fallbacks, DM Sans and an automatic dark palette
scoped to `.creator-home`. The Stories and Watch anchors still work without scripts.

To rotate the feature, update the book, page, verified video and featured ID in
`src/data/videos.mjs` together with the cover import in `FeaturedReading.astro`.
Check the crop at phone and desktop widths. Update the cover and title checks
in the creator and distribution scripts and the related tests for the new selection.
The two links under More from Jacob are curated in `src/pages/index.astro`.

## Reading journal and bookshelf

The journal is public and curated by Jacob. The reader controls change the current view
without saving visitor activity. The site uses native radio groups, disclosures and
book detail popovers. The grid, list and filters share one collection of buttons.

For a new update, keep the previous video in `src/data/videos.mjs` and add the new
verified clip. Add a dated entry to `src/data/reading-journal.ts` using the date the
update appears on the site. A historical entry keeps its own video ID while current
progress follows the featured video. Update the edition and publisher link when
the book changes. The percentage uses the labeled reference edition.

Change the reading and listening pair in `src/data/currently-reading.ts`.
The bookshelf combines these titles with `src/data/references.ts` and removes
duplicates by title. Keep a reference entry for any past selection that should
stay on the shelf.

Use the publisher's front cover for the edition linked from the shelf. Keep the
full image proportions, export a small WebP under `public/images/books/`, and
record the exact title, ISBN and dimensions in `src/data/book-covers.ts`.
The grid, list, book details and featured books share the same local images.
The detail view shows the cover edition's ISBN. A missing thumbnail leaves
the book's title and links available. Update `tests/e2e/reading-journal.spec.ts`
when the journal or inventory changes.
