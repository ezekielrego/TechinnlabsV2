# Agent handoff: clone the DualEntry homepage with its original assets

## Objective and scope

Build and serve a faithful, interactive review copy of **https://www.dualentry.com/**. The user wants the original appearance, assets, motion, and responsive behavior first. Preserve the existing DualEntry branding and copy during this phase. Customization comes later, one approved edit at a time.

Work in the terminal and finish with a working preview URL, not a plan or screenshots presented as a website. Screenshots are comparison evidence only. Aim for an identical copy of the captured public homepage. Do not claim “100% identical” without checking desktop, mobile, and interactive states; report any remaining differences precisely.

Only the public homepage and its visible UI are in scope. This is a landing-page capture, not the DualEntry accounting product, a working customer account system, or a functioning sales backend.

**Keep this task isolated.** Inspect the environment and local AGENTS.md first. Use a new directory, Git repository, and unused loopback port. If this is the same VPS as Techinn Labs, preserve the current `applications.co.zw` site and its existing services. Use a separate preview hostname or an explicitly assigned destination. When no public destination is available, start the local preview and then ask only for the missing hostname/access needed to expose it.

## Findings already verified on 2026-12-04

Recheck these against a fresh capture because the source site can change.

- The homepage is Webflow-published HTML. Its root contains `data-wf-domain`, `data-wf-page`, and `data-wf-site` attributes. Preserve the captured values and the original classes, IDs, `data-*` attributes, and DOM ordering required by the runtime.
- The current `data-wf-site` is `66bf861737ab5a556a15c52b`; the page ID is `69b15a78f9d969bfc74a4737`.
- The document contains inline interaction scripts in addition to the external Webflow bundle. Keeping the CSS and omitting those scripts will lose behavior.
- The Webflow script fetched during inspection was only about 4.7 KB: it is a loader. Its dynamically requested chunks are essential assets too.
- The page includes responsive navigation, an announcement rotator, hero media, customer hover/popover content, linked customer-story sliders, scrolling feature/integration rows, video popups, a responsive footer, and FAQ accordions.
- Important selectors include `.section_nav2`, `.banner-v3_wrap`, `.section_hero-v3`, `#heroVideo`, `.hero-v3_customer-wrap`, `.swiper.is-stories-logos`, `.swiper.is-stories`, `.stories_arrow-right`, `.stories_arrow-left`, `.faq-v3_wrap`, and `.video-popup_video`.
- Original custom scripts set hero video speed to 1.7 and defer starting it while checking visibility. Preserve this captured behavior instead of making every video play immediately.
- The customer-story slider is paired with a logo slider. The inspected configuration uses looping, a 15-second autoplay delay, arrow controls, and a desktop breakpoint at 992 px. Preserve the actual captured configuration.
- Some video sources use `data-src` and are activated by IntersectionObserver. Vimeo frames are created when a popup opens and removed when it closes. An initial page request will not discover every dependency.
- Main asset hosts include `cdn.prod.website-files.com`, `d3e54v103j8qbb.cloudfront.net`, `res.cloudinary.com`, and `cdn.jsdelivr.net`. A host appearing in HTML preconnect/DNS-prefetch is not proof that its content is needed for rendering; use actual request evidence.
- The inspected page uses Swiper 12.2.0 and site-hosted TWK Lausanne font files. Capture the precise files referenced by the fresh CSS and HTML; do not substitute fonts or upgrade libraries.

Verified entry points, useful for initial discovery:

```text
https://www.dualentry.com/
https://cdn.prod.website-files.com/66bf861737ab5a556a15c52b/css/dualentry.webflow.shared.0378f1e8c.min.css
https://cdn.prod.website-files.com/66bf861737ab5a556a15c52b/js/webflow.32b63888.b48dba53c2c72f3f.js
https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=66bf861737ab5a556a15c52b
https://cdn.jsdelivr.net/npm/swiper@12.2.0/swiper-bundle.min.css
https://cdn.jsdelivr.net/npm/swiper@12.2.0/swiper-bundle.min.js
```

