# 02 · Studio (sample data)

Status: done

<!-- review → approved → done, or dropped. Only the user approves. -->

**Request:** "@admuse-assets/prompt-assets/admuse-studio.png build the studio from the attached design. Using only our design system components,  include that chat sidebar with new chat, a conversation with variations, the preview, resize and download, and how an ad looks like while waiting generating done or failed. The design shows one page, so build the empty state with product upload and prompt box from the same components and show me what u chose. Use sample data with small data layer for now so we can swap in real database layer later without touching the components and make it work on phone"

## Goal

`/` shows a new chat (upload a product photo, describe the ad). `/c/[chatId]` shows a saved chat: recent chats, the conversation with its variations, and a preview you can resize and download. Ads can be seen waiting, generating, done and failed. Everything reads from a small data layer filled with sample data. It works at 390 px and 1440 px.

## Out of scope

Auth, database, Cloudinary, generation (real or pretend), billing, headline text, Background and Remove, the Versions strip, rename and delete of chats, the Pricing and Profile pages.

## Decisions

Answered by the user:

- Sample chats only: Send and Generate check the input, then say no ads are created yet. No pretend generator.
- Assistant messages are status text derived from ad statuses, not the design's "Prefer any specific style or mood?".
- The peach and sage perfume variations are cropped from the design image. The source tiles are about 150 px, so they are **soft** in the large preview.

Defaults picked:

