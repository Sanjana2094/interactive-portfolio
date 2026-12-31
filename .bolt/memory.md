# Project memory

## Product intent & audience

- Single-page 3D personal portfolio for Sanjana Mengaji (Full Stack Python Developer & Cybersecurity Enthusiast).
- Target audience: recruiters, hiring managers, and collaborators; the site doubles as a frontend/3D skill showcase.
- Sections: sticky navbar, Hero (3D scene), About/Education, Skills grid, Experience timeline, Projects, Certifications, Contact form + socials, footer.
- Contact form persists messages to Supabase; visitors cannot read others' messages — owner reviews via Supabase dashboard.

## Brand personality & voice

- Futuristic, confident, tech-forward; personal brand blends "developer + cybersecurity enthusiast."
- First-person voice; friendly but professional.

## Visual design & UX direction

- Dark mode: deep purple/indigo/black backgrounds with glowing cyber-grid lines and floating particles; low-poly 3D workspace aesthetic.
- Glassmorphism sticky navbar, alternating timeline, badge bar, card grids.
- Framer Motion entrance animations; hover-reactive and clickable cards, orbs, badges, CTAs.
- 3D hero (React Three Fiber): low-poly dev workspace at dual-monitor desk; hero character replaced with a provided anime-girl portrait image (framed in glowing violet ring, floating animation, hover pop, click → "she says hi!" tooltip). Six floating skill orbs (Python, Django, MySQL, JavaScript, HTML/CSS, Cybersecurity) glow/label on hover; auto-rotating drag-to-look scene; pulsing cyber-grid floor; scroll-triggered per-section 3D backdrops.
- The old low-poly chibi character was fully removed (code + asset); new portrait also serves as the floating scroll-guide (click → jump to Contact).
- Interactions: 3D-tilt skill cards with click-to-reveal notes; expandable experience cards; project modals with GitHub links; smooth-scroll nav; "Explore My Work" / "Contact Me" CTAs.
- External links: GitHub → `https://github.com/Sanjana2094` (contact, project modals, footer; navbar GitHub icon → `https://github.com`), LinkedIn (sanjanapmengaji profile), mailto for sanjanapmengaji@gmail.com (displayed on page).
- Accessibility/performance: mobile simplifies heavy 3D to lightweight backdrops; touch-drag rotates scene.

## Decisions, constraints & rationale

- Stack: Vite + React 18, Tailwind, Framer Motion, Three.js via React Three Fiber.
- Pinned React 18-compatible R3F/Three.js versions (latest require React 19) — do not upgrade React casually.
- `@/` path alias and lucide-react icons per project conventions; global design instructions in `.bolt/prompt` take precedence.
- GitHub username migrated from `sanju-max5767` to `Sanjana2094`; navbar GitHub icon intentionally points to generic `github.com` (per user request, not profile).
- Hero character swap via remote hosted image (freepik URL); keep an eye on hotlinking reliability in production.
- Production build verified passing after latest changes.

## Open questions & assumptions

- Bio copy beyond headline/intro is inferred; needs Sanjana's review for accuracy.
- Contact form has no email notification — submissions only land in Supabase.
- Project modal content (Mengaji Fashion, Railway ML project) summarized; GitHub links may need repo-specific URLs rather than the profile.
- Remote hero image is a hotlinked URL; local asset fallback unexplored.
- Mobile is a simplified experience; dedicated mobile 3D variant unexplored.
- No analytics/SEO metadata beyond page title yet.