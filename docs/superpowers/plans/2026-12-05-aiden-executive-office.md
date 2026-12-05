# Implementation Plan — Aiden Executive Office
Date: 2026-12-05

1. Update `src/OEISolutions.tsx`: add Aiden Executive Office and Knowledge navigation links; route the header action to the new section; add a mandate and founder-authority block; preserve existing section anchors and chat.
2. Update `src/aiden/AidenChat.tsx`: align greeting, accessible label and chat header with the virtual COO designation; clarify authority in the footer; preserve API payload shape and retry behavior.
3. Update `worker.ts`: align the system prompt, portfolio facts and local fallback with the virtual COO role and strict founder-authority boundaries; do not add external-action tools.
4. Update `index.html`: update only the description text; preserve title, canonical URL, Google verification tags and structured data.
5. Update `SITE_ARCHITECTURE.md`: replace the obsolete chatbot-only Aiden restrictions with the founder-led virtual COO operating model and explicit limits.
6. Keep `public/robots.txt`, `public/sitemap.xml`, `src/lib/aiden.ts`, `wrangler.jsonc`, assets and `/studio` unchanged.
7. Validate build/type-check through the Pages preview, then verify production only after the preview passes. Check mobile/desktop navigation, all major section anchors, /studio, metadata, sitemap, robots, API health and an Aiden role response.
