# De los Santos Editorial Redesign — Design Spec

**Date:** 2026-06-04
**Owner:** Orlando Marrero (Nexino)
**Status:** Approved (brainstorm)
**Branch:** `client/de-los-santos-electrical` (existing) — continues on this branch
**Predecessor spec:** `2026-06-03-de-los-santos-site-design.md` (original tight-pitch site)

## 1. Goal

Replace the entire De los Santos Electrical landing page with an editorial / magazine-style redesign inspired by the NewDesignIdea mockup the user provided. Key visual elements: full-bleed photography, a large brand-color semi-circle on the right edge containing the primary phone CTA, a floating right-side label list (Residencial / Comercial / Industrial) that swaps the hero photo on hover, and three large editorial service sections that match the hovered labels.

The site keeps the `theme-sunset` preset, the Spanish language, the Server Action contact form with honeypot + rate limiting, and the Privacy/Terms pages. The redesign is purely visual + content reorganization.

## 2. Source materials (from `/Users/orlandomarrero/Desktop/Designs Nexino/`)

- `NewDesignIdea.png` — visual reference mockup (gold/red color blocking, right semi-circle, floating section labels)
- `electrician-construction-worker-with-beard-overalls-installation-sockets-home-renovation-concept.jpg` — close-up bearded electrician installing wall sockets → **Residencial**
- `getty-images-fsBhBDjxT-4-unsplash.jpg` — atmospheric warm-light bulb being installed → **Comercial**
- `raze-solar-GXLPLG3_Vf4-unsplash.jpg` — "AUTHORIZED INSTALLER" working on electrical panel → **Industrial**
- `sven-mieke-fteR0e2BzKo-unsplash.jpg` — pencil on architectural blueprint → **Certificaciones panel**

The original mockup's "deep red" represents the photos. The original mockup's "gold/mustard" maps to the existing `theme-sunset` brand color (coral → orange → amber gradient).

## 3. Decisions locked

| Dimension | Decision |
|---|---|
| Scope | Full landing page redesign (Hero + Servicios + Certificaciones + Por qué nosotros + FAQ + CTA + Contact + Footer) |
| Theme | `theme-sunset` (unchanged from current site) |
| Color mode | Light (unchanged) |
| Language | Spanish only (unchanged) |
| Services count | 3 (Residencial / Comercial / Industrial) — replaces the 6-tile services grid |
| Hero interaction | Hover Residencial/Comercial/Industrial → hero photo crossfades (300ms) to that service's photo. Click → smooth-scroll to that section |
| Right semi-circle | Visible on desktop, contains phone CTA + the 3 floating labels. Collapses to a stacked bottom panel on mobile |
| Compliance | Inherits security headers, privacy/terms pages, contact form security from existing site — no changes |

## 4. Component architecture

### 4.1 New components (in `src/components/sections/`)

**`EditorialHero`** — full-bleed hero with photo swap interaction
- Props: `{ eyebrow, title, defaultPhoto, services: { id, label, photo, alt }[], phoneLabel, phoneTel, services2HrefMap?: Record<id, string> }`
- Internals: `useState<activeServiceId | null>(null)` tracks which label is hovered/focused
- Renders:
  - `<section role="region" className="relative min-h-screen overflow-hidden">`
  - Layered images: each service photo is a `<Image>` stacked absolutely; the active one has `opacity-100`, others `opacity-0`. Transitions via `transition-opacity duration-300 ease-soft`. When `activeServiceId === null`, the `defaultPhoto` is at full opacity.
  - Dark linear gradient overlay (top-left → bottom-right) for text legibility
  - Left-aligned editorial title block (`Eyebrow`, `Title`)
  - Right-side `<aside>` containing the gold semi-circle (CSS: a div with `rounded-l-full` shape, `bg-gradient-brand`, anchored right edge, breaking out beyond viewport on its right side). Inside:
    - Stacked list of 3 `<button>` elements (one per service). Each button has `aria-pressed={activeServiceId === service.id}`, `aria-label={service.label}`. On hover/focus: `setActive(id)`. On blur/leave: `setActive(null)`. On click: `document.getElementById(service.id)?.scrollIntoView({behavior: 'smooth'})`.
    - Phone CTA: large bold `<a href={phoneTel} aria-label="Llamar a De los Santos Electrical al 787-466-0768">`
    - Small tagline at bottom
  - Respects `prefers-reduced-motion`: when on, replace `transition-opacity duration-300` with no transition (instant)