These are discovery hints, not a complete asset list and not permanent URLs.

## 1. Capture the source before changing it

1. Inspect the machine, available disk/RAM, current services, occupied ports, web-server configuration, and applicable project instructions. Do not reinstall or replace existing services casually.
2. Create an isolated project and an initial Git checkpoint.
3. Save the original HTTP response body to `source/index.original.html`, together with the capture time, final URL, response headers, and SHA-256. Keep this file unchanged.
4. Capture the browser DOM separately after the site initializes. It helps inspect runtime-created elements, but it is not the primary HTML entry point: replaying a mutated DOM with the original initialization scripts can duplicate content and break interactions.
5. Save reference screenshots/video at desktop and mobile widths, plus a network log and a brief interaction inventory. Keep reference captures outside the served page.

A minimal starting command, from the new project directory:

```bash
mkdir -p source evidence public tools
curl --fail --location --compressed \
  --dump-header source/response-headers.txt \
  https://www.dualentry.com/ \
  --output source/index.original.html
sha256sum source/index.original.html > source/index.original.sha256
```

Use the terminal and browser capabilities available in your environment. If necessary, use Playwright with an existing Chromium/Chrome binary. Install missing tooling in an isolated environment, not into unrelated projects. No need to install an accounting application backend.

## 2. Collect original asset bytes and build a manifest

Write a repeatable collector. A one-shot `wget` download is only a starting point.

Collect all referenced and observed render dependencies:

- Images, original SVGs, AVIF/WebP/JPEG/PNG files, posters, logos, favicon, responsive candidates, and CSS background/mask images.
- All font families, weights, and formats actually referenced by the CSS.
- External CSS and JavaScript, runtime-loaded Webflow chunks, and required slider/animation libraries.
- Videos in the original formats, including below-the-fold clips, mobile alternatives, preview clips, and any HLS/DASH playlists plus their segments if actually used.
- Public animation JSON, Rive/WASM/3D assets or similar files only if discovered. Do not assume the source uses them.

Discover URLs from:

- `src`, `srcset`, `href`, `poster`, `data-src`, `data-srcset`, lazy-load attributes, `<source>`, `<picture>`, `<video>`, and inline styles.
- CSS `url(...)`, `@import`, and font declarations, resolved relative to the CSS response URL.
- Inline scripts, public configuration, runtime script loading, fetch/XHR, and browser network observations.
- Interaction states reached by scrolling, hovering, opening menus/popovers, moving sliders, opening/closing videos, and switching to a mobile viewport.

Important collector details:

- Use URL-aware resolution (`urljoin` or equivalent) and a proper `srcset` parser. Cloudinary URLs can contain commas inside transformation parameters, so blindly splitting every comma corrupts URLs.
- Key an asset by its full original URL, including host and query string. Different hosts or query variants must not overwrite each other.
- Preserve the exact response bytes. No recompression, resizing, SVG simplification, generated stand-ins, or screenshot replacements during this stage.
- Use bounded download concurrency, retry transient failures, and log failures. Do not bypass authentication, access controls, or unavailable/private resources.
- Record original URL, redirect/final URL, local URL/path, MIME type, size, SHA-256, referring page/file, and where the asset appears. Include image dimensions when practical.
- Distinguish required assets from optional trackers or integrations. Keep a separate list of intentionally blocked requests instead of claiming “zero failures” while silently ignoring missing render assets.

Keep original captures and served copies separately. For example:

```text
source/                         # immutable HTML and response evidence
public/index.html               # locally served entry point
public/mirror/<host>/<path>      # original assets with URL/query collision handling
public/local/                   # the smallest necessary local glue/shims
assets-manifest.json
interaction-inventory.md
tools/capture.*
tools/collect.*
tools/serve.*
evidence/
README.md
```

## 3. Preserve the Webflow/runtime behavior

Use the original delivered HTML, original CSS, original fonts, original assets, and original browser runtime as the baseline. This is the shortest path to high fidelity.

