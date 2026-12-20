# 01 · Design system

Status: done

<!-- review → approved → done, or dropped. Only the user approves. -->

**Request:** "Build the design system exactly as shown in the attached image. Turn every color, font-size, and glow into theme tokens and every element into a reusable components with its states. Then add a page that show them all. In development only, so we can compare it with the image on desktop and phone @admuse-assets/prompt-assets/admuse-design-system.png"

## Goal

The app has AdMuse's look as theme tokens and reusable components. `/design-system` (development only) shows the board from the image, then every component in every state, at desktop and phone widths.

## Out of scope

Real screens, auth, data, routing for Studio/Pricing, dark mode, a component library or Storybook.

## Decisions

- Display face Chakra Petch (user's answer): it matches the drawn headings; the specimen text says "Chakra Petch", not "Space Grotesk". Body Inter. Both via `next/font/google`.
- Photos are cropped from the design image (user's answer) into `src/app/design-system/_assets/`: hero, avatar, perfume, lily, fabric. Placeholders, slightly soft on high-density screens.
- Colors use the hex values written in the image, not sampled pixels (the render drifts).
- Type tokens carry the written values (H1 48/700, H2 24/600, body 16/400). The image draws the H1 specimen at about 32 px, so the board uses a smaller `specimen` size to match; the states section shows true sizes.
- "240 CREDITS" and the other labels are specimen text passed as props. Nothing reads data.
- States are forced on the page with `data-state="hover|focus|pressed"`, through custom variants that also match the real pseudo-class, so the page shows the same CSS users get.
- Code lives under `src/` (the repo's layout): `src/components/ui/`, `src/app/globals.css`.
- New dependency: `lucide-react` (the icon library AGENTS.md names).
- Tailwind's default colors, fonts, sizes, radii, shadows and blurs are reset. So the create-next-app home page is replaced by a small token-styled placeholder.
- Add the `typecheck` script.

## Context

Read: the design image (1448×1086), `src/app/*`, `next.config.ts` (Cache Components, React Compiler), `package.json`, bundled Next docs (`getting-started/fonts.md`, `functions/not-found.md`). Next 16.5.1, React 19.3.1, Tailwind 4.3.3. No earlier plans exist in the repo.

## Design

- **Principle:** one source of truth for every visual value: a component names a token, never a raw value.
- **Data:** none.
- **Flow:** `GET /design-system` → `notFound()` when `NODE_ENV === "production"` (runs at prerender, so a real 404) → static page. No network calls.
- **Invariants:** none touched (no user data, credits or images from the provider). `/design-system` existing only in development is a product limit in AGENTS.md.
- **Failure modes:** none at runtime.
- **Trade-offs:** own small components on tokens, rather than shadcn/ui. shadcn gives more states for free but brings its own tokens and look, which fights "exactly as shown".

### Tokens (`globals.css`, `@theme`)

| Kind | Tokens |
|---|---|
| Color | `cream #FAF6ED`, `ink #0B0F1A`, `mint #CDEFE4`, `teal #6ECFC0`, `yellow #FFD45C`, `black #000`, `teal-bright #00C3B6` (logo, bolt, glows), `mint-soft #DFEFE3` (ghost), `sand #EDECE2` (free, credits), `line` (ink 70%, panels), `line-soft` (ink 18%, chips), `muted` (ink 65%), `danger #C0392B` (errors; not in image) |
| Font | `display` Chakra Petch, `sans` Inter |
| Size | `hero` 80/0.95, `h1` 48, `h2` 24, `specimen` 32, `title` 22, `aa` 120, `body` 16, `ui` 15, `label` 14, `caption` 12, `micro` 11 |
| Tracking | `caps` 0.04em, `wide` 0.12em, `wider` 0.22em (hero subtitle) |
| Radius | `check` 4, `tile` 12, `field` 14, `card` 16, `panel` 18, `pill` full |
| Glow | `glow-teal`, `glow-mint` shadows; `streak` and `rule` teal gradients; `blur-glow` |
| Spacing | Tailwind's 4 px base; the board uses the 8/16/24/32/48 steps |

### Layout at 1440 px (design coordinates, centred, about 24 px margins)

1. **Header**, rounded bordered bar 75 px high: logo (teal dot and two leaves) + "AdMuse"; centre "STUDIO" (box icon) and "PRICING" (tag icon, black active pill); right credits pill, round bell button, avatar with chevron.
2. **Hero**, about 270 px, corner brackets at four corners: "DESIGN / SYSTEM" at `hero` size, spaced subtitle "THE VISUAL LANGUAGE OF ADMUSE", two blurred teal diagonal streaks, faint circle and diagonal line behind; photo 445×247 rounded; list COMPONENTS, TOKENS, PATTERNS, GUIDELINES with a short teal rule; vertical barcode.
3. **Row 1** (panels, columns 575 / 796, gap 20): *Color palette*: five 94×80 swatches with name and hex. *Typography*: big "Aa" | Space-Grotesk-slot and Inter descriptions | H1, H2, Body specimens with size/weight.
4. **Row 2** (4 panels: 389 / 308 / 316 / 318): *Buttons* 2×3: Primary (black, sparkles), Action (yellow, zap), Secondary, Export (download), Ghost (mint), Add (plus). *Pills/tags*: Pro (mint, zap), Free (sand), New (outline); AI Enhanced (teal dot), Generated (box); 1:1 selected, 4:5, 16:9. *Form elements*: email field (mail), password field (lock, dots, eye), checked "Remember me". *Cards*: "Generate Ad" card (mint icon tile, title, text, round arrow).
5. **Row 3** (4 panels: 399 / 279 / 328 / 324): *Image styles*: three 131×136 rounded tiles. *Navigation*: Home (yellow, active), Plan & Billing, Preferences, Sign Out, outlined pills with icons. *Other elements*: square icon buttons upload, download, pencil, trash, heart; divider; corner brackets; barcode. *Spacing (8pt system)*: mint squares 8–48 drawn at 18, 28, 39, 52, 75 px as in the image, labelled.

### Phone (390 px) and tablet choices

One column below `md`, two from `md`, the image's grid from `xl`. Header: logo and account on row 1, nav pills and credits on row 2. Hero: title (`hero` scales down), photo full width, list in a row, barcode and streaks reduced. Typography stacks. Swatches wrap to 3 per row. Buttons stay 2 columns. No horizontal scroll.

### Components and states

| Component | States |
|---|---|
| `Button` (primary, action, secondary, ghost; icon) | default, hover, focus, pressed, disabled, loading |
| `IconButton` (square, round) | default, hover, focus, pressed, disabled |
| `Badge` (pro, free, new, dot, icon) | static |
| `ChoicePill` | default, selected, hover, focus, disabled |
| `TextField`, `PasswordField` | default, hover, focus, filled, error, disabled; shown/hidden |
| `Checkbox` | unchecked, checked, focus, disabled |
| `ActionCard` | default, hover, focus, pressed, disabled |
| `NavPill`, `NavItem` | default, active, hover, focus |
| `CreditsPill` | default, empty |
| `AccountButton` (avatar, chevron) | default, hover, focus, open |
| `Panel`, `Logo`, `Barcode`, `CornerBrackets`, `Divider`, `GlowStreak`, `ImageTile` | static |

Shared focus and disabled styles in `ui/styles.ts`. Only `PasswordField` needs to be a client component.

## Cost

No generations, no Cloudinary credits.

## Steps

- [x] 1. Tokens, fonts, custom state variants, placeholder home, `typecheck` script (check: lint, typecheck).
- [x] 2. Install `lucide-react`; build `components/ui/` (check: lint, typecheck).
- [x] 3. Crop photos; build the `/design-system` board and states section (check: page renders).
- [x] 4. Screenshot at 1440 and 390 px, compare with the image, fix, repeat (check: `scrollWidth` equals the viewport).
- [x] 5. Lint, typecheck, build; `next start` and request `/design-system` (check: 404).

## Files

- Create: `src/components/ui/*`, `src/app/design-system/{page.tsx,_assets/*,_components/*}`, `prompts/README.md`
- Change: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `package.json`, `package-lock.json`

## Acceptance criteria

- WHEN a developer opens `/design-system` THE APP SHALL show the image's sections in the same order, then every component state.
- WHEN the app runs in production THE APP SHALL answer 404 for `/design-system`.
- WHEN the viewport is 390 px THE APP SHALL not scroll sideways.

## Verification

`npm run lint`, `npm run typecheck`, `npm run build`; screenshots at 1440 and 390 px beside the image; HTTP 404 from the production server; keyboard Tab shows a focus ring.

## Risks and open questions

- The image is generated art: letter shapes and uneven spacing won't match to the pixel.

## Result

Shipped as planned. Differences:

- Added a `tiny` (11 px) type token so the action card's description fits one line.
- Title is 23 px, the board's H1 specimen 31 px, hero tracking -0.02em, tuned against the image.
- Checks: lint, typecheck, build pass; production `/design-system` is 404; at 390 px `scrollWidth` is 390.
- Still different from the image: logo and icons are close redraws (lucide), headings are Chakra Petch rather than the generated letter shapes, a few offsets of several px (more where a scrollbar narrows the page), cropped photos are soft on high-density screens.

One-pass prompt: "Build the design system in the attached image as Tailwind tokens and components with states, plus a dev-only /design-system page; Chakra Petch + Inter, crop photos from the image."

## What we learned

Resetting the framework's default theme makes tokens the only way to style, so drift shows up as a missing class instead of a slightly different grey. Forcing states with a data attribute that shares the real pseudo-class rule lets one page show exactly the CSS users get.
