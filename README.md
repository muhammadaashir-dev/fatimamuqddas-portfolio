# Fatima Muqddas — Academic Portfolio

A responsive, multi-page academic portfolio for **Fatima Muqddas**, a Chemistry graduate, researcher and laboratory professional. The site presents her education, publication, research interests, skills, projects, scholarships and contact details in a calm, editorial design layered with premium 3D molecular motion.

Built with **React**, **Vite**, **Tailwind CSS v4**, **React Router** and **Lucide** icons. All portfolio content lives in one data file so it can be updated without touching the page components. The 3D / motion layer is custom-built (Canvas 2D molecular scenes and CSS 3D transforms) with no animation libraries.

---

## Pages

| Route | Page | What it covers |
| --- | --- | --- |
| `/` | Home | Hero with name, title, introduction, research/contact buttons and a large chemistry/nanotechnology science visual in a 3D tilt frame; academic highlights (education, publication, scholarships); dark research-interests section with an animated molecular scene |
| `/about` | About | Professional profile, at-a-glance card, education, CGPA, coursework, career objective, target fields and future goals |
| `/research` | Research | Journal publication details, DOI link, summary, conceptual adsorption schematic and all seven research interests |
| `/experience` | Experience | Page intro followed by a dedicated Projects section: all five Chemistry projects (verbatim titles, project date `05/07/2025 – 10/07/2025`) as 3D-tilt cards, each with its own animated scientific illustration. The old Professional Experience roles section was removed on request; the route and menu entry are kept |
| `/skills` | Skills & Achievements | Technical skills with animated signal indicators, professional skills list, scholarships, activity and languages |
| `/contact` | Contact | Email with copy button, WhatsApp/phone, location and a validated contact form. The old "Availability / Open to Master's research opportunities" card was removed on request |

Unknown URLs redirect to Home. Inner pages share a compact `PageIntro` header whose right-hand card carries the interactive 3D tilt.

Every page ends with a redesigned footer modelled on a modern academic-portfolio layout (dark `#07161c` base with a `#0b232c → #113b47` glow, about 253px tall on desktop and 424px on mobile): a large serif name with the role tagline and email on the left, two grouped link columns (`SITE`: Home, About, Research · `WORK`: Experience, Skills & Achievements, Contact) with animated gradient underlines on the right, a hairline divider, then a slim bottom bar with the copyright and the credit **Powered by NovaroX Digital Company**. The whole credit is one link to `https://www.novaroxdigital.com` opening in a new tab (`target="_blank" rel="noopener noreferrer"`); hovering or focusing it reveals a small floating tooltip reading **NovaroX Digital Company** on its left on desktop (clear below the credit on narrow mobile so it never overlaps the copyright or leaves the viewport), hidden by default, arrow pointing at the credit, described via `aria-describedby`; a larger hit area, faster fade and pressed/focus state keep it reliable on mouse, keyboard and touch.

---

## Tech stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** via `@tailwindcss/vite` (theme tokens in `src/index.css`, no `tailwind.config.js`)
- **React Router 7** (`BrowserRouter`)
- **Lucide React** icons
- **Fraunces** (display) and **Manrope** (body) variable fonts, self-hosted through `@fontsource-variable`
- **Canvas 2D + CSS 3D transforms** for the molecular scenes, tilt cards and page transitions (no Three.js or animation dependency)
- **ESLint 10** flat config

---

## Run locally

### Prerequisites

- **Node.js** `^20.19.0` or `>=22.12.0` (Vite 8 requirement) and npm
- Any modern browser (Chrome, Edge, Firefox or Safari)

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

Other scripts:

```bash
npm run lint      # ESLint check
npm run build     # production build into dist/
npm run preview   # serve the production build locally (normally http://localhost:4173)
```

All navigation is client-side, so test the production build with `npm run preview` — opening `dist/index.html` directly from the file system will not work with browser routing.

---

## Editing content

Almost everything is driven by **`src/data/portfolio.js`**:

