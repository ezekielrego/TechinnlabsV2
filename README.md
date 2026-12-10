# Techinn Labs

The current Techinn Labs landing-page UI, served at [applications.co.zw](https://applications.co.zw/).

This repository preserves the UI as it is being customized, one approved edit at a time. It includes the mirrored hero, Techinn branding, approved navigation and headline, transparent milky artwork, the Ghost-Nime particle character, and minimal loaders for both hero animations.

## Run locally

Requires **Python 3.10 or newer**. The prebuilt UI and particle data are included; running the site does not require installing Node dependencies or starting a database.

```bash
git clone https://github.com/ezekielrego/techinnlabs.git
cd techinnlabs
python3 server.py
```

Open **http://127.0.0.1:3109/**. Change the bind address or port in the final line of `server.py` if your environment requires a different preview address. Use a reverse proxy for public hosting.

## What is included

| Path | Purpose |
| --- | --- |
| `index.html` | The served landing-page document |
| `hero-mirror.css` | Source of the hero mirroring styles embedded in the HTML |
| `brand/` | Current and previous supplied logos, favicon, responsive header styling, approved copy and navigation layer |
| `ghost/` | Served character bundle, geometry, styling, and animation loaders |
| `ghost-integration/` | Editable TypeScript source and build configuration for the character integration |
| `public-assets/` | Frozen copies of the original public browser assets, including fonts, images, videos, runtime code, Rive files, and WASM |
| `public-assets-manifest.json` | Original URLs, cache keys, content types, sizes, and SHA-256 checksums for the frozen assets |
| `server.py` | Small Python server with static routes and asset lookup |
| `warm.py` | Optional asset preloading tool |
| `export-assets.py` | Generates replacement-asset packs, a numbered preview page, and CSV/JSON manifests |
| `handoffs/` | Downloadable task handoffs prepared during this project |
| `THIRD_PARTY_NOTICES.md` | Asset origins and attribution |

`public-assets/` is deliberately included so a new checkout has the captured rendering assets. Files use their original full URL's SHA-256 as a lookup key; adjacent JSON records identify their path and MIME type. The manifest provides a readable inventory.

The server checks ignored runtime `cache/` first, then the bundled snapshot. A previously unseen original asset can still be fetched from huly.io and cached. Captured local assets require no upstream download. The CSP blocks advertising trackers and external frames; it permits the existing page's required local scripts and optional runtime requests to unpkg.com.

## Current scope

This is the landing-page UI. An application catalogue, published downloads, accounts, payment processing, and GitHub synchronization are not implemented. Primary navigation scrolls to the corresponding existing sections. Those sections will be customized in later steps, and several still contain the original demonstration content.

The original rendered Huly marketing page and browser scripts form the baseline. This is a captured-page customization layer, not Huly's original editable website source or its full application platform. Homepage-only links outside the customized primary navigation may still lead to Huly. No customer account or payment service is connected.

The active icon is preserved unchanged in `brand/logo-new.webp`; its source is recorded in the third-party notices. SVG wrappers fit that supplied image into the header and favicon. `brand/content.js` applies the approved copy after the original components initialize and updates both desktop and mobile navigation.

## Rebuild the hacker animation

Use Node.js 22 and npm:

```bash
cd ghost-integration
npm ci
npm run build
```

This writes the browser bundle to `ghost/ghost.js`. It extracts the renderer and shaders from Ghost-Nime instead of running that source app's full React UI or optional AI dependencies.

The 66,000-point geometry is precomputed in `ghost/particles.bin`, so browsers do not rebuild it from the model. To regenerate it, first start `server.py` in another terminal, then run from `ghost-integration/`:

```bash
./node_modules/.bin/esbuild src/prepare.ts --bundle --platform=node --format=cjs --outfile=prepare.cjs
node prepare.cjs
```

Placement and blending are in `ghost/ghost.css`. The character sits left of the bright line at the headline's level. Rendering pauses out of view or when the document is hidden, limits pixel density, and caps hardware rendering near 30 fps. Reduced motion uses a static pose. Tiny independent loaders fade out when the hero video and character are ready.

## Export files for replacement

The optional export tools use Beautiful Soup and Pillow:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements-tools.txt
.venv/bin/python export-assets.py
```

The export reads the bundled snapshot and any newer runtime cache. It copies asset bytes unchanged into `downloads/`, creates a numbered HTML preview with dimensions, and builds full and images-only ZIPs. Replacement files can be identified by their A### ID or original filename. Responsive variants are listed separately so a source image only needs to be replaced once.

Generated downloads and ZIPs are excluded from Git. Regenerate them with the export command after cloning. To restore the separate handoff download:

```bash
mkdir -p downloads
cp handoffs/dualentry-clone-instructions.md downloads/
```

The bundled source snapshot was captured starting 2026-12-03. Export filenames retain that snapshot date.

## Deployment notes

The existing deployment uses `huly-landing.service` on localhost port 3109, behind the `applications.co.zw` Nginx vhost. Local systemd, TLS, and Nginx configuration files are managed on the server and are not included here. Do not copy deployment assumptions onto another machine without checking its existing services.

The served preview has `noindex, nofollow` headers. The prior site remains available on the original VPS for rollback; this repository does not change it or provision hosting automatically.

## Attribution and licensing

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Third-party assets retain their existing rights and notices. This public repository does not assign a blanket open-source licence to the captured marketing assets or fonts.

## Milky headline

The former hero screenshot position now mounts the `LiquidMilkTypography` component from the user-supplied [Techinnlabs-Milky](https://github.com/ezekielrego/Techinnlabs-Milky) repository. Its transparent lettering, drip simulation, smear interactions, and splash pool are kept in `milky-integration/src/`, with the served bundle and original texture in `milky/`. The isolated React root replaces the visible screenshot after page initialization, using a borderless, transparent artwork footprint back at its lower hero position. The milk dish is offset 80px left of viewport center and nudged 40px upward; its empty left canvas margin is clipped precisely at the dish edge. The old hero caption and scrolling category strip are hidden together. The underlying 3:2 simulation and pointer coordinates remain intact. The old screenshot rim in the beam video is faded out, and there is no rectangular backplate. Procedural blue haze surrounds the artwork, and bright streaks trace the lettering alpha contours and dish outline. The original hero beam remains, without an added connector line. Periodic splash ripples play in the milk pool while the beam is playing and visible. The plain hero heading remains “Discover. Build. Share.” The original four feature cards are restored to their original layout.

The component retains viewport/visibility pausing, responsive canvas sizing, selective touch handling, and reduced-motion rendering. `milky/headline.css` handles responsive hero artwork, light blending, and ivory CTA styling. Rebuild with Node 22 using `cd milky-integration && npm ci && npm run build`. The prebuilt output is included for ordinary Python-only hosting.

`milky-integration/src/lib/milkAura.ts` precomputes the transparent smoke texture, rim light, and closed lettering contours once from the source alpha. Two light highlights travel along these contours and the dish, without a separate connector line. The animation respects visibility/reduced-motion handling and is capped near 30 fps.

The hero's lower boundary is generated by `milky-integration/src/lib/heroCurve.ts`. It measures the rendered milk canvas, projects the pool's actual lower ellipse into the mirrored hero, and extends smooth curves to both viewport edges. The white section is pulled up to that boundary, removing the old straight divider and unused black gap. The calculation updates with responsive artwork sizing and preserves the existing model position.

### Experimental `/dev2` layout

`/dev2` and `/dev2/` serve the captured homepage with an isolated `dev2/design.css` and `dev2/design.js` layer. The main homepage keeps its existing layout. In the experiment Milky occupies the left hero position, its dish boundary lifts the next section, the falling light is hidden/paused, and the hacker replaces the bottom CTA clock. On narrow screens the text stacks above Milky. Both animation entry points select placement by the exact experimental pathname. Nunito is locally hosted under the SIL Open Font License (`dev2/OFL-Nunito.txt`).

Rebuild the existing `milky-integration` / `ghost-integration` packages after source changes. Static styling needs no restart; Python route changes require restarting `huly-landing.service`. Remove the `/dev2` routing/injection to withdraw the experiment without changing the homepage.
