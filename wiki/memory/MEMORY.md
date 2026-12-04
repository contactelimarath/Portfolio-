# Project Memory

One durable fact per bullet — decisions, preferences, constraints, gotchas.
Newest at the bottom. Curate in place: update what changed, delete what is
wrong, merge duplicates, flag contradictions with ⚠️. Use ⛔ for hard
"never do this" rules. When this file passes ~200 lines, consolidate detail
into topic files in this folder and keep a one-line pointer here.
Detail pages: `<topic>.md` next to this file. Journal: `log.md` (append-only).
Never store secrets, API keys, or tokens here.

## Facts
- Product identity: OMARELIMARATH — Digital Headquarters, a founder-led portfolio and operational assistant site for Omar El Imarath (AI Developer & Mobile Security Specialist, Sri Lanka / Remote). Canonical URL https://omarelimarath.pages.dev/. #product #brand-name (mcp, 2026-12-04)
- Tech stack is Vite 8 + React 19 + Tailwind v4 with an Express dev server (server.ts) and a Cloudflare Worker/Pages edge layer (worker.ts + wrangler.jsonc) — NOT Next.js. #stack #constraint (mcp, 2026-12-04)
- Two surfaces: root route `/` renders src/OEISolutions.tsx (Digital Headquarters, graphite #08090a + gold #c7a76b); `/studio` renders the preserved earlier portfolio PortfolioStudio in src/App.tsx. The Cloudflare Worker has a live AIDEN chat API; the Express server also serves /api/chat via Gemini. #architecture (mcp, 2026-12-04)
- Load-bearing constraint from SITE_ARCHITECTURE.md: never invent biography, credentials, achievements or live AI capabilities. The Worker complies; the Express server's system instruction and /api/metrics did not, and were corrected to match the Worker on 2026-12-04. #constraint #truthfulness (mcp, 2026-12-04)
- Visual identity is graphite and gold with serif display headings and Plus Jakarta Sans body — introduce no new palette. The legacy src/components/* tree was indigo/rose and was removed as dead code. #brand #design (mcp, 2026-12-04)
- Approved public location is 'Sri Lanka · Remote' with no published street address; AI assistants must never infer one, may draft a mailto but must never claim an email was sent. #constraint #privacy (mcp, 2026-12-04)
- Known follow-up: the `firebase` dependency in package.json became unused after the legacy template tree was deleted. It was deliberately left in place to avoid install/lockfile risk — remove it in a dedicated cleanup pass. #cleanup #tech-debt (mcp, 2026-12-04)
- Task: <<DEVELOP_PLAN_APPROVED>> Run the plan above. Start executing the develop deliverables now. — Outcome: I'll start by getting oriented — checking the stage state, recent activity, and what the approved plan covers. Stage shows `ideation` with no wiki content, but git history references real work ("Digital Headquarters", "OEISolutions.tsx"). Let me reconcile what's actually on disk versus what the stage flags say. Real project on disk — a Vite + React + Firebase portfolio app called "Digital Headquarters" — but no wiki and no stage file. Let me find the approved plan and understand what state the app is actually in. Let me look at the actual app state and hunt for any trace of the approved plan. Now I have the picture: two surfaces (Digital Headquarters at root, preserved portfolio at `/studio… #run-summary (productos-orchestrator, 2026-12-04) <!-- productos-run:b9h178cwho1s544taufh51ur -->