- Retain the Webflow initialization snippet and required root metadata.
- Preserve inline interaction code, event listeners, execution order, and script attributes such as `defer`, `async`, and `type` unless a specific measured fix requires a change.
- Load jQuery, the Webflow runtime/chunks, Swiper, and dependent inline scripts in the same effective order as the captured source.
- Capture dynamic chunks recursively. A successful response for the small Webflow entry loader does not establish that the runtime is complete.
- Retain original hover effects, scroll-triggered behavior, sticky/theme-changing navigation, paired sliders, timing, easing, marquee motion, lazy media, popups, FAQ transitions, and mobile interactions.
- Do not replace the implementation with a component-library approximation or flatten it into images.
- Do not wrap the entire source site in a remote iframe or use a reverse proxy as the final result. The copied local files must supply the page and its render assets.
- Avoid introducing React/Next.js or another framework just to render this captured page. Use a static document plus the original scripts where possible.
- Do not serialize/reformat the entire document indiscriminately. Keep a deterministic transformation that rewrites resource URLs and only the specific integration behavior that needs isolation. Avoid duplicated `<head>` elements or duplicate initialization scripts.

## 4. Rewrite resource URLs carefully

Implement a deterministic original-URL-to-local-URL map and apply it to the served copy.

1. Rewrite required HTML and CSS resource references, including lazy attributes, posters, responsive candidates, and inline references.
2. Resolve dynamic Webflow chunk public paths. Either mirror a compatible local path layout or patch the narrowly identified loader prefix, then verify every actual chunk request.
3. Inspect any CSS/JS containing absolute URLs and dynamically constructed media URLs. Do not globally replace every occurrence of the company domain: that can break ordinary links, structured data, site identifiers, or runtime string logic.
4. Preserve source originals and log every changed file. Byte-preserving asset verification applies to original copies; document any served CSS/JS whose URL strings require rewriting.
5. Preserve integrity attributes only when the served bytes still match. If a necessary rewrite changes a file, recompute its integrity value or make a narrowly documented adjustment.
6. Keep unrelated destination links as external links to the original site for this homepage-only review. Do not let uncaptured routes masquerade as working local pages.
7. For third-party video embeds that cannot be self-hosted legitimately, retain the original official embedding mechanism where available and clearly list the remaining external dependency. Do not claim those videos work fully offline.

## 5. Isolate real submissions and external integrations

Retain the forms' layout, focus, validation, and error styling for visual comparison. The review copy must not submit demo requests, newsletters, or personal information to DualEntry, HubSpot, Webflow Forms, or other real sales systems.

- Inspect inline handlers and external form integrations; changing the HTML `action` alone is insufficient when JavaScript sends its own request.
- Intercept actual submissions before source handlers execute, and show a small truthful “Preview only — form not connected” response on submission. Do not display the source success state as if a real request was sent.
- Keep login/product links external; do not implement a lookalike login backend or accept credentials.
- Block or remove unrelated advertising/visitor-identification calls. Retain any visible consent UI with local behavior if it appears in the reference state.
- Apply narrowly scoped CSP/network restrictions that preserve essential images, fonts, media, scripts, and legitimate embeds. Do not copy the Techinn/Huly site's CSP verbatim: DualEntry uses different dependencies.
- Document integration exclusions separately from visual differences. This page's Webflow publishing metadata is not authorization to call the real form endpoints.

## 6. Serve it with correct media behavior

Serve the clone on an unused loopback port first, with the original navigation and animations functional. Use the existing web-server stack to expose the assigned preview URL after local checks.

Requirements:

