# PricePro Maumee — Project Memory

> This file is read by every Claude (Cowork, Claude Code, Codex, any future
> agent) opening this project. Keep it current. If you change something
> material, update the relevant section. Treat it as the project's brain.

## What this is

The marketing + inventory site for **Price Pro Maumee** — an
independently-owned **pre-owned** car dealership at 1671 Toll Gate Dr,
Maumee, OH. Sister store to **Price Pro Ford** in Whitehouse (separate
repo: `github.com/hhage-pro/priceproford`). Maumee is multi-make used;
Ford is new + certified pre-owned Ford-only.

This repo is the public-facing site. Behind it eventually sits a CRM /
DMS feed for live inventory; today the inventory is hand-rolled in
`src/data/vehicles.ts`.

## Brand thesis (don't drift from this)

- **Aesthetic:** Tesla / Carvana / CarMax hybrid. Clean, confident,
  premium. Lots of whitespace, minimal chrome, deliberate type scale.
  Avoid every dealer-website cliché (popups, urgency banners, jiggling
  CTAs, exploding confetti, auto-play sound, etc.).
- **Positioning:** "No-haggle pricing. Every imperfection documented.
  A handshake you can trust." The transparency angle is the moat —
  the operational discipline behind it (photographing every flaw,
  publishing the inspection record) is what competitors can't fake.