- **"Only design system components":** every screen is built from `src/components/ui/`. The design system has no chat row, message, prompt box, ad states or upload zone, so these are added there, on tokens only, and shown on `/design-system`. No styling one-offs for those in pages.
- Photos come from `admuse-assets/samples/` (4 product shots, 5 ads), marked as placeholders.
- Each sample ad gets three pre-cut files (1:1, 4:5, 16:9) in `public/samples/`, so a format is just a URL, as it will be with Cloudinary. 16:9 is a centre crop that **cuts the top and bottom of the product**; the real app fills the sides instead (a paid job).
- Download is a plain link with `download`, named `admuse-<chat>-ad-<n>-<format>.jpg`.
- Resize (both places) shows the 1:1, 4:5, 16:9 `ChoicePill`s. 4:5 is the default.
- Edit selects the prompt box and names the ad in its placeholder ("Describe your edit to Ad 1…").
- New chat (sidebar and under the prompt box) links to `/`.
- The "⋯" on a chat row is drawn but disabled: rename and delete are not in this plan. The bell stays as in `SiteHeader`, with no action.
- Credits show 188 (not the design's 240): Pro is 200 a month.
- `requireUserId()` in `lib/auth.ts` is a **stub** returning a sample id, so queries already take `userId`. It is not authentication.
- Input rules: prompt 1–500 characters; JPG, PNG or WebP up to 10 MB. Plain TypeScript checks, no new dependency.
- Variation count on the empty state: 2, 3 or 4 `ChoicePill`s, 3 selected.
- Add `npm test` (`node --test`) for the status text and input checks.
- Build on a branch `studio`, one commit per step.

## Context

Read: the studio image (1448×1086), the nine samples, `src/components/ui/*`, `globals.css`, `layout.tsx`, `next.config.ts` (Cache Components, React Compiler), plan 01. Before coding, read the bundled Next docs: `getting-started/caching.md`, `error-handling.md`, `images.md`, `file-conventions/dynamic-routes`.

## Design

- **Principle:** components depend on a data shape, not on where it comes from. Pages call `lib/data/`; components receive plain serialisable props.
- **Data:** no tables. Types in `lib/studio/types.ts`:
  - `Format = "1:1" | "4:5" | "16:9"`
  - `Ad = { id, label } & ({ status: "queued" | "running" | "failed" } | { status: "succeeded", images: Record<Format, Picture> })`
  - `Message` = user (`text`, `time`, optional `photo`) or assistant (`time`, `ads`)
  - `ChatSummary = { id, title, time, thumbnail }`, `Chat = ChatSummary & { messages, selectedAdId }`
  - `Viewer = { credits, avatar }`
- **Data layer:** `lib/data/chats.ts`: `listChats(userId)`, `getChat(userId, chatId)` (null when unknown). `lib/data/viewer.ts`: `getViewer(userId)`. All async. Sample rows live only in `lib/data/sample/`; only these two files import it.
- **Flow:** `GET /c/<id>` → `requireUserId()` → `listChats`, `getChat`, `getViewer` inside `<Suspense>` → `notFound()` when null. No network calls, no writes. The boundaries exist now so a real database changes no component.
- **Invariants:** 1 (reads take `userId`; unknown chat is not found). 7 (formats are derived URLs). No credits, jobs or writes.
- **Failure modes:** a failed read shows an error state with Try again; unknown chat shows not found; a failed ad shows "Couldn't make this ad · not charged".
- **Trade-offs:** read functions returning finished view shapes, rather than a repository interface with swappable implementations: with one real implementation coming, an interface adds a layer and no choice. Cost: the database version must map its rows to these types. Sample writes are left out, so the write side of the layer is designed later, with the real database.

### Look (design is 1448×1086)

| Part | Spec |
|---|---|
| Page | `cream`, about 24 px margins, 16 px gaps. From `xl`: header, then columns `308fr 575fr 488fr` filling the viewport (min 40rem); the conversation and chat list scroll inside |
| Header | existing `SiteHeader`, `active="studio"` |
| Columns | new `Frame`: 1 px `line-soft` border, `panel` radius, `CornerBrackets` inset 12 px |
| Sidebar | full-width mint "New chat" (`Plus`); "RECENT" `display` label, `muted`; `Divider`; rows of 66 px `tile` thumbnail, title `ui` medium, time `label` `muted`, `Ellipsis`; active row `mint` `card` radius; `Barcode` bottom left |
| Chat | chip "AI PRODUCT AD GENERATOR" (`Zap`, `mint-soft`); messages: 40 px round avatar (`User` icon on `mint-soft`, or the logo mark), bubble with `line-soft` border and `card` radius, `body` text, time `micro` bottom right; ads in a 3-up grid of `tile` squares, selected one ringed `teal` 2 px |
| Prompt box | pill, `line` border, 50 px: `Plus` (attach), input "Describe your next edit…", `Send` |
| Under it | `action` Generate (`Sparkles`), `secondary` Edit (`Pencil`), Resize (`Crop`), New chat (`Plus`), uppercase `display` |
| Preview | large image, `panel` radius, format aspect; vertical `Barcode` at its right; thumbnail strip; `secondary` Edit and Resize, `action` Download |

No new color, font or radius tokens. `Button` text and `h-10` stay as they are.

### Ad states

| State | Tile and preview | Status line |
|---|---|---|
| waiting (`queued`) | `sand`, `Clock`, "Waiting" | "3 ads waiting to start" |
| generating (`running`) | `mint-soft` with a slow pulse, spinner, "Generating" | "Generating 2 ads · about 30 s" |
| done (`succeeded`) | the image | "Here are 3 ads." |
| failed | `danger` border, `TriangleAlert`, "Failed" | "1 ad failed · you weren't charged" |

Motion stops under `prefers-reduced-motion`. Edit, Resize and Download are disabled unless the selected ad is done.

### Sample chats

| Chat | Shows |
|---|---|
| Perfume Campaign (the design) | two rounds, 3 done ads in the last |
| Sneaker Launch | one done, two generating |
| Headphone Ad | all waiting |
| Skincare Product | one done, one failed |
| Coffee Brand | done |

### Empty state (`/`)

Same header and sidebar. The chat and preview columns merge into one `Frame`, centred content up to 36rem:

1. Chip "AI PRODUCT AD GENERATOR", heading "Make an ad from one photo" (`display`, `h2`).
2. New `UploadZone`: dashed `line-soft`, `card` radius, `Upload` icon, "Drop your product photo", "JPG, PNG or WebP, up to 10 MB". After a pick: the photo, its name and a remove `IconButton`. Errors in `danger`.
3. The same prompt box, placeholder "Describe your ad…".
4. "Variations" with 2 / 3 / 4 `ChoicePill`s, then `action` Generate.
5. Three `ActionCard`s that fill the prompt: "Luxury", "Studio clean", "Outdoor".

### Phone and tablet (below `xl`)

One column: header, a `<details>` "Chats" holding the sidebar, conversation, preview. Ad grid stays 3-up (2-up for two ads). The action pills wrap to two per row. The empty state stacks its cards. No sideways scroll at 390 px.

## Cost

No generations, no Cloudinary.

## Steps

- [x] 1. Types, sample data, data layer, stub auth, sample image files (check: typecheck).
- [x] 2. New components in `components/ui/`, shown on `/design-system` (check: lint, typecheck, screenshot).
- [x] 3. Status text and input checks with tests (check: `npm test`).
- [x] 4. `/c/[chatId]` with loading, error and not-found (check: every sample chat renders).
- [x] 5. `/` empty state with upload and prompt checks (check: bad file and empty prompt show errors).
- [x] 6. Screenshot both routes at 1440 and 390 px, compare, fix (check: `scrollWidth` equals the viewport).
- [x] 7. Lint, typecheck, tests, build.

## Files

- Create: `src/lib/{auth.ts,validation.ts}`, `src/lib/studio/{types.ts,status-line.ts}`, `src/lib/data/{chats.ts,viewer.ts,sample/*}`, `src/lib/*.test.ts`, `src/components/ui/{frame,chat-row,message,prompt-box,ad-tile,upload-zone}.tsx`, `src/components/studio/*` (arranges the above and holds selection state), `src/app/c/[chatId]/{page,loading,error,not-found}.tsx`, `public/samples/*`
- Change: `src/app/page.tsx`, `src/app/design-system/_components/states.tsx`, `src/components/ui/badge.tsx` (mint-soft tone), `package.json` (`test`), `tsconfig.json` if tests need it, `prompts/README.md`

## Acceptance criteria

- WHEN a user opens `/` THE APP SHALL show the sidebar, an upload zone and a prompt box.
- WHEN a user picks a non-image or a file over 10 MB THE APP SHALL say why and not keep it.
- WHEN a user presses Generate with valid input THE APP SHALL say that sample data creates no ads.
- WHEN a user opens a sample chat THE APP SHALL show its messages, its ads in their states, and the selected ad in the preview.
- WHEN a user clicks a variation THE APP SHALL show it in the preview.
- WHEN a user picks a format THE APP SHALL show it and download that file.
- WHEN the chat id is unknown THE APP SHALL show not found.
- WHEN the viewport is 390 px THE APP SHALL not scroll sideways.

## Verification

`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`; browser screenshots of `/` and each chat at 1440 and 390 px; click through variation, resize, download; `/c/nope` shows not found. Proof of the principle: a search shows no file outside `lib/data/` imports `sample/`.

## Risks and open questions

- Cropped peach and sage images are low resolution.
- The sample layer can't show slow or failing reads for real; loading and error states are checked by a temporary delay and throw.

## Result

Shipped as planned. Differences:

- Also added to the design system: `Disclosure` (the phone "Chats" fold), `ButtonLink`, `Button size="sm"` (four pills fit the chat column), a `plain` `IconButton`, `LogoMark`.
- `SiteHeader`, `Logo` and `AccountButton` are tighter below `sm`: at 375 px the account chevron was squeezed away.
- One `app/error.tsx` covers both routes instead of one under `c/[chatId]`.
- A chat has two rounds, so the columns scroll inside and open at the latest turn.

Checks: lint, typecheck, 3 tests and build pass. No sideways scroll at 375, 390, 768 and 1440 px. Picking a variation, resize, download (HTTP 200, right file name), Edit, the upload and prompt errors, not found, loading and error states were run in the browser. Only `lib/data/` imports the sample rows.

Still different from the design: 188 credits, not 240; status text instead of the assistant's question; messages show the uploaded photo; the preview is 4:5 (shorter than drawn); peach and sage are soft; chat titles come from sample data only.

One-pass prompt: "Build the studio from the image on sample data: `/` empty state and `/c/[chatId]`, read through `lib/data/`, add missing pieces to the design system, show waiting, generating, done and failed ads, no pretend generator."

## What we learned

The seam that lets a database arrive later is a data shape, not an interface: pages call two read functions that return plain objects, and nothing below them knows the rows are invented. Putting the loading boundary in before there is anything slow to load means the swap doesn't touch a component. Writes are not covered: that half of the seam is still to be designed.