- Mobile (`<lg`): semi-circle becomes a bottom card; labels become a horizontal scrollable chip row; photo stays full-bleed

**`EditorialServiceSection`** — alternating photo + text editorial block
- Props: `{ id, number, title, lead, bullets: string[], photo, photoAlt, ctaLabel, ctaHref, photoSide: 'left' | 'right' }`
- Layout: 2-column grid on desktop (`lg:grid-cols-2`). On mobile: photo stacks on top of text.
- The photo column is full-bleed in the vertical direction (no padding), the text column has standard padding
- The number (`01`, `02`, `03`) renders as a massive `text-[8rem] lg:text-[12rem]` element with `bg-gradient-brand bg-clip-text text-transparent`, positioned absolutely behind the title (subtle background ornament)
- CTA button is the existing gradient Button component

**`CertificacionesPanel`** — secondary section with blueprint backdrop
- Props: `{ title, items: { title, description }[], photoAlt }`
- Renders a section with the blueprint photo as a partial backdrop (right 40% of viewport on desktop) and a brand-tinted gradient overlay
- Left side contains two stacked cards explaining "Certificaciones Eléctricas" and "Estimados Gratis"
- Acts as a visual rhythm break between the 3 service sections and the trust signals

### 4.2 Existing components — restyles only (no API changes)

- `Navbar` — visual: gold gradient strip at the very top (above the white navbar bar), 4px tall; rest unchanged
- `Features` — used for "¿Por qué nosotros?" only; restyle title to display weight
- `FAQ` — light restyle: section heading in display weight, accordion items get brand-tinted borders
- `CTASection` — bigger headline (`text-5xl lg:text-7xl`), tighter copy
- `ContactForm` — light restyle: input borders use brand color on focus (currently they do), section heading bigger
- `Footer` — light restyle: gold gradient strip at top of footer matches navbar strip; otherwise unchanged

### 4.3 Components removed from the page
- `Stats` — removed. The four non-numerical claims overlap with the trust signals in "¿Por qué nosotros?". Removing reduces redundancy.
- `Hero` (compound) — stays in the codebase but is no longer used on the home page. Becomes orphaned; can be deleted in a cleanup pass later. `ContactFormWrapper` continues in use (still wraps `ContactForm` to bridge the Server Action / Client Component boundary).

## 5. Page composition (top to bottom)

1. **Navbar** — gold strip + white bar with business name, links (Servicios, Nosotros, FAQ, Contacto), phone CTA
2. **EditorialHero** — full-bleed photo + right semi-circle + 3 service labels + phone CTA
3. **EditorialServiceSection** — `id="residencial"`, number 01, photo left, electrician photo
4. **EditorialServiceSection** — `id="comercial"`, number 02, photo right, bulb photo
5. **EditorialServiceSection** — `id="industrial"`, number 03, photo left, panel photo
6. **CertificacionesPanel** — blueprint backdrop, dual cards
7. **Features** — "¿Por qué nosotros?" (3 trust signals, restyled)
8. **FAQ** — Preguntas Frecuentes (restyled)
9. **CTASection** — "¿Necesitas un electricista hoy?"
10. **ContactForm** — Hablemos (Spanish labels, current Server Action)
11. **Footer** — gold strip + legal links + license placeholder + Spanish copyright

## 6. Photo pipeline

### 6.1 Asset preparation
- Place the 4 source JPGs in `~/service-template/public/images/source/` (not committed if very large)
- Optimize to WebP with reasonable max dimensions for web (1920px wide max for hero, 1200px for service photos)
- Final assets committed under `public/images/`:
  - `hero-residencial.webp` (1920×1280, ~150KB)
  - `hero-comercial.webp` (1920×1280, ~150KB)
  - `hero-industrial.webp` (1920×1280, ~150KB)
  - `certificaciones.webp` (1600×1067, ~120KB)