- **Headline copy:** the landing hero says "Protect Your Wallet."
  Don't put "PRICEPRO —" in front of it. Don't add tagline subtitles
  on top of the existing one ("No-haggle pricing. Every imperfection
  documented. A handshake you can trust.").
- **Brand red:** `oklch(0.55 0.22 27)`. Token name throughout the
  codebase is `pricepro-red` (CSS var + Tailwind class). Replaces what
  was originally `carvana-teal` in the Ford codebase.
- **Logo wordmark in header/footer:** PricePro tag-style logo + thin
  vertical hairline + uppercase "MAUMEE" tag.

## Tech stack

- **TanStack Start** + **TanStack Router** (file-based routes under
  `src/routes/`). React 19. TypeScript strict.
- **Tailwind v4** with shadcn/ui (Radix primitives) for components.
- **Framer Motion** for all animation (no GSAP, no Anime.js — keep one
  motion library).
- **Build:** Vite. **Dev:** Vite dev server (`npm run dev`).
- **Production:** Cloudflare Workers via Wrangler. The `dist/server/`
  is the worker; `dist/client/` is static assets.
- **Lockfiles:** both `package-lock.json` and `bun.lockb` are present.
  Either package manager is fine; npm is the default in CI.

## Repo / file map

```
.
├── CLAUDE.md                  ← this file
├── start.command              ← double-click to run npm run dev (macOS)
├── push.command               ← double-click to git push to origin
├── force-push.command         ← when origin needs to be overwritten
├── package.json
├── vite.config.ts
├── wrangler.jsonc             ← Cloudflare Workers config
└── src/
    ├── routes/                ← TanStack file routes
    │   ├── __root.tsx         ← LayoutGroup + ScrollProgress + meta
    │   ├── index.tsx          ← Landing (hero, body types, deals, etc.)
    │   ├── inventory.tsx      ← All vehicles
    │   ├── pre-owned.tsx      ← Mirror of /inventory (everything is used)
    │   ├── specials.tsx       ← Weekly markdown grid
    │   ├── finance.tsx        ← Pre-qual + estimator + FAQ
    │   ├── service.tsx        ← Reconditioning process (NOT post-sale service)
    │   ├── about.tsx          ← Brand story + sister store callout
    │   └── vehicle.$id.tsx    ← VDP — gallery, specs, condition photos,
    │                            estimator, schedule modals, related cards
    ├── components/
    │   ├── Header.tsx         ← Logo crossfades light/dark on scroll
    │   ├── Footer.tsx         ← Always dark; sister-store cross-link
    │   ├── VehicleCard.tsx    ← Card w/ cursor sheen + transparency chip
    │   ├── ScheduleModal.tsx  ← Shared modal: "test-drive" | "video-walkthrough"
    │   ├── PaymentEstimator.tsx ← Credit tier presets + APR slider + amortization
    │   ├── MagneticButton.tsx ← Available but currently unused (see "Don't reintroduce")
    │   ├── SearchBar.tsx      ← Top-of-hero make/body/price selectors
    │   ├── ShowcaseCarousel.tsx ← Landing crossfade carousel
    │   ├── CustomerStories.tsx
    │   └── ui/                ← shadcn components (Button, Slider, etc.)
    ├── data/
    │   ├── dealership.ts      ← SINGLE SOURCE for hours/phone/address.
    │   │                        Edit here, every page updates.
    │   └── vehicles.ts        ← Inventory + flaw photos. See "Data shapes".
    └── assets/
        ├── pricepro-logo-light.png   ← black "Price" text, white bg-friendly
        ├── pricepro-logo-dark.png    ← white "Price" text, dark bg-friendly,
        │                               all-keyframe scrubbable
        ├── maumee-hero.mp4            ← landing hero (looping autoplay)
        ├── maumee-hero-poster.jpg     ← first-paint poster for the video
        └── vehicles/                  ← real photos (Honda Accord, RAV4 TRD,
                                          Grand Cherokee 4xe). The rest still
                                          use placeholders from /assets root.
```

## Data shapes (the contracts)

### `src/data/dealership.ts`

Two exports: `dealership` (Maumee) and `sisterLocation` (Ford). Edit the
phone, hours, address, social URLs here. Every page reads from these.

### `src/data/vehicles.ts`

`Vehicle` type:
- `id`, `name`, `year`, `vin`, `stock`
- `image` + `gallery: string[]` (image paths)
- `marketPrice` + `ourPrice` + optional `leasePrice`
- `bodyStyle`, `transmission`, `drivetrain`, `engine`, `exterior`,
  `interior`, `mpg`, `mileage` (used only)
- `condition: "Excellent" | "Very Good" | "Good"`
- `flaws: VehicleFlaw[]` where each flaw has
  `{ area, description, severity: "minor" | "moderate", photo?: string }`
- `features: string[]`

When the team starts photographing actual imperfections, drop close-up
photos in `src/assets/vehicles/` and reference them as the `photo` field.

## Design system

### Colors (CSS variables in `src/styles.css`)

- `--pricepro-red`: brand red, `oklch(0.55 0.22 27)`
- `--pricepro-red-foreground`: white, used for text on red backgrounds
- `--background`, `--foreground`, `--card`, `--surface`, etc.: shadcn defaults
- Tailwind classes: `bg-pricepro-red`, `text-pricepro-red`,
  `border-pricepro-red`, etc.

### Button variants (`src/components/ui/button.tsx`)

- `variant="brand"` — solid red CTA (primary action)
- `variant="brandOutline"` — red outline (secondary)
- `variant="default"`, `"outline"`, `"ghost"`, `"destructive"`, `"link"`,
  `"secondary"` — shadcn defaults

### Pricing labels on the VDP

The VDP sidebar labels are **"Retail Market Price"** (struck through)
and **"PricePro Markdown Price"** (the active price). Don't rename
these — they're brand language.

## Animation rules

What's currently in place and intentional:

- **Hero (`routes/index.tsx`):** looping muted autoplay video, scroll-
  linked vertical drift + opacity fade as user scrolls past, split-letter
  staggered reveal on the headline (`SplitHeadline` component inline in
  `index.tsx`).
- **VehicleCard:** cursor-tracked specular sheen on hover (a radial
  gradient that follows the cursor and only shows while hovering).
  Static otherwise — no tilt.
- **ScrollProgress:** thin red bar at top of every page tracking
  `scrollYProgress` (in `__root.tsx`).
- **Shared-element transition:** `motion.img` with `layoutId={
  `vehicle-img-${id}`}` on both `VehicleCard` and the VDP hero. Wrapped
  in `LayoutGroup` at the root. Card image morphs into the VDP hero
  position when navigating from `/inventory` → `/vehicle/$id`.
- **VDP sticky mini-header**, count-up animation on the savings figure,
  imperfection photo grid with click-to-zoom lightbox.
- All animation must respect `prefers-reduced-motion` — use Framer's
  `useReducedMotion()` hook and short-circuit accordingly.

### Don't reintroduce

These were tried and explicitly removed by the user. Don't re-add
without asking:

- 3D tilt on `VehicleCard` (rotateX / rotateY mouse-tracking).
- Magnetic-button effect on Schedule Test Drive / Video Walkthrough CTAs.
- Mouse-follow parallax on the hero text.
- Mouse-follow parallax on the hero video.
- The little animated mouse-shape scroll-cue indicator at bottom of hero.

## Deployment

### Production: Cloudflare Workers via Wrangler

```bash
cd dist/server
wrangler deploy
```

Wrangler auth via `wrangler login` once. Custom domain `pricepro.co`
routed in the Cloudflare dashboard under Workers & Pages → the deployed
worker → Settings → Custom Domains.

### Hard rule: 25 MiB asset cap

Cloudflare Workers caps **per-asset** size at **25 MiB**. Every file in
`dist/client/assets/` must be under that. Build will succeed locally
but `wrangler deploy` will reject the deploy.

Largest current assets to watch:
- `transformation-scrub-*.mp4` (scroll-driven scrub video)
- `featured-bg-*.mp4` (autoplay loop)
- `maumee-hero-*.mp4` (autoplay loop)

If you add a video, transcode it before bundling.

### Hard rule: scrub videos must be all-keyframe

Any video that's driven by scroll position (the "transformation-scrub"
on the landing page) needs **every frame to be a keyframe** so the
browser can seek to any frame instantly. Without this, the playback
jumps frame-by-frame in jerky chunks.

ffmpeg recipe:

```bash
ffmpeg -y -threads 1 -i input.mp4 \
  -vf "scale=854:-2" \
  -c:v libx264 -preset ultrafast -crf 28 \
  -x264-params "keyint=1:min-keyint=1:scenecut=0" \
  -movflags +faststart \
  -an output.mp4
```

