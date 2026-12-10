# Agent handoff: original-asset visual reproduction of the MWOS upcoming page

Target: https://betting.co.zw/sportsbook/upcoming

Prepared: 2026-12-06

## Read this first: access is currently blocked

The source was actually checked from the applications.co.zw server using Chrome through Playwright, at desktop (1440 × 1000) and mobile (390 × 844) viewport sizes. A separate direct HTTP request was also attempted.

Observed results:

- The document returned HTTP **403**.
- Browser title: **Moors**.
- The displayed message stated that access is restricted in the visitor's country.
- No sportsbook interface or login form was reached.
- The browser fetched a Cloudflare challenge script, but this is not the sportsbook application JavaScript.
- No application CSS, fonts, odds interface, logos, application bundles, or complete dependency graph could be verified from this response.
- A web text reader returned public promotional text associated with the URL. This is not evidence that the interactive application or its assets are accessible.
- Login was not attempted. Credentials are intentionally absent from this document.

**Current asset completeness: unverified. Current visual/interactivity parity: unverified.** Do not describe the restricted page or the challenge script as a successful capture.

Continue only from a device/location where the source is ordinarily accessible, or from source files supplied by the site owner. Do not circumvent country restrictions, authentication controls, or anti-bot challenges. If the restriction persists, report it and stop source-dependent work. A login does not resolve a country restriction.

## Objective and limits

Create a faithful, responsive, original-asset **visual review version** of this specific page. Use its HTML structure, styles, fonts, icons, imagery and permitted presentation scripts wherever those are available. Screenshots are validation references, never the implementation.

“100%” is the desired fidelity target, not a result to claim in advance. Establish a captured reference state and report precisely which layouts and interactions match it. Changing event schedules and prices make permanent pixel identity with a live service impossible.

This handoff covers visual presentation and neutral navigation: menus, responsive layout, scrolling, tabs, accordions, loading/empty/error states, and accessibility. It does not cover creating or connecting a functional gambling service, wagering transactions, deposits, withdrawals, account credentials, or payment flows. Any such controls visible in the reference must remain inert in the review version, with the preview identified as non-transactional. Do not forward them to production.

## 1. Isolate the project

1. Read applicable AGENTS.md instructions and inspect the existing environment.
2. Create a separate directory and version-control checkpoint. Do not overwrite another site.
3. Inspect occupied ports, services and reverse-proxy routes before choosing an unused loopback port.
4. Preserve applications.co.zw, its homepage, `/dev2`, and their assets and services.
5. Do not assume a deployment hostname or route. Build the local preview first, then use an explicitly assigned destination.
6. Keep capture evidence and private session material outside any public directory.

Suggested structure:

```text
project/
  source/                 # untouched response HTML and permitted source files
  evidence/               # reference images, viewport/state notes; not served
  assets/                 # original public asset bytes
  manifest/assets.json    # provenance, hashes, local URL mapping
  preview/                # local presentation implementation
  fixtures/               # clearly labeled non-live display data, if authorized
  tools/                  # repeatable collection and verification scripts
  README.md
  PARITY.md
  THIRD_PARTY_NOTICES.md
```

Never place credentials, cookies, authorization headers, browser storage-state files, account data, or session-bearing URLs in Git, downloadable handoffs, or the public preview. Do not collect authenticated HAR files indiscriminately.

## 2. Establish access before collecting anything

Open the exact target in a regular browser. Record the timestamp, final URL, HTTP status, document title and viewport. Confirm the actual upcoming page is visible, rather than a loading shell, country restriction or challenge page.

If public access works, stay logged out. Do not use credentials simply because they were supplied. If meaningful UI is account-only, obtain an owner-provided sanitized reference/export rather than publishing session-bound material. Record that portion as unavailable until supplied.

Save the original document response separately from the rendered DOM. The DOM is evidence of runtime layout; blindly replaying it with the original initialization code can duplicate elements or break hydration.

## 3. Discover the real dependency graph

Do not infer the framework or invent asset URLs. Inspect what the accessible page actually delivers:

- Initial HTML, embedded application state and module preload declarations.
- All external and inline stylesheets, CSS imports and every CSS `url(...)` dependency.
- Fonts and their exact weights/styles; icon fonts and SVG sprites.
- Images, `srcset` alternatives, lazy sources, inline SVGs and CSS backgrounds.
- JavaScript entry points, module imports, dynamically loaded chunks and workers.
- WASM, animation files, textures or media only if observed.
- Frames and third-party widgets, distinguishing display dependencies from external services.

Visit the page at desktop and mobile widths. Scroll it, open neutral navigation menus and expand display-only accordions to reveal lazy dependencies. Capture before/after states. Do not exercise wagering or payment controls.

For each resource, distinguish static presentation assets from API requests, tracking, authentication, payment services and live data streams. A browser bundle is not the server source code. Capturing it does not reproduce databases, account services or live data infrastructure.

