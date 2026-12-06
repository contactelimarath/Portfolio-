---
title: OMARELIMARATH Agent Desk
type: entity
scope: project
updated: 2026-12-06
tags: [agent, console, api, flagship]
---

# OMARELIMARATH Agent Desk

The site's assistant. It is a working surface — a super-agent console — not a
persona with a name and a job title.

## What it is

A console mounted at `#agent` on the flagship route. The visitor gives it a
mission; it runs a five-stage pipeline and returns a dossier.

| Stage | What actually happens |
| --- | --- |
| PARSE | The request is classified into an intent: brief, plan, draft or scope. |
| RETRIEVE | Matching entries are pulled from the approved corpus (14 entries in `src/agent/knowledge.ts`). |
| PLAN | A sequence is built for that intent (4–6 steps). |
| SYNTHESISE | The edge Worker answers, grounded with the retrieved entries. |
| VERIFY | The answer is checked against the corpus and given a verdict. |

## Output shape

Every answer is a dossier with four parts — OBJECTIVE, FINDINGS, SEQUENCE
WORKED, VERIFICATION — plus a `GROUNDED ON` footer listing the knowledge
domains used. Verdicts are:

- **GROUNDED** — every claim maps to a published entry.
- **REVIEW** — the answer asserts a figure, an executive title, completed
  delivery or an executed external action that the corpus does not support.
- **BOUNDARY** — the request asked for something the desk cannot do (buy,
  send, schedule, deploy, access an account). The desk prepares; it never acts.

## Files

- `src/agent/SuperAgent.tsx` — console shell, mission queue, session state.
- `src/agent/Dossier.tsx` — the dossier renderer.
- `src/agent/Trace.tsx` — the live execution strip.
- `src/agent/knowledge.ts` — the approved corpus, routing, plans, verifier.
- `src/lib/agent.ts` — API client, persona sanitiser, local fallback.

## Contract

Unchanged from the previous assistant: `POST /api/chat` with
`{ message, history }` returning `{ reply }`. The Cloudflare Worker at
`portfolio.contact-elimarath.workers.dev` is the primary backend; the
same-origin Express route is a local-development fallback only.

## Behaviour worth knowing

- The mission queue and the execution trace persist in `sessionStorage`, so a
  refresh keeps the session. A mission interrupted mid-flight comes back as
  failed and can be re-run.
- The deployed edge Worker still answers with the retired persona wording until
  it is redeployed. `sanitizeReply()` in `src/lib/agent.ts` strips that wording
  before it reaches the screen.
- The desk has no account access, no payment ability and no write access to any
  system. Those words appear on the page so nobody has to guess.
