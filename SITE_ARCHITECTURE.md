# OMARELIMARATH Digital Headquarters — Site Architecture

## Canonical site mode

The Cloudflare Pages project `omarelimarath` uses `VITE_SITE_MODE=headquarters` in both preview and production environments. The root route renders the founder-led Digital Headquarters.

## Preserved portfolio route

The earlier founder portfolio remains available at `/studio`. A separate Pages project can retain its own `VITE_SITE_MODE` value without changing the root experience of this project.

## Headquarters information architecture

- Home
- Founder biography
- Vision and mission
- Core values
- Commitments
- Digital projects
- Aiden Virtual Executive Office
- Knowledge
- Official contact

## Aiden classification

Aiden is presented as **CHIEF OPERATIONAL OFFICER (VIRTUAL)** and **Founder-configured AI Operational Assistant**. The founder retains principal authority. The page describes the intended support role and does not claim that every connected capability is live.

## Deployment and domain status

The verified Pages hostname is `https://omarelimarath.pages.dev/`. The Cloudflare account currently has no `omarelimarath.com` zone and the Pages project has no custom domain attached. Do not publish `omarelimarath.com` as the canonical URL until domain ownership and routing are configured and verified.

## Operating constraints

- Preserve existing Worker APIs and the explicit `/studio` route.
- Keep the dark graphite and gold visual identity.
- Do not invent biography, credentials, achievements, or live AI capabilities.
- Verify preview deployment and production deployment separately.