Resolution can drop to 854×480 because it's typically displayed scaled.
The all-keyframe encoding is what matters. Verify with:
```bash
ffprobe -v error -select_streams v:0 \
  -show_entries frame=pict_type -of csv=p=0 file.mp4 | grep -c "^I$"
```
Should equal the total frame count.

Autoplay loops (`featured-bg`, `maumee-hero`) **don't** need all-keyframe
— they only play forward.

## Local development

```bash
npm install
npm run dev          # Vite, default port 5173 — fall-through if busy
npm run build        # production bundle
npm run lint
```

Or just double-click `start.command` from Finder. It checks for Node,
runs `npm install` on first run, starts the dev server, polls the port,
and opens the browser.

If port 5173 is taken (e.g. another Vite project running), Vite picks
the next free port and prints it in the terminal output. The launcher
auto-detects this via log scraping.

## Recent state of the world (as of 2026-04-28)

- Six vehicles seeded in `src/data/vehicles.ts`. Three have real photos
  (Honda Accord Sport, Toyota RAV4 TRD Off-Road, Jeep Grand Cherokee 4xe);
  the rest reuse placeholder Ford hero images from `/assets/`.
- Imperfection photos are still placeholder thumbnails. Real ones go in
  `src/assets/vehicles/<vehicle-id>/<area>.jpg` (or wherever — no convention
  enforced yet).
- Schedule modals (test drive + video walkthrough) capture name/email/phone
  + preferred time but have **no real backend**. Submit shows a success
  state and closes the modal. When wiring real submissions, hit a webhook
  that posts to the BDC's CRM.
- PaymentEstimator credit-tier APRs (6.5 / 8.5 / 12 / 17%) are reasonable
  mid-2026 estimates but **must be verified by the finance manager before
  launch**. They're at the top of `src/components/PaymentEstimator.tsx`.
- Sister store ("Price Pro Ford" in Whitehouse) is cross-linked from
  the footer and the about page. Repo: `github.com/hhage-pro/priceproford`.

## Sister project (Ford site)

Lives at `github.com/hhage-pro/priceproford`. Same architecture, but:
- Single-make Ford only inventory
- Brand color is teal (kept the original `carvana-teal` token name and
  value — that codebase wasn't renamed when Maumee forked)
- Has its own `dealership.ts` with Whitehouse address/hours
- Footer points back to Maumee as the sister store

Major features were built in Maumee first (logo crossfade, scrub video,
PaymentEstimator). Backporting to Ford hasn't happened yet — when it
does, port the components verbatim, just keep the Ford codebase's color
token name (`carvana-teal`) so we don't have to rename the entire
codebase again.

## Open items / TODO

In rough priority:

1. **Real photos for the remaining vehicles** (F-150 Lariat new, F-150
   XLT used, Subaru Outback). Drop into `src/assets/vehicles/`,
   wire up imports in `vehicles.ts`.
2. **Real imperfection photos** — close-ups of every flaw with consistent
   framing. Replace the placeholder `photo` references in `vehicles.ts`.
3. **Backend for ScheduleModal** — webhook to the BDC's CRM when someone
   submits a test drive or video walkthrough request. Probably a
   Cloudflare Worker route.
4. **Verify PaymentEstimator APRs** with the finance manager.
5. **Verify dealership hours** in `data/dealership.ts` against what the
   GM publishes.
6. **Live inventory feed** (eventually) — replace the static `vehicles.ts`
   with a fetch from a DMS export. The component contracts shouldn't change.
7. **Filters on `/inventory` and `/pre-owned`** (make / body / price).
   The SearchBar exists but doesn't filter the grid yet.
8. **Backport the Maumee improvements to Ford.**

## Working with this repo via Claude Code

- The user runs both Cowork (this conversation history is in Cowork) and
  Claude Code interchangeably. They share the filesystem, not memory.
  This file is the bridge.
- When making material changes, update the relevant section here. Don't
  let CLAUDE.md drift from reality — silent drift is worse than not
  having one.
- When committing: this project uses a single `main` branch on
  `github.com/hhage-pro/pricepromaumee`. Push directly. No PRs required
  yet.
- Build verification before committing big changes: `npm run build` and
  `npx tsc --noEmit`. Both should pass clean.

## Working with this repo via Cowork

- Cowork's session storage is at
  `~/Library/Application Support/Claude/local-agent-mode-sessions/...`
  but the canonical project lives at `~/Desktop/pricepromaumee-main/`.
  Treat Desktop as the source of truth.
- Cowork can launch the dev server via `start.command`, push to GitHub
  via `push.command` / `force-push.command`, and edit files directly.

## Contact / context

- **Owner:** Hadi Hage (`hhage@pricepro.co`)
- **GitHub:** `hhage-pro`
- **Collaborator:** Wassim (TBD username; will help build out features
  and back-end integration)
- **Production domain:** `pricepro.co`
- **Phone (Maumee):** (419) 794-5060
- **Phone (Ford / Whitehouse, sister):** (419) 557-4240
