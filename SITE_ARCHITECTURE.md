# OMARELIMARATH Digital Headquarters — Site Architecture

## Canonical site mode

The Cloudflare Pages project `omarelimarath` serves the OMARELIMARATH Digital Headquarters. The root route is the primary public website. Its visual system is dark graphite, warm gold, serif display typography and a responsive editorial layout.

## Homepage and founder identity

The homepage opens with Omar El Imarath's supplied seated portrait as a large full-width hero background. The banner presents the founder's name and title, **FOUNDER & PRINCIPAL**, followed by the Digital Headquarters designation.

The homepage includes the founder biography, vision, mission, ten core values, commitments, Digital Studio, OEI Solutions, Knowledge and official contact information. Do not invent credentials, employment history, awards, organisational achievements or completed project outcomes. Preserve the user's approved guiding philosophy and distinguish interests and works in progress from verified completed work.

## Navigation and information architecture

- Home / portrait banner
- Biography
- Vision
- Mission
- Core values
- Commitments
- Digital Studio / selected projects
- OEI Solutions
- Aiden Virtual Assistant
- Knowledge
- Official contact

The section links are exposed in the desktop navigation and the responsive mobile navigation.

## Aiden presentation

Aiden is **only the website chatbot named Aiden Virtual Assistant**. Aiden is not presented as a Chief Operational Officer, executive office, teacher, trained module, human employee or independent authority. Remove role banners, capability-card grids and standalone Aiden project cards. Keep the chatbot interface and its ability to answer questions using the approved public biography, vision, mission, values, commitments, project and contact information. The founder retains all authority over decisions and actions.

## Chat service

The homepage chatbot and the preserved `/studio` chatbot use the Cloudflare Worker service `portfolio` at `portfolio.contact-elimarath.workers.dev`. The Worker exposes `/api/health` and `/api/chat`; it allows CORS only for the production Pages hostname, its Pages preview hostnames and local development origins. Do not revert the frontend to relative `/api/chat` requests on the Pages static host, because that host does not route those paths to the Worker.

The Worker must preserve the existing AI and asset bindings when updated. Verify the preflight response and a real chat response from the production website origin after every Worker change.

## Preserved portfolio route

The earlier portfolio remains available at `/studio`. Preserve its existing layout and both original portrait assets. The homepage's seated portrait is also retained as the large banner image.

## Deployment and domain status

The verified canonical Pages hostname remains `https://omarelimarath.pages.dev/`. Do not publish `omarelimarath.com` as the canonical URL until domain ownership and routing are configured and verified.

## Operating constraints

- Preserve the `/studio` route and existing project functionality.
- Keep the dark graphite and gold visual identity.
- Do not add AI terminology or teacher positioning to public-facing copy.
- Aiden remains a chatbot only; do not restore executive-role positioning.
- Do not invent biography, credentials, achievements or live capabilities.
- Verify preview and production deployments separately, including mobile navigation, portrait loading and chatbot requests.