- Correct MIME types for HTML, CSS, JS, SVG, AVIF/WebP, WOFF2, MP4/WebM, playlists/segments, and any other collected formats.
- `HEAD` support and working HTTP byte ranges (`Range`, `206`, `Content-Range`, `Accept-Ranges`) for large video files. Confirm video playback and seeking, not just HTTP 200.
- Secure static-path resolution and readable 404 responses. Do not return `index.html` with HTTP 200 for missing media/chunks.
- Disable long-lived HTML caching while iterating. Set `X-Robots-Tag: noindex, nofollow` for the branded review copy.
- Appropriate local font/CORS behavior if more than one local origin is used; ideally serve render assets on the same origin.
- A persistent service or the environment's normal hosting process, startup/restart instructions, and a rollback path if a proxy config changes.
- Test the web-server configuration before reloading it. Keep a backup of the affected vhost. Do not edit unrelated hosted applications.

Use a separate preview hostname when one is authorized. Do not invent DNS records, change unrelated certificates, publish over the existing Techinn homepage, or claim a public URL works when you only started localhost.

## 7. Compare visuals and exercise every interaction

Use the same viewport, device scale, browser family, font-loading state, and elapsed animation time on source and clone. Capture desktop at roughly 1440 px, a medium/tablet width, and mobile around 390 px, plus the actual breakpoints found in the styles.

For deterministic comparisons, match consent state, locale/timezone, and responsive/A-B variant. The inspected page contains a mobile-only experimentation script, so a mobile screenshot can legitimately vary between sessions. Record which source variant you reproduced instead of guessing at inconsistent captures.

Check at least:

- Initial viewport: header, logo, hero layout, typography, poster/video framing, buttons, and load sequence.
- Desktop mega menus, hover/focus behavior, and mobile menu open/close state.
- Announcement rotation, customer popovers, both linked story sliders, arrows, autoplay, and slide selection.
- All below-the-fold sections, decorative motion, marquee direction/speed, responsive artwork, and lazy videos.
- Video popup open/play/close; closing must stop audio and dispose/pause the frame as the source does.
- All FAQ items and mobile footer disclosures.
- Form focus/validation, with real submissions blocked and no fake success.
- Internal anchors, external links, keyboard access, and absence of horizontal overflow.
- Font identity/weights, line breaks, spacing, border radii, colors, shadows, and animation timing.

Keep screenshots as evidence, not the rendered UI. Use visual diffs/side-by-side comparison for representative stable states and explain every material mismatch. Do not “fix” comparisons by hiding sections, removing motion, substituting imagery, or silently changing the reference viewport.

Then reload the local page in a fresh browser session with original rendering CDN hosts blocked. The homepage, local images/fonts, and copied interactions should still work. List legitimate external embeds separately. If this reveals missing assets, collect and map them before declaring the capture complete.

## 8. Required deliverables and completion standard

Deliver all of the following:

1. A working served review URL, and a command to run the copy locally.
2. The preserved HTML snapshot and original asset files.
3. A repeatable capture/collection/rewrite process, URL manifest, and download-error/exclusion log.
4. The interactive page with original branding and content, ready for later customization.
5. Desktop/mobile evidence, an interaction checklist with results, and a precise remaining-differences list.
6. README with folder structure, service/port, deployment and rollback instructions, capture date, remaining external dependencies, and integration exclusions.
7. A downloadable archive of the page's collected assets and a numbered preview/manifest to support later replacement work.
8. A Git checkpoint of the completed implementation. Do not commit credentials, dependency folders, or private browser session data.

Do the authorized work through to a reviewable result. Ask only for a genuinely missing deployment destination, access permission, or unavailable source dependency that prevents the next necessary action. Never claim that a public-page capture reveals private source code or backend functionality. Keep existing attribution; public availability does not establish an open-source licence for the marketing assets.

### Reference sources

- [DualEntry homepage](https://www.dualentry.com/) — HTML, styles, assets, and runtime inspected on 2026-12-04.
- [Captured Webflow stylesheet entry point](https://cdn.prod.website-files.com/66bf861737ab5a556a15c52b/css/dualentry.webflow.shared.0378f1e8c.min.css).
- [Captured Webflow runtime entry point](https://cdn.prod.website-files.com/66bf861737ab5a556a15c52b/js/webflow.32b63888.b48dba53c2c72f3f.js).

Refresh the discovery against the live source before implementation. This document is the handoff; it is not itself the cloned website.
