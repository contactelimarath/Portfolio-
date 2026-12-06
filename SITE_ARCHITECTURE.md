# OMARELIMARATH Digital Headquarters — Site Architecture

## Canonical deployment and search identity
- Cloudflare Pages project: `omarelimarath`.
- Production hostname and canonical URL: `https://omarelimarath.pages.dev/`.
- Source repository: `contactelimarath/Portfolio-`, production branch `main`.
- Preserve the existing canonical URL, Google verification metadata, indexability, root route, sitemap and robots policy during this replacement.
- The site is a responsive, single-page Digital Headquarters. Section navigation uses stable hash anchors; do not create new public URLs unless explicitly approved.
- Keep the dark graphite, warm gold and editorial serif visual identity.

## Founder identity and authority
- Founder: Omar El Imarath.
- Public title: FOUNDER & PRINCIPAL.
- The founder retains principal authority over strategy, priorities, approvals, commitments, publication and external actions.
- Preserve the approved biography, vision, mission, ten core values, eight commitments and guiding philosophy.
- Do not invent credentials, employment history, awards, clients, organisational achievements or completed project outcomes.
- Distinguish technical interests and projects in development from verified completed work.

## Navigation and information architecture
1. Home / founder portrait banner
2. Founder Biography
3. Vision
4. Mission
5. Core Values
6. Commitments
7. Digital Studio / selected projects
8. OEI Solutions
9. Agent Desk (OMARELIMARATH super agent)
10. Knowledge
11. Official Contact

All primary sections must be reachable through desktop and responsive mobile navigation. Preserve existing hash links where practical; the retired `#aiden` and `#aiden-office` anchors must still resolve to the agent desk section so published links keep working.

## Agent Desk
- Designation: **OMARELIMARATH AGENT DESK** (a super-agent console). The former "Aiden Virtual Assistant" identity and the "Chief Operational Officer (Virtual)" title are retired and must not be reintroduced in copy, code or metadata.
- The desk is a working surface, not a persona: it classifies the request, retrieves matching entries from the approved knowledge corpus, builds a sequence, synthesises an answer and verifies that answer before returning it.
- The desk prepares. It does not independently make binding decisions, represent the founder, send messages, spend money, change production systems or execute external actions.
- Every answer is grounded in the approved corpus (biography, vision, mission, values, commitments, projects, craft, contact) and is labelled with a verification verdict: GROUNDED, REVIEW or BOUNDARY.
- The public interface supports conversation, approved public information and workflow assistance. Do not claim autonomous execution, connected-account access, live operational execution or external actions unless separately implemented and verified.
- Omar El Imarath retains principal authority and approval rights.
- The chat API contract is unchanged: `POST /api/chat` with `{ message, history }` returning `{ reply }`. The edge Worker remains the primary backend; the same-origin route is a local development fallback only.
- The deployed edge Worker still carries the previous persona until it is redeployed. The client normalises the retired wording out of replies before display.

## Existing application and service boundaries
- Front end: React + Vite.
- Cloudflare Pages project serves the public website.
- The chat API is the separate Cloudflare Worker service `portfolio` at `https://portfolio.contact-elimarath.workers.dev`.
- Preserve the `/studio` route and its existing portfolio layout, portrait assets and behavior.
- Preserve the existing AI and static-asset bindings when changing the Worker.
- Verify `/api/health`, CORS preflight and a real chat response from the production website origin after any Worker deployment.

## Search and SEO invariants
- Keep canonical URL `https://omarelimarath.pages.dev/`.
- Keep both existing Google site-verification meta tags.
- Keep `robots.txt` allowing indexing and pointing to the existing sitemap.
- Keep the XML sitemap valid and rooted at the canonical URL.
- Do not add `noindex`, change the canonical domain, remove verification metadata or alter DNS as part of the redesign.
- Since the current public site is a single-page application with hash sections, the sitemap should continue to list the root URL rather than fragment URLs.

## Verification requirements
- Build and type-check the React/Vite project.
- Verify the Pages preview before production deployment.
- Verify desktop and mobile navigation, section anchors, portrait assets, the preserved `/studio` route, SEO metadata, sitemap and robots policy.
- Verify the agent API health endpoint and a role/authority response.
- Report actual results and any unverified items; never claim a test passed without its output.
