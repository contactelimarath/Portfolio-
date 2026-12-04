# OMARELIMARATH Founder Identity and Aiden Office Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the founder-led Digital Headquarters and Aiden Virtual COO identity consistent across navigation, homepage, dedicated office section, and social metadata.

**Architecture:** Preserve the existing React/Vite single-page application and its current section IDs. Make focused copy and metadata changes only; do not replace the Cloudflare Worker backend or alter DNS.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Cloudflare Workers.

**Spec:** `docs/superpowers/specs/2026-12-04-oei-founder-identity-design.md`

## Global Constraints
- Founder & Principal retains final authority.
- Aiden is CHIEF OPERATIONAL OFFICER (VIRTUAL), a Founder-Configured AI Operational Assistant.
- No invented biography, credentials, achievements, client claims, or live capabilities.
- Preserve dark graphite and gold identity and mobile layout rules.
- Preserve existing API routes, contact links, and project sections.
- Do not modify production Workers or DNS in this source-only stage.

## Review Focus
- Navigation text must point to the existing `#aiden` section.
- The homepage operating summary must not imply independent AI authority.
- The dedicated Aiden section must distinguish virtual assistance from human/legal corporate appointment.
- Metadata must not imply unverified credentials or completed work.
- Existing responsive styles and API integration must remain unchanged.

---

### Task 1: Align the Aiden Executive Office navigation and homepage identity

**Files:**
- Modify: `src/OEISolutions.tsx`

**Interfaces:**
- Consumes: existing `Header` navigation array and homepage operating summary.
- Produces: visible “Aiden Executive Office” navigation label and explicit “Aiden · Virtual COO” homepage operating summary.

- [ ] **Step 1: Verify the current source fails the identity acceptance checks.**
  Check for the absence of the new navigation label and homepage COO summary, and the presence of obsolete AI Teacher wording.
- [ ] **Step 2: Update the navigation label and homepage operating summary.**
  Preserve the `#aiden` anchor and existing section structure.
- [ ] **Step 3: Remove obsolete AI Teacher wording from the dedicated office description.**
  Retain the accurate statement that Aiden is not a human employee or legally appointed corporate director.
- [ ] **Step 4: Re-run the identity acceptance checks.**
  Expected: all three source checks pass.

### Task 2: Align search and social metadata

**Files:**
- Modify: `index.html`
- Modify: `worker.ts`
- Modify: `server.ts`

**Interfaces:**
- Consumes: existing page title, canonical URL, social metadata, and Person structured data.
- Produces: founder-led Digital Headquarters social title and description.

- [ ] **Step 1: Update Open Graph and Twitter title/description fields.**
  Keep the existing canonical URL and verified contact/identity data unchanged.
- [ ] **Step 2: Verify metadata strings and ensure the canonical URL was not altered.**
  Expected: metadata describes the Digital Headquarters and the canonical remains the existing configured value.

### Task 3: Align the AI runtime and local development assistant

**Files:**
- Modify: `worker.ts`
- Modify: `server.ts`

**Interfaces:**
- Consumes: existing `/api/chat`, `/api/health`, and `/api/metrics` handlers.
- Produces: consistent Aiden role and founder-authority boundaries across deployed Worker source and local Express mode; no unsupported profile claims or fabricated metrics.

- [ ] **Step 1: Verify the existing system prompt and local fallback contain obsolete positioning and unsupported claims.**
- [ ] **Step 2: Update the Worker system instruction to the exact Aiden role and founder authority model.**
- [ ] **Step 3: Replace local Express assistant biography and technical claims with approved portfolio areas and verified contact routes.**
- [ ] **Step 4: Change local `/api/metrics` to an unpublished/ unverified response, consistent with the Worker.**
- [ ] **Step 5: Re-run source acceptance checks for the role, authority boundaries, and absence of unsupported numeric claims.**

### Task 4: Regression review and deployment gate

**Files:**
- Review: `src/OEISolutions.tsx`, `src/index.css`, `src/App.tsx`, `index.html`, `package.json`

**Interfaces:**
- Consumes: source changes from Tasks 1 and 2.
- Produces: a documented verification status and a deployment decision.

- [ ] **Step 1: Verify section IDs, navigation targets, responsive breakpoints, reduced-motion rules, contact links, and API routes remain present.**
- [ ] **Step 2: Run the repository build and lint commands in a connected build environment.**
  Expected: `bun run build` and `bun run lint` exit successfully.
- [ ] **Step 3: Test the preview and production pages at desktop and mobile widths, including the Aiden API health and chat endpoints.**
- [ ] **Step 4: Do not deploy until build and live checks pass.**
