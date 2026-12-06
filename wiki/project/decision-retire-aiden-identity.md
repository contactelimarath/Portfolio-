---
title: Retire the Aiden identity in favour of the agent desk
type: decision
scope: project
updated: 2026-12-06
tags: [decision, agent, identity]
---

# Retire the Aiden identity in favour of the agent desk

**Date:** 2026-12-06
**Requested by:** the founder, with a visual reference for the new design.

## Context

The site previously presented a chatbot called "Aiden", labelled "Aiden Virtual
Assistant" and "Chief Operational Officer (Virtual)". The founder asked for the
site to be redesigned on the cinematic editorial language of the supplied
reference, for the chatbot to become a "super agent", and for the "virtual
assistant Aiden" space to be removed completely.

The earlier project constraint (2026-12-05) said Aiden must never be dressed up
as an executive or an independent authority. Removing the identity outright
satisfies that constraint rather than working around it.

## Decision

- The name "Aiden", the "Virtual Assistant" framing and the "Chief Operational
  Officer (Virtual)" title are removed from the site, the metadata, the Worker
  prompt and the Express server.
- The assistant is replaced by the **OMARELIMARATH agent desk**, presented as a
  working surface with a visible pipeline and a verification verdict rather than
  as a persona.
- The chapter is `08 — AGENT DESK`. The retired `#aiden` and `#aiden-office`
  hash anchors still resolve there through invisible anchor spans.
- The API contract is untouched.

## Consequences

- `src/aiden/AidenChat.tsx` and `src/lib/aiden.ts` are deleted; `src/agent/*`
  and `src/lib/agent.ts` replace them.
- The `/studio` route keeps its layout and behaviour; only its chat label
  changed to "AGENT DESK".
- The deployed edge Worker still carries the old persona until it is redeployed.
  The client normalises the wording out of every reply, so the visible identity
  is correct either way — but the Worker should be redeployed to make the
  source of truth match.
- No executive title, capability grid or role banner is used for the desk. The
  founder's authority is stated plainly instead.
