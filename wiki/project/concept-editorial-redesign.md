---
title: Cinematic Editorial Redesign
type: concept
scope: project
updated: 2026-12-06
tags: [design, reference, frontend]
---

# Cinematic Editorial Redesign

The flagship route was rebuilt on 2026-12-06 against the ORYZO reference
screens the founder supplied: dark, photographic, oversized display type,
hairline rules, floating bordered panels and mono micro-labels.

## The language

- **Display type** — Instrument Serif, oversized and tight (`clamp(3.4rem,9vw,9rem)`,
  `leading-[.84]`, `tracking-[-.05em]`).
- **Micro-type** — JetBrains Mono, 8–10px, `.14em`–`.24em` tracking, for
  eyebrows, chapter markers, data readouts and the console chrome.
- **Body** — Plus Jakarta Sans, unchanged.
- **Palette** — unchanged: graphite `#08090a`, gold `#c7a76b`, bone `#f2f0eb`.
  The warm glow in the reference is the existing gold at low alpha.
- **Texture** — film grain (SVG turbulence) over dark scenes, plus a faint
  engineering grid behind panels.

## Structural moves

- Chapters numbered `01`–`09` with a hairline rule and a right-aligned mono
  label, so the page reads as a sequence rather than a stack of sections.
- The hero is a portrait band with the type set over it, an outlined ghost word
  (`HEADQUARTERS`) behind it, a cursor-driven spotlight and a scroll cue.
- The statement band between Solutions and the Agent Desk carries the founder's
  line — *IT FILLS THE GAPS. YOU HOLD THE PEN.* — with pointer parallax. It is
  the direct counterpart of the reference's "Powered by AI*" panel, and it
  states the division of authority without hedging.
- On mobile the hero splits: photograph band on top, type below, so the
  headline never fights the portrait.

## Rules

- No animation library. `motion`/framer-motion throws an invalid-hook-call in
  this sandbox and silently kills interactivity. Reveals are IntersectionObserver
  plus CSS; parallax writes CSS custom properties from a rAF-throttled handler.
- Everything respects `prefers-reduced-motion`.
- The hero index panel and every other count on the page must stay true
  (chapters, knowledge entries, projects, contact routes).