| Export | Used for |
| --- | --- |
| `navigation` | Navbar, mobile menu and footer links |
| `pageMeta` | Per-page browser title and meta description |
| `profile` | Name, title, email, phone/WhatsApp, location, profile text, availability, career objective, future goals, languages |
| `education` | Degree, institution, dates, CGPA, major and coursework |
| `publication` | Title, authors, journal, year, volume, issue, pages, DOI link, summary and focus tiles |
| `researchInterests` | The seven research interest cards |
| `technicalSkills` / `professionalSkills` | Skill groups and items |
| `projects` | The five Chemistry projects shown on the Experience page, plus their shared project date (`05/07/2025 – 10/07/2025`) |
| `achievements` / `activities` | Scholarships, recognitions and the Environmental Watch Society activity |
| `cv` | Legacy export — the Download CV button and dialog were removed, so nothing on the site imports it today |

Other places to customise:

- **Colours, fonts, shadows and animation utilities** — `src/index.css`
- **Icons** — edit the `iconMap` in `src/lib/iconMap.js`; data files refer to icons by key (for example `flask-conical`)
- **Page sections** — `src/pages/*.jsx`; shared building blocks are in `src/components/ui`, header/footer in `src/components/layout`, and the 3D canvas, hero visual and schematic in `src/components/visuals`
- **Footer company credit** — `COMPANY_URL` / `COMPANY_WEBSITE` at the top of `src/components/layout/Footer.jsx`

Content is intentionally limited to verified details. Nothing in this repository invents awards, workshops, research results or personal facts. If you add new claims, update `src/data/portfolio.js` and double-check them before publishing.

### Legacy files kept for reference

The previous Download CV button/modal, the closing "Open to opportunities" CTA band, the home statistics strip and the Professional Experience roles were removed from the site. A few now-unused pieces remain in the repository so nothing was deleted unnecessarily:

- `src/components/layout/CvModal.jsx` and the `cv` export in `src/data/portfolio.js`
- `src/components/ui/CtaBand.jsx`
- `src/components/visuals/MoleculeBackdrop.jsx` (replaced everywhere by the animated `ScienceScene`)
- `public/cv/README.md` (instructions for publishing a CV if a button is ever re-added)

None of these are imported by the running pages, so they do not affect the build output.

---

## 3D visuals and motion

Roughly 70% of the visual experience is carried by animated, chemistry-themed 3D layers across all six pages:

- **`ScienceScene`** (`src/components/visuals/ScienceScene.jsx`) — a reusable Canvas 2D pseudo-3D molecular scene. It draws perspective-projected molecules (four rotating templates with glowing bonds and shaded atoms) plus drifting, twinkling particles.
  - One **fixed light scene** sits behind the whole site (tinted with the cream/paper background so text stays readable).
  - **Dark scenes** render inside the Home research-interests section, dark cards on About/Research and the footer.
  - It reacts to **pointer parallax**, drifts with **page scroll**, uses depth-of-field scaling and depth-sorted atoms for a real 3D feel.
  - Performance: capped at 30fps and 1.5× DPR (2× on narrow screens), pauses when off-screen (`IntersectionObserver`) or when the tab is hidden, and measures its own layout box so ancestors under transition never stretch the scene.
  - Accessibility: `aria-hidden="true"`, `pointer-events-none`, and a single static painted frame under `prefers-reduced-motion: reduce`.
