# ProductOS Orchestration Log — OMARELIMARATH Digital Headquarters

## Project identity

- **Product**: OMARELIMARATH — Digital Headquarters (founder-led portfolio + operational assistant)
- **Founder**: Omar El Imarath — AI Developer & Mobile Security Specialist, Sri Lanka / Remote
- **Stack**: Vite 8 + React 19 + Tailwind v4 + Express dev server (`server.ts`) + Cloudflare Worker/Pages (`worker.ts`, Wrangler). NOT Next.js.
- **Canonical URL**: https://omarelimarath.pages.dev/
- **Surfaces**: `/` → `src/OEISolutions.tsx` (Digital Headquarters, graphite `#08090a` + gold `#c7a76b`). `/studio` → preserved earlier portfolio (`PortfolioStudio` in `src/App.tsx`).
- **Visual identity**: graphite and gold. Serif display headings, Plus Jakarta Sans body. Do not introduce a new palette.

## Operating constraint (from SITE_ARCHITECTURE.md — load-bearing)

> Do not invent biography, credentials, achievements, or live AI capabilities.

The Cloudflare Worker already complies. The Express dev server did not, and was asserting unverified claims (99.98% SLA, `S24PasskeyScreen.kt`, Knox TEE, Play Integrity, "custom sovereign WireGuard", security score 99). This is a correctness and trust problem, not a copy problem.

---

## Develop plan (approved by the user, 2026-12-04)

The plan card text was not recoverable from disk or wiki (no wiki existed, stage read `ideation` by default). It was reconstructed from the actual product state and the trajectory of the last five commits, which were all about the Digital Headquarters root route and "verified AI capability labels".

### Step 1 — Unify the API contract between Express and Worker — QUEUED
- Add the missing `GET /api/health` to `server.ts` (its absence made the `/studio` status pill always read "API unavailable" in dev).
- Replace `server.ts`'s `OMAR_SYSTEM_INSTRUCTION` with the compliant AIDEN instruction from `worker.ts`.
- Change `GET /api/metrics` to the Worker's `{ published: false }` response; delete hardcoded metrics.
- Match `/api/chat` validation to the Worker (400 missing, 413 over 4000 chars, last 8 turns, always `{ reply }`).
- Keep Gemini + `gemini-3.8-flash` (metadata.json declares `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`). Wire the same six helper tools. Replace the "portfolio-engine" fallback with a `localReply()` mirror.

### Step 2 — Aiden assistant on the flagship route — QUEUED
- New `src/aiden/AidenChat.tsx`, inline in the existing `#aiden-office` section.
- Header "CONTACT AIDEN" trigger scrolls to the section and focuses the input.
- Posts `/api/chat`, renders `{ reply }`, roles `user` / `model`.
- Full states: greeting, sending indicator, error + retry, disabled send, input cleared on send.
- Accessibility: labelled input, `aria-live="polite"` message list, visible focus, non-colour error cue, usable at 320px.
- Must not import from `src/components/*` and must not touch `server.ts` or `src/index.css`.

### Step 3 — Dead code removal and tablet nav fix — QUEUED
- Delete the orphaned legacy template tree: `src/components/*` (8 files), `src/context/ThemeContext.tsx`, `src/context/AuthContext.tsx`, `src/lib/firebase.ts`. Nothing mounts them; `main.tsx` renders no providers.
- Prune stale responsive CSS in `src/index.css` targeting IDs that no longer exist (`#founder`, `#projects`, `#aiden`, `section:has(blockquote)`).
- Fix the navigation blackout between 1024px and 1279px: CSS hides the desktop nav with `!important` below 1280px while Tailwind's `lg:hidden` hides the menu button at 1024px and up — no navigation at all in that band.
- Leave `package.json` / `bun.lock` untouched (the now-unused `firebase` dependency is a known follow-up, deliberately not removed to avoid install risk).

### Step 4 — Verification — PENDING
- `npm run lint` + `npm run build` clean after all three steps.
- Runtime check of the root route: Aiden chat sends and renders a reply, error and empty states behave, navigation reachable at 320px / 768px / 1024px / 1280px / 1440px.
- Optional QA pass via the QA agent against the preview URL.

---

## Progress ledger

- **2026-12-04T21:31Z** — Recon. Stage read `ideation` (default; no wiki existed). Found the real project state on disk: Vite/React/Tailwind app, two surfaces, Worker + Express API layers with contract drift, ~11 orphaned template files, and a tablet navigation blackout.
- **2026-12-04T21:40Z** — Plan reconstructed from product state (plan card text unrecoverable). Three engineer tasks queued in disjoint file scopes so the shared workspace stays safe: Step 1 (`server.ts`), Step 2 (`src/aiden/*`, `src/OEISolutions.tsx`), Step 3 (`src/components/*`, `src/context/*`, `src/lib/firebase.ts`, `src/index.css`).
- **2026-12-04T21:40Z** — Next: confirm Steps 1–3 land, then run Step 4 verification.