- JPG fallbacks kept alongside for browsers that don't support WebP (Next.js Image handles this automatically; we provide one format)
- Source license credits are documented in `public/images/CREDITS.md` (Unsplash + Pexels licensing terms)

### 6.2 Next.js Image usage
- Use `next/image` for all photos with `priority` on the hero photos (LCP), responsive `sizes` attribute, and `placeholder="blur"` with auto-generated blurDataURL for the in-component imports
- Alt text in Spanish, descriptive (e.g., "Electricista licenciado instalando tomacorrientes en una pared residencial")

### 6.3 CSP update
- The current CSP `img-src 'self' data: https://placehold.co` already covers `/public` (self) and blur placeholders (data:). No CSP change needed.

## 7. Spanish copy

### 7.1 Hero
- **Eyebrow:** `PERITO ELECTRICISTA · PUERTO RICO`
- **Title:** `Trabajos eléctricos seguros, certificados y bien hechos.`
- **Phone label inside semi-circle:** `Llamar 787-466-0768`
- **Tagline below phone:** `Estimados gratis · Toda PR`

### 7.2 Service sections

**01 Residencial**
- Lead: `Tu casa funciona con electricidad. Cuando algo falla o necesitas algo nuevo, queremos que sea seguro, esté al código y dure años — no semanas.`
- Bullets:
  - `Instalación y reemplazo de paneles eléctricos`
  - `Tomacorrientes, interruptores y abanicos de techo`
  - `Iluminación interior y exterior, dimmers y LED`
  - `Reparaciones de emergencia 24/7`
- CTA: `Llamar para estimado` → `tel:7874660768`

**02 Comercial**
- Lead: `Negocios, oficinas, locales, restaurantes y plazas. Trabajos diurnos o nocturnos para que tu operación no pare.`
- Bullets:
  - `Iluminación de locales y cartelería`
  - `Tomacorrientes especializados para equipos`
  - `Cumplimiento del código eléctrico para inspecciones`
  - `Mantenimiento preventivo programado`
- CTA: `Llamar para estimado` → `tel:7874660768`

**03 Industrial**
- Lead: `Fábricas, plantas y equipos de alto voltaje. Servicio especializado para entornos donde la confiabilidad y la seguridad no son negociables.`
- Bullets:
  - `Paneles industriales y subestaciones`
  - `Cableado de alta tensión`
  - `Sistemas de respaldo y generadores`
  - `Diagnóstico y resolución de fallas en línea`
- CTA: `Llamar para estimado` → `tel:7874660768`

### 7.3 Certificaciones panel
- **Section title:** `Más que electricidad`
- **Card 1 — Certificaciones Eléctricas:** `Para venta de propiedad, permisos de construcción, AAA e inspecciones. Cumplen con el código eléctrico vigente y vienen firmadas por perito licenciado.`
- **Card 2 — Estimados Gratis:** `Visita presencial o consulta por teléfono. Te decimos el costo antes de empezar — sin sorpresas, sin cargos ocultos.`

### 7.4 ¿Por qué nosotros? (unchanged copy)
Same three trust signals as the original site: Perito Licenciado, Certificaciones que Cumplen el Código, Estimados Honestos.

### 7.5 FAQ (unchanged copy)
Same 6 questions/answers as the original site.

### 7.6 CTA + Contact + Footer
Unchanged from original.

## 8. Interaction details

### 8.1 Hero label hover/click
- Mouse hover on a label → photo crossfades to that service's photo over 300ms with `--ease-soft`
- Mouse leave → photo crossfades back to default (electrician photo) over 300ms
- Keyboard focus on a label → same as hover (handled by `:focus-within` and JS state)
- Click on a label → smooth-scrolls to the matching section (`#residencial`, `#comercial`, `#industrial`)
- `prefers-reduced-motion: reduce` → crossfade duration becomes 0ms (instant swap)

### 8.2 Right semi-circle responsive behavior
- Desktop (`lg:` ≥1024px): semi-circle is `aspect-square` with `w-[60vw] max-w-[800px]`, anchored to `right-[-25%]` so half of it extends off-screen. The visible left edge curves elegantly into the photo area. Labels and CTA sit in the visible half.
- Tablet (`md:` 768–1023px): semi-circle becomes a smaller shape, anchored to `right-[-15%]`, more of it visible
- Mobile (`<md`): semi-circle is replaced by a stacked bottom panel with full-width rounded-top corners. The 3 labels become horizontal scroll chips. The phone CTA is a full-width button below the chips.