- **`TiltCard`** (`src/components/ui/TiltCard.jsx`) — pointer-driven 3D tilt (`perspective`, `rotateX`, `rotateY`, lift) on the hero science visual, the `PageIntro` card, and content cards across all pages. Disabled for touch pointers and reduced motion; eases back on pointer leave.
- **`FloatingParticles`** (`src/components/visuals/FloatingParticles.jsx`) — drifting, glowing mint/copper atoms and rings layered behind every section on every page; hidden from assistive tech and `pointer-events-none`.
- **Aura blobs and orbits** — slow-drifting blurred colour blobs (`.aura-drift`, `.aura-drift-slow`, `.float-soft`) sit behind cards and sections; the About "at a glance" card carries an animated multi-ring orbital emblem (`.orbit-ring`, `.spin-slow-rev`).
- **Hero atoms and light sweep** — three floating, shaded atom spheres around the hero visual plus a periodic diagonal light sweep across the hero card (`.hero-sweep`, base `opacity: 0` so it is invisible when motion is off).
- **Header navigation underline** — gradient shimmer underline that grows under the active item and fades/grows on hover for inactive items.
- **Page transitions** — each route change replays a 3D `page-in` animation and moves the active underline to the new route.
- **Scroll reveals** — sections rise in with a subtle 3D rotation as they enter the viewport (`Reveal`).
- **Research visuals** — the featured-publication adsorption schematic has drifting dye molecules, pulsing flow arrows and a breathing nanoparticle cluster; the CGPA gauge arc draws in on load.
- **Project showcases** (`ProjectVisual`, `src/components/visuals/ProjectVisual.jsx`) — five distinct animated SVG scenes on the Experience page (ester value, iodine value, fingerprint development, Soxhlet extraction, conductometric titration), each with its own motion accent: falling/rising droplets, bubbles, vapour, scanning dye front, orbiting ions, flowing current and a tilting liquid level. Cards tilt in 3D with `TiltCard`, glow, and reveal on scroll.
- **Skills and achievements** — `SignalBars` (animated bar indicators in each technical-skill card), `shine-hover` sheen sweep on achievement cards, and hover lifts/rotations on list rows, chips and icon tiles.
- **Lighting** — soft blurred colour blobs, copper/sage/mint glows and orb/ring drift behind cards and dark panels.

All motion is CSS-driven where possible (transform/opacity only), with `will-change` limited to the few moving particle elements. Scenes and tilt effects are purely decorative; content remains fully visible and readable without them.

---

## Header and navigation

- The sticky header uses the requested deep teal palette: primary background `#0b232c`, with a subtle `#113b47` gradient/glow for lighting and `#07161c` for shadows and darker edges (`--color-header`, `--color-header-soft`, `--color-header-deep` in `src/index.css`).
- Desktop navigation (from 1280px up) shows six links with an animated gradient underline on the active route.
- Below 1280px a round menu button opens a compact menu with the same six links, an active gradient bar and a 3D drop-in animation. The menu closes on route change, `Escape` or an outside click, and locks page scrolling while open.
- There is no Download CV button or empty placeholder space in the header; the right side holds only the menu button on compact screens.

---

## Hero science visual

The right side of the home page hero is a single, large chemistry and nanotechnology illustration rather than a photograph. It combines 3D molecular structures and bonds, a faceted copper-doped nanoparticle cluster, laboratory glassware with clean water, a hexagonal nanomaterial lattice and subtle scientific particles on a deep teal (`#092F35`) and navy (`#102B46`) background with soft mint (`#69BDB2`) highlights.

No personal photograph, human portrait, avatar or AI-generated face is used anywhere on the site. The hero contains no profile-photo slot.

To update or restyle the illustration while keeping the same layout:

1. Replace `public/images/hero-chemistry-visual.png` with a new 4:5 image (keep the filename, or update the `src` in `src/components/visuals/HeroPortrait.jsx`).
2. Update the `alt` text in the same component so it still accurately describes the artwork.
3. Keep the colour tokens in `src/index.css` aligned with the artwork if the palette changes: `--color-teal-deep`, `--color-navy-deep` and `--color-mint`.

---

## Contact page and form

The Contact page includes:

- **Email** — `mailto:` link plus a **Copy** button (uses the Clipboard API with a fallback).
- **Phone / WhatsApp** — opens `https://wa.me/...` in a new tab with a pre-filled greeting.
- **Location** — Lahore, Pakistan.
- **Validated contact form** — name, email, subject and message, with inline errors, `aria-invalid` / `aria-describedby` wiring, focus on the first invalid field, and a live character count for the message.
  - Name: 2–80 characters
  - Email: required and must look like `name@example.com`
  - Subject: 3–120 characters
  - Message: 20–1,500 characters

### No backend is connected by default

There is no form backend in this repository. With no `VITE_CONTACT_ENDPOINT` configured:

1. A notice on the form clearly states **“Backend integration required for direct sending.”**
2. Validating a complete form shows a panel titled **“Message validated — backend integration required.”** explaining that nothing was sent automatically.
3. The visitor can then **Open email app** (a `mailto:` link with the subject, body, name and email pre-filled) or **Copy message**.

This keeps the form honest and useful without pretending a backend exists.

### Connecting a real backend

1. Copy `.env.example` to `.env.local` (or set the variable in your hosting provider) and assign:
   ```env
   VITE_CONTACT_ENDPOINT=https://your-form-endpoint.example/contact
   ```
2. The endpoint receives a `POST` request with JSON:
   ```json
   {
     "name": "Dr. Jane Doe",
     "email": "jane@example.org",
     "subject": "MSc research opportunity",
     "message": "Hello Fatima, ...",
     "submittedAt": "2026-01-01T12:00:00.000Z"
   }
   ```
   Headers: `Content-Type: application/json` and `Accept: application/json`.
3. Return a `2xx` status on success. Enable CORS if the endpoint is on a different origin from the site.
4. Restart the dev server or rebuild (`npm run build`).

With an endpoint configured, the form button changes to **Send Message**, disables while sending, shows a **Message sent** confirmation and clears the fields on success, or keeps the visitor's text and shows an error panel with a direct email link if the request fails. The amount of backend code needed is up to your provider — a serverless function, form service or API route all work as long as they accept the JSON above.

> `VITE_` variables are bundled into the browser build. Never put API secrets in `VITE_` variables; keep secrets on the server/function side.

---

## Deployment notes

- Run `npm run build`; the static site is written to `dist/`.
- Because the site uses browser routing, the host must rewrite unknown paths to `/index.html`:
  - **Vercel** — `vercel.json` is included with the rewrite.
  - **Netlify** — `public/_redirects` is included and copied into `dist/`.
  - **Other static hosts** (GitHub Pages, Cloudflare Pages, Apache, Nginx, etc.) — add an equivalent SPA fallback/rewrite to `index.html`.
- Deploying to a sub-path (for example a GitHub Pages project site) requires setting Vite's `base` and the router `basename`; the default configuration assumes the site is served from the domain root.

---

## Accessibility and motion

- Semantic landmarks (`header`, `nav`, `main`, `footer`), a skip link, breadcrumb on inner pages, `aria-current` on active navigation links and visible focus rings.
- Mobile menu closes on route change, `Escape` or outside click, locks page scrolling while open and restores focus to the toggle on `Escape`.
- Decorative canvases are `aria-hidden="true"` and `pointer-events-none`; every 3D card also has a flat, readable fallback.
- Under `prefers-reduced-motion: reduce`, the molecular scenes paint a single static frame, tilt cards and floating atoms stop, the hero light sweep stays hidden, motion-only accents in the project/shader animations (droplets, bubbles, vapour, scan line, ripple) remain at opacity 0, the gauge arc jumps to its final value, and scroll reveals / page transitions show content immediately.
- Form errors are announced with `role="alert"`, and status panels use `role="status"` / `aria-live`.
- Colour choices, keyboard navigation, focus management and 320px-wide layouts were reviewed as part of testing.

---

## Project structure

```text
.
├── public/
│   ├── cv/README.md              # Legacy CV publishing notes (no CV button on site)
│   ├── images/
│   │   └── hero-chemistry-visual.png  # Home hero science visual (4:5)
│   ├── favicon.svg
│   └── _redirects                # Netlify SPA fallback
├── src/
│   ├── components/
│   │   ├── layout/               # Navbar, Footer, Layout, CvModal (legacy, unused)
│   │   ├── ui/                   # Button, Container, Icon, Reveal, TiltCard, headings, PageIntro, GpaGauge, CtaBand (legacy, unused)…
│   │   └── visuals/              # ScienceScene, FloatingParticles, SignalBars, ProjectVisual, HeroPortrait, AdsorptionSchematic, MoleculeBackdrop (legacy, unused)
│   ├── data/portfolio.js         # All editable portfolio content
│   ├── lib/
│   │   ├── contactValidation.js  # Pure validation + mailto/message formatting helpers
│   │   └── iconMap.js            # Icon key → Lucide component
│   ├── pages/                    # Home, About, Research, Experience, Skills, Contact
│   ├── App.jsx                   # Routes
│   ├── main.jsx                  # React entry + BrowserRouter
│   └── index.css                 # Tailwind v4 theme tokens, base styles, 3D/animation utilities
├── .env.example                  # Optional VITE_CONTACT_ENDPOINT
├── eslint.config.js
├── index.html
├── vercel.json
├── vite.config.js
└── package.json
```