## 4. Preserve original bytes and provenance

For each permitted public static asset, record:

```json
{
  "sourceUrl": "the actual observed public asset URL",
  "localPath": "assets/content-hash.ext",
  "contentType": "the observed MIME type",
  "status": 200,
  "bytes": 12345,
  "sha256": "computed from the saved bytes",
  "capturedAt": "UTC timestamp",
  "discoveredFrom": "document, stylesheet, script or interaction state",
  "rightsStatus": "documented license, owner permission, or unresolved"
}
```

The numbers above illustrate the schema only; they are not findings about this site.

Preserve original bytes before optimizing, converting or renaming files. Preserve URL query distinctions where they select different content. Deduplicate by content hash, not filename alone. Detect HTML error pages returned under image or JavaScript URLs. Record failed fetches instead of silently substituting placeholders.

Public availability does not establish a redistribution license. Retain notices and record permission/licensing status before publishing original third-party assets. Cloudflare challenge scripts are infrastructure, not assets to embed in the preview.

## 5. Build an isolated presentation preview

Choose the implementation only after inspecting the real application:

- If the original document and runtime can operate as a self-contained presentation, preserve the original DOM order, selectors, data attributes, stylesheet order and required initialization sequence.
- If application bundles require production accounts, live services or transactional initialization, rebuild the display layer around the original permitted visual assets instead. Document this difference rather than silently proxying production.
- Never replay captured account tokens or connect the preview to production transaction endpoints.
- Use fixed, explicitly non-live display fixtures only where needed and authorized. Do not imply that captured schedules, prices or balances are current.
- Keep visual adjustments separate from the untouched source snapshot.

Rewrite local dependencies with a manifest-backed mapping. Check root-relative URLs, CSS-relative paths, imports, lazy-loaded chunks, `srcset`, workers and frame URLs. Do not perform unrestricted string replacements across minified code.

Serve correct MIME types. Keep immutable asset caching separate from HTML caching. If assets are missing, return a clear local error instead of fetching arbitrary production URLs on demand.

Do not implement an unrestricted open proxy. A reverse proxy alone is not a self-contained clone.

## 6. Match layout and presentation behavior

Inventory what is actually visible once access is available. The following are checkpoints to inspect, not claims about the inaccessible page:

- Header, logo, menus and any fixed/sticky navigation.
- Main content columns, rails, cards or rows, gutters and max-width rules.
- Typography: exact family, weight, size, line-height, tracking and truncation.
- Backgrounds, borders, shadows, radii, icons and interactive focus styles.
- Upcoming-page filtering and display tabs, only as local non-transactional presentation.
- Desktop versus mobile ordering, overflow, drawers and sticky bottom elements.
- Skeletons, empty states, loading errors and content transitions.

Implement visible behavior with real HTML/CSS/JavaScript. Preserve keyboard access, logical focus order and reduced-motion behavior. No giant screenshot backgrounds or screenshots covering incomplete sections.

Do not replace an unavailable original font with a vaguely similar font and call it identical. Record substitutions and unresolved dependencies in PARITY.md.

## 7. Validate honestly

Compare reference and preview using identical viewport, device scale, fonts, content state, scroll position and animation timing. Check at least 1440 × 1000, 1280 × 800, 768 × 1024, 390 × 844 and 360 × 800 where references are available.

Use screenshot overlays/diffs to locate mismatches, plus direct DOM geometry checks. Keep screenshots as evidence only. A matching screenshot does not prove interaction parity.

Verify:

- No missing static resources or unexpected external application requests.
- No console exceptions or failed initialization/hydration.
- Menus, navigation, display tabs and accordions work by mouse and keyboard.
- No horizontal overflow or overlapping content at narrow widths.
- Correct refresh/deep-link behavior on the local upcoming route.
- Loading, empty and error states are intentional.
- No credentials, account/session information or transaction handlers are exposed.
- The existing hosted sites remain unchanged.

Maintain a parity table with columns: reference state, viewport, layout result, behavior result, remaining difference, evidence. Never fill unavailable rows with “passed.”

## 8. Deliverables and completion standard

Deliver a runnable isolated preview, start/build instructions, asset manifest, provenance/license notes, captured-reference timestamp, validation evidence and PARITY.md. Provide a preview URL only after checking it loads from the intended client environment.

Explicitly identify:

1. Which source states were accessible and captured.
2. Which original assets and presentation scripts were retained.
3. Which display interactions were reconstructed locally.
4. Which areas are unavailable or deliberately non-transactional.
5. Every remaining visual difference.

For the current inspection, the correct status is **blocked before the actual page; application assets not captured or verified**. The next prerequisite is ordinary permitted access to the page or an owner-supplied source/asset export. Do not promise complete capture until the manifest and state inventory prove it.