### 8.3 Service section editorial layout
- Desktop: 2-column grid. Photo column is `min-h-[80vh]`, full-bleed vertically (no padding). Text column has standard `px-8 py-20` padding.
- Mobile: photo on top (`aspect-[4/3]` to constrain height), text below. The huge background numeral ("01", "02", "03") still renders but smaller (`text-[6rem]` instead of `12rem`).

## 9. Accessibility

- Hero `<section role="region" aria-labelledby="hero-title">`
- Editorial title `<h1 id="hero-title">`
- Each label is a real `<button>` with `aria-pressed`, `aria-label`, and `aria-controls="hero-photo"` pointing to the photo container
- Photo container has `aria-live="polite"` and `aria-label` that updates with the active service ("Residencial: Electricista instalando tomacorrientes")
- Color contrast on label text (white-on-brand-gradient) verified ≥4.5:1; if any of the gradient stops fall below, add a subtle text shadow (`text-shadow: 0 1px 2px rgba(0,0,0,0.3)`)
- Phone CTA `aria-label="Llamar a De los Santos Electrical al 787-466-0768"`
- All photos: descriptive Spanish alt text, never empty
- Skip-to-content link still works (`#main` in layout)
- Keyboard nav: Tab through labels → hover-equivalent state shows; Enter/Space activates click (scroll to section)
- `prefers-reduced-motion` respected for crossfade AND for smooth-scroll (use `scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})`)

## 10. Performance

- Hero photos are critical (LCP candidates): `priority` on the default hero photo; the other two are eagerly loaded as soon as the page is interactive so hover swap doesn't show a loading flash
- Service section photos (same files reused): can be lazy-loaded; the browser cache will hit since they're the same URLs as the hero variants
- WebP for all photos (~70% size reduction vs JPG)
- Total page weight target: <800KB excluding fonts (mostly photos)

## 11. Migration steps (informs the plan)

1. Optimize the 4 photos to WebP and place in `public/images/`
2. Build `EditorialHero` component
3. Build `EditorialServiceSection` component
4. Build `CertificacionesPanel` component
5. Rewrite `app/page.tsx` to use the new composition
6. Light restyle of `Navbar`, `Footer` (gold strip), `Features`, `FAQ`, `CTASection`, `ContactForm` headings
7. Update navbar links from "¿Por qué nosotros?", "Preguntas Frecuentes", etc. to match new sections
8. Update `src/data/client.ts` to reflect the new 3-service structure + Spanish copy from §7
9. Verify build, all routes still 200, security headers still present
10. Lighthouse pass (accessibility ≥95, performance ≥85 — photos may reduce performance slightly vs original text-only)

## 12. Out of scope

- New photo shoots (using the 4 the user provided)
- Multi-language EN/ES toggle
- Real email send (still stubbed via Server Action)
- Dark mode (light only)
- Animations beyond hover crossfade + scroll-into-view
- Adding analytics / cookie banner
- Editing the nexino-ui main repo (changes are local to service-template's copy)

## 13. Verification

After implementation:
1. `npm run build` succeeds; routes `/`, `/privacy`, `/terminos` all build static
2. Home page renders all 11 sections in correct order with sunset theme
3. Hero photo swaps on hover over each of 3 labels; reverts on leave
4. Click on hero label smooth-scrolls to corresponding section
5. Each `#residencial`, `#comercial`, `#industrial` anchor exists and aligns at top of section on scroll
6. Mobile: semi-circle becomes bottom panel; labels are tappable; photo full-bleed
7. Security headers still present (`curl -I` on `npm run start`)
8. Lighthouse accessibility ≥95
9. `prefers-reduced-motion: reduce` (set in DevTools rendering tab) → photo swap is instant
10. Keyboard: Tab through hero labels; each gets a visible focus ring; Enter scrolls to section

## 14. Open items

None. All decisions are locked. Photo crop choices and exact section copy are settled per §7.
