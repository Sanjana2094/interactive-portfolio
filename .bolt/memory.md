# Project memory

## Product intent & audience

- Single-page 3D personal portfolio for Sanjana Mengaji (Full Stack Python Developer & Cybersecurity Enthusiast).
- Target audience: recruiters, hiring managers, and collaborators; the site itself doubles as a showcase of frontend/3D skill.
- Sections: sticky navbar, Hero (3D scene), About/Education, Skills grid, Experience timeline, Projects, Certifications, Contact form + socials, footer.
- Contact form persists messages to Supabase (table created via database skill); visitors cannot read others' messages — owner reviews via Supabase dashboard.

## Brand personality & voice

- Futuristic, confident, tech-forward; personal brand blends "developer + cybersecurity enthusiast."
- First-person voice for portfolio copy; friendly but professional.

## Visual design & UX direction

- Dark mode: deep purple/indigo/black backgrounds with glowing cyber-grid lines and floating particles; low-poly 3D workspace aesthetic.
- Typography/layout: modern landing-page styling, glassmorphism sticky navbar, alternating timeline, badge bar, card grids.
- Motion: Framer Motion for section/card entrance animations; hover-reactive and clickable everything (cards, orbs, badges, CTAs).
- 3D (React Three Fiber): hero scene with low-poly developer character at dual-monitor desk; character blinks, looks around, waves on click; six floating skill orbs (Python, Django, MySQL, JavaScript, HTML/CSS, Cybersecurity) that glow/label on hover; auto-rotating scene with drag-to-look; pulsing cyber-grid floor; scroll-triggered subtle 3D backdrops per section (wireframe shapes, drifting camera/particles).
- Interactions: 3D-tilt skill cards with click-to-reveal usage notes; expandable experience cards; project modals with GitHub links; smooth-scroll nav; CTA buttons ("Explore My Work", "Contact Me").
- External links: GitHub (github.com/sanju-max5767), LinkedIn (sanjanapmengaji profile URL), mailto for sanjanapmengaji@gmail.com (displayed on page).
- Accessibility/performance fallbacks: mobile simplifies heavy 3D to lightweight backdrops; touch-drag rotates scene.

## Decisions, constraints & rationale

- Stack: Vite + React 18, Tailwind, Framer Motion, Three.js via React Three Fiber.
- Pinned React 18-compatible versions of Three.js/R3F libraries (latest require React 19) — do not upgrade React casually.
- Used `@/` path alias and lucide-react icons per project conventions.
- Production build verified passing after implementation.
- Global design/voice instructions live in `.bolt/prompt` and take precedence.

## Open questions & assumptions

- Bio copy beyond headline/intro is inferred; may need Sanjana's review for accuracy.
- Contact form has no backend notification (email) — submissions only land in Supabase.
- Project modal content (Mengaji Fashion, Railway ML project) is summarized from provided descriptions; GitHub links currently point to the profile, not specific repos.
- Mobile is a simplified experience; a dedicated mobile 3D variant is unexplored.
- No analytics/SEO metadata beyond page title yet.