---

## Verification

The project was checked with:

- `npm run lint` — passes with no warnings/errors.
- `npm run build` — production build completes successfully.
- Headless Chrome (Playwright) at 1440, 1280, 1024, 768, 390 and 320px widths — **1,486 checks passed, 0 failed**:
  - all six routes render with correct titles, active navigation state, content and no horizontal overflow;
  - header uses the deep teal `#0b232c` background (`rgb(11, 35, 44)`), stays sticky, has no Download CV control or placeholder space;
  - active navigation underline is fully drawn with a gradient and shimmer; inactive underlines fade/grow on hover and hide on leave; the indicator follows route changes;
  - footer follows the reference layout (about 253px at 1280/1440, 424px at 390), uses the `#07161c` base, keeps the serif name, role tagline, email and `SITE` / `WORK` link columns (six pill links with the gradient underline only on the current page); the single credit link reads exactly **Powered by NovaroX Digital Company**, points to `https://www.novaroxdigital.com` in a new tab with `noopener noreferrer`, hides its "NovaroX Digital Company" tooltip by default, and on hover/focus shows the tooltip to the LEFT of the link on desktop (vertically centred), then hides it again on mouse leave (mobile focus shows it clear below the credit, inside the viewport and without overlapping);
  - the location reads only **Lahore, Pakistan** on Home, About and Contact, and "Akhtar" appears nowhere on the site;
  - decorative index numbering (01, 02, …) is removed from research-interest cards, coursework, page-intro cards and project cards;
  - removed content is absent on every page: Download CV/modal, home statistics strip, the Home hero "Open to Master's research opportunities" badge (and its dot/container), Professional Experience roles, "Open to opportunities" CTA bands and the Contact "Availability / Open to Master's research opportunities" card; the Home hero now starts directly with the name heading; Contact keeps only the Email, Phone/WhatsApp and Location cards followed by the form; Skills no longer repeats the projects;
  - Experience shows the intro plus a dedicated Projects section with exactly five cards, verbatim titles, the project date `05/07/2025 – 10/07/2025`, the three Conductometric Titration sub-items, five distinct animated SVG visuals at a readable size and at least eight running motion nodes per visual;
  - 3D layers: fixed global molecular scene plus in-page/footer scenes on every route, canvas resolution matches its layout box, the background scene visibly repaints between frames, card tilt follows the pointer into a `matrix3d` transform and eases back, hero atoms present, every page has floating particles (≥ 6) and aura layers (≥ 2), no inner grid/dot pattern elements remain;
  - Skills shows animated signal bars on the technical-skill cards and does not contain the removed "Academic projects" section;
  - desktop navigation, mobile menu (open/Escape/outside click/route change, links only, active gradient bar), browser back/forward and unknown-route redirect;
  - scroll-to-top on route change, scroll reveals and `prefers-reduced-motion` (static canvas frame, no tilt, no floating atoms, hidden hero light sweep, hidden motion-only project accents, content immediately visible);
  - contact form required/invalid/valid states, inline errors, focus management, prepared-message panel, email link, clipboard copy and character counter;
  - external links open safely and all internal links resolve.

The optional `VITE_CONTACT_ENDPOINT` request path was also exercised against a local mock endpoint, covering both a `2xx` success response and a `500` failure response (field clearing/preservation, error and success panels, and the direct-email fallback). Configure `.env.local` with your real endpoint to use it in production.
