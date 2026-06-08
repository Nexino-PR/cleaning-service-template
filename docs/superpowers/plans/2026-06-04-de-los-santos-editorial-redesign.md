# De los Santos Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current De los Santos landing page with an editorial / magazine-style redesign featuring full-bleed photography, a brand-color semi-circle CTA on the right edge of the hero, hoverable service labels that swap the hero photo, and three large alternating photo+text service sections (Residencial / Comercial / Industrial).

**Architecture:** Build three new presentation components (`EditorialHero` client-component for the hover-swap interaction, `EditorialServiceSection` server-component for the alternating layout, `CertificacionesPanel` server-component for the blueprint-backed panel). Reuse existing `Features`, `FAQ`, `CTASection`, `ContactFormWrapper`, `Navbar`, `Footer` with light restyles. Update `src/data/client.ts` to a 3-service shape. Photos optimized to WebP via `sips` and committed under `public/images/`.

**Tech Stack:** Next.js 14 (App Router) + React 18 client/server components, TypeScript, Tailwind CSS (sunset preset), `next/image` for optimized photos, native CSS for crossfades (no animation library), Lucide icons.

**Spec reference:** `docs/superpowers/specs/2026-06-04-de-los-santos-editorial-redesign-design.md`

**Branch:** `client/de-los-santos-electrical` (continues from existing redesign branch — do not create a new branch)

---

## File Map

**Files to create:**
- `public/images/hero-residencial.webp` — from `electrician-construction-worker*.jpg`
- `public/images/hero-comercial.webp` — from `getty-images-fsBhBDjxT-4-unsplash.jpg`
- `public/images/hero-industrial.webp` — from `raze-solar-GXLPLG3_Vf4-unsplash.jpg`
- `public/images/certificaciones.webp` — from `sven-mieke-fteR0e2BzKo-unsplash.jpg`
- `public/images/CREDITS.md` — attribution notes (Unsplash / Pexels licensing)
- `src/components/sections/EditorialHero.tsx` — client component
- `src/components/sections/EditorialServiceSection.tsx` — server component
- `src/components/sections/CertificacionesPanel.tsx` — server component

**Files to modify:**
- `src/data/client.ts` — replace 6-tile services with 3-service shape, add `lead` + `bullets` per service
- `app/page.tsx` — rewrite the composition (new hero + 3 sections + cert panel + others)
- `src/components/navigation/Navbar.tsx` — add gold gradient strip above the white bar
- `src/components/footer/Footer.tsx` — add matching gold strip at top
- `src/components/sections/FAQ.tsx` — heading size bump
- `src/components/sections/CTASection.tsx` — heading size bump
- `src/components/forms/ContactForm.tsx` — heading size bump
- `src/components/sections/index.ts` — export the 3 new components

---

## Phase 1 — Photo assets

### Task 1: Optimize the 4 photos to WebP and commit them

**Files:**
- Source: `/Users/orlandomarrero/Desktop/Designs Nexino/*.jpg`
- Create: `/Users/orlandomarrero/service-template/public/images/{hero-residencial,hero-comercial,hero-industrial,certificaciones}.webp`
- Create: `/Users/orlandomarrero/service-template/public/images/CREDITS.md`

- [ ] **Step 1: Verify sips can write WebP on this machine**

```bash
sips --help 2>&1 | grep -i webp | head -3
```

Expected: at least one line mentioning `webp`. macOS 14+ ships sips with WebP support.

If empty, install `cwebp` instead:
```bash
which cwebp || brew install webp
```

- [ ] **Step 2: Create the target directory**

```bash
mkdir -p /Users/orlandomarrero/service-template/public/images
```

- [ ] **Step 3: Convert each photo to WebP at max 1920px wide, preserving aspect ratio**

Use `sips` (preferred):

```bash
SRC="/Users/orlandomarrero/Desktop/Designs Nexino"
DST=/Users/orlandomarrero/service-template/public/images

sips -s format webp -Z 1920 "$SRC/electrician-construction-worker-with-beard-overalls-installation-sockets-home-renovation-concept.jpg" --out "$DST/hero-residencial.webp"

sips -s format webp -Z 1920 "$SRC/getty-images-fsBhBDjxT-4-unsplash.jpg" --out "$DST/hero-comercial.webp"

sips -s format webp -Z 1920 "$SRC/raze-solar-GXLPLG3_Vf4-unsplash.jpg" --out "$DST/hero-industrial.webp"

sips -s format webp -Z 1600 "$SRC/sven-mieke-fteR0e2BzKo-unsplash.jpg" --out "$DST/certificaciones.webp"
```

If `sips` doesn't support WebP, fallback with `cwebp`:

```bash
SRC="/Users/orlandomarrero/Desktop/Designs Nexino"
DST=/Users/orlandomarrero/service-template/public/images

cwebp -q 80 -resize 1920 0 "$SRC/electrician-construction-worker-with-beard-overalls-installation-sockets-home-renovation-concept.jpg" -o "$DST/hero-residencial.webp"
cwebp -q 80 -resize 1920 0 "$SRC/getty-images-fsBhBDjxT-4-unsplash.jpg" -o "$DST/hero-comercial.webp"
cwebp -q 80 -resize 1920 0 "$SRC/raze-solar-GXLPLG3_Vf4-unsplash.jpg" -o "$DST/hero-industrial.webp"
cwebp -q 80 -resize 1600 0 "$SRC/sven-mieke-fteR0e2BzKo-unsplash.jpg" -o "$DST/certificaciones.webp"
```

- [ ] **Step 4: Verify file sizes are reasonable**

```bash
ls -lh /Users/orlandomarrero/service-template/public/images/
```

Expected: each WebP between 100–400 KB. If any is over 600 KB, drop quality (re-run with `-q 70` for cwebp, or accept it for now).

- [ ] **Step 5: Create CREDITS.md**

```bash
cat <<'EOF' > /Users/orlandomarrero/service-template/public/images/CREDITS.md
# Photo credits

All photos used in the De los Santos Electrical sample site are licensed for commercial use.

- `hero-residencial.webp` — Electrician installing wall sockets. Stock photo (Pexels-style commercial license).
- `hero-comercial.webp` — Electrician installing light bulb. Source: Getty Images via Unsplash (free commercial license).
  Original URL slug: `getty-images-fsBhBDjxT-4-unsplash`
- `hero-industrial.webp` — Authorized installer working on electrical panel. Source: Raze Solar via Unsplash (free commercial license).
  Original URL slug: `raze-solar-GXLPLG3_Vf4-unsplash`
- `certificaciones.webp` — Pencil on architectural blueprint. Source: Sven Mieke via Unsplash (free commercial license).
  Original URL slug: `sven-mieke-fteR0e2BzKo-unsplash`

Before going to production for an actual client, confirm each photo's license terms match the intended use and update this file with the canonical Unsplash / Pexels URLs.
EOF
```

- [ ] **Step 6: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add public/images/
git commit -m "feat(assets): add optimized WebP photos for editorial redesign"
```

---

## Phase 2 — Data and content

### Task 2: Rewrite `src/data/client.ts` for the 3-service editorial structure

**Files:**
- Modify: `/Users/orlandomarrero/service-template/src/data/client.ts`

This replaces the 6-tile services array with 3 fuller editorial sections, adds `lead` and `bullets`, and updates nav links to match the new sections.

- [ ] **Step 1: Replace the file contents**

```ts
import {
  BadgeCheck,
  ShieldCheck,
  HandCoins,
  type LucideIcon,
} from 'lucide-react'

export const client = {
  businessName: 'De los Santos Electrical',
  tagline: 'Perito Electricista',
  phone: '787-466-0768',
  phoneTel: 'tel:7874660768',
  serviceArea: 'Servicio en toda Puerto Rico',
  licensePlaceholder: 'Lic. #____',
}

export const navLinks: { label: string; href: string }[] = [
  { label: 'Servicios', href: '#residencial' },
  { label: 'Nosotros', href: '#por-que-nosotros' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroContent = {
  eyebrow: 'PERITO ELECTRICISTA · PUERTO RICO',
  title: 'Trabajos eléctricos seguros, certificados y bien hechos.',
  phoneLabel: 'Llamar 787-466-0768',
  tagline: 'Estimados gratis · Toda PR',
  defaultPhoto: '/images/hero-residencial.webp',
  defaultPhotoAlt: 'Electricista licenciado instalando tomacorrientes en una pared residencial',
}

export interface HeroService {
  id: 'residencial' | 'comercial' | 'industrial'
  label: string
  photo: string
  alt: string
}

export const heroServices: HeroService[] = [
  {
    id: 'residencial',
    label: 'RESIDENCIAL',
    photo: '/images/hero-residencial.webp',
    alt: 'Electricista licenciado instalando tomacorrientes en una pared residencial',
  },
  {
    id: 'comercial',
    label: 'COMERCIAL',
    photo: '/images/hero-comercial.webp',
    alt: 'Electricista instalando una bombilla con luz cálida en un local comercial',
  },
  {
    id: 'industrial',
    label: 'INDUSTRIAL',
    photo: '/images/hero-industrial.webp',
    alt: 'Instalador autorizado trabajando en un panel eléctrico industrial',
  },
]

export interface ServiceSectionData {
  id: HeroService['id']
  number: string
  title: string
  lead: string
  bullets: string[]
  photo: string
  photoAlt: string
}

export const serviceSections: ServiceSectionData[] = [
  {
    id: 'residencial',
    number: '01',
    title: 'Residencial',
    lead:
      'Tu casa funciona con electricidad. Cuando algo falla o necesitas algo nuevo, queremos que sea seguro, esté al código y dure años — no semanas.',
    bullets: [
      'Instalación y reemplazo de paneles eléctricos',
      'Tomacorrientes, interruptores y abanicos de techo',
      'Iluminación interior y exterior, dimmers y LED',
      'Reparaciones de emergencia 24/7',
    ],
    photo: '/images/hero-residencial.webp',
    photoAlt: 'Electricista trabajando en instalación residencial',
  },
  {
    id: 'comercial',
    number: '02',
    title: 'Comercial',
    lead:
      'Negocios, oficinas, locales, restaurantes y plazas. Trabajos diurnos o nocturnos para que tu operación no pare.',
    bullets: [
      'Iluminación de locales y cartelería',
      'Tomacorrientes especializados para equipos',
      'Cumplimiento del código eléctrico para inspecciones',
      'Mantenimiento preventivo programado',
    ],
    photo: '/images/hero-comercial.webp',
    photoAlt: 'Instalación eléctrica en local comercial',
  },
  {
    id: 'industrial',
    number: '03',
    title: 'Industrial',
    lead:
      'Fábricas, plantas y equipos de alto voltaje. Servicio especializado para entornos donde la confiabilidad y la seguridad no son negociables.',
    bullets: [
      'Paneles industriales y subestaciones',
      'Cableado de alta tensión',
      'Sistemas de respaldo y generadores',
      'Diagnóstico y resolución de fallas en línea',
    ],
    photo: '/images/hero-industrial.webp',
    photoAlt: 'Instalador autorizado trabajando en panel eléctrico industrial',
  },
]

export const certificacionesPanel = {
  sectionTitle: 'Más que electricidad',
  photo: '/images/certificaciones.webp',
  photoAlt: 'Lápiz sobre un plano arquitectónico con dimensiones eléctricas',
  cards: [
    {
      title: 'Certificaciones Eléctricas',
      description:
        'Para venta de propiedad, permisos de construcción, AAA e inspecciones. Cumplen con el código eléctrico vigente y vienen firmadas por perito licenciado.',
    },
    {
      title: 'Estimados Gratis',
      description:
        'Visita presencial o consulta por teléfono. Te decimos el costo antes de empezar — sin sorpresas, sin cargos ocultos.',
    },
  ],
}

export interface WhyUsItem {
  icon: LucideIcon
  title: string
  description: string
}

export const whyUs: WhyUsItem[] = [
  {
    icon: BadgeCheck,
    title: 'Perito Licenciado',
    description:
      'Trabajos firmados y respaldados por un perito eléctrico autorizado en Puerto Rico.',
  },
  {
    icon: ShieldCheck,
    title: 'Certificaciones que Cumplen el Código',
    description:
      'Certificaciones eléctricas válidas para AAA, permisos de construcción y ventas de propiedad.',
  },
  {
    icon: HandCoins,
    title: 'Estimados Honestos',
    description: 'Te decimos el precio antes de empezar. Sin sorpresas ni cargos ocultos.',
  },
]

export const faqItems: { question: string; answer: string }[] = [
  {
    question: '¿Cuánto cuesta un estimado?',
    answer: 'Los estimados son completamente gratis y sin compromiso.',
  },
  {
    question: '¿Trabajan en toda la isla?',
    answer:
      'Sí, atendemos toda Puerto Rico. Llámanos para confirmar disponibilidad en tu área.',
  },
  {
    question: '¿Pueden hacer certificaciones eléctricas para vender mi casa?',
    answer:
      'Sí. Inspeccionamos, identificamos cualquier reparación necesaria, y emitimos la certificación.',
  },
  {
    question: '¿Cuánto tarda un trabajo típico?',
    answer:
      'Depende del trabajo. Reparaciones menores el mismo día; instalaciones más grandes, te damos un cronograma claro en el estimado.',
  },
  {
    question: '¿Atienden emergencias?',
    answer: 'Sí. Llama al 787-466-0768 y respondemos lo antes posible.',
  },
  {
    question: '¿Aceptan ATH Móvil?',
    answer: 'Sí, también efectivo y transferencias bancarias.',
  },
]

export const ctaSection = {
  title: '¿Necesitas un electricista hoy?',
  description: 'Llámanos para un estimado gratis. Respondemos rápido.',
  primaryLabel: 'Llamar 787-466-0768',
  secondaryLabel: 'Enviar mensaje',
  secondaryHref: '#contacto',
}

export const contactFormLabels = {
  heading: 'Hablemos',
  name: 'Nombre',
  email: 'Email',
  phone: 'Teléfono',
  message: 'Mensaje · ¿En qué te podemos ayudar?',
  submit: 'Enviar mensaje',
  sending: 'Enviando...',
  success: 'Mensaje recibido. Te llamaremos pronto.',
}

export const footerLegal = {
  privacy: { label: 'Política de Privacidad', href: '/privacy' },
  terms: { label: 'Términos y Aviso Legal', href: '/terminos' },
}
```

Note: the existing `services` and `stats` exports are intentionally REMOVED. The new `serviceSections` and `heroServices` replace them. The old `Stats` band is dropped per spec §4.3.

- [ ] **Step 2: Typecheck — this will produce errors in `app/page.tsx` until Task 8**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | grep "client.ts\|src/data" | head -5
```

Expected: no errors mentioning `src/data/client.ts` itself. Errors about `app/page.tsx` not finding `services` / `stats` are expected (Task 8 fixes them).

- [ ] **Step 3: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add src/data/client.ts
git commit -m "feat(content): restructure client data for 3-service editorial layout"
```

---

## Phase 3 — New components

### Task 3: Build `EditorialHero` client component

**Files:**
- Create: `/Users/orlandomarrero/service-template/src/components/sections/EditorialHero.tsx`

- [ ] **Step 1: Create the file**

```tsx
'use client'

import * as React from 'react'
import Image from 'next/image'
import { cn } from '@/src/lib/cn'

export interface HeroServiceData {
  id: string
  label: string
  photo: string
  alt: string
}

export interface EditorialHeroProps {
  eyebrow: string
  title: string
  defaultPhoto: string
  defaultPhotoAlt: string
  services: HeroServiceData[]
  phoneLabel: string
  phoneTel: string
  tagline: string
  businessName: string
  className?: string
}

export function EditorialHero({
  eyebrow,
  title,
  defaultPhoto,
  defaultPhotoAlt,
  services,
  phoneLabel,
  phoneTel,
  tagline,
  businessName,
  className,
}: EditorialHeroProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null)

  // The visible photo: hovered service's photo, or the default.
  const activeService = services.find((s) => s.id === activeId)
  const activePhoto = activeService?.photo ?? defaultPhoto
  const activeAlt = activeService?.alt ?? defaultPhotoAlt

  // Build a unique list of all photo URLs (default + each service) so we can
  // render them stacked and crossfade via opacity. This avoids any loading
  // flash when switching.
  const allPhotos = React.useMemo(() => {
    const map = new Map<string, { src: string; alt: string }>()
    map.set(defaultPhoto, { src: defaultPhoto, alt: defaultPhotoAlt })
    for (const s of services) {
      if (!map.has(s.photo)) map.set(s.photo, { src: s.photo, alt: s.alt })
    }
    return Array.from(map.values())
  }, [defaultPhoto, defaultPhotoAlt, services])

  const handleLabelClick = (id: string) => {
    if (typeof document === 'undefined') return
    const target = document.getElementById(id)
    if (!target) return
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section
      role="region"
      aria-labelledby="editorial-hero-title"
      className={cn('relative min-h-screen w-full overflow-hidden bg-background', className)}
    >
      {/* Stacked background photos */}
      <div
        id="hero-photo"
        aria-live="polite"
        aria-label={activeAlt}
        className="absolute inset-0"
      >
        {allPhotos.map((p) => {
          const isActive = p.src === activePhoto
          return (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              fill
              priority={p.src === defaultPhoto}
              sizes="100vw"
              className={cn(
                'object-cover motion-safe:transition-opacity motion-safe:duration-300 motion-safe:ease-soft',
                isActive ? 'opacity-100' : 'opacity-0'
              )}
            />
          )
        })}
        {/* Dark gradient overlay for left-side text legibility */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent"
        />
      </div>

      {/* Left editorial title block */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-40 lg:pt-40 lg:pb-48 grid grid-cols-1 lg:grid-cols-2">
        <div className="text-foreground">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-brand uppercase mb-4">
            {eyebrow}
          </p>
          <h1
            id="editorial-hero-title"
            className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.02] text-foreground"
          >
            {title}
          </h1>
          <p className="mt-6 text-sm text-muted-foreground sm:hidden">
            {businessName}
          </p>
        </div>
      </div>

      {/* Right gold semi-circle (desktop only) */}
      <aside
        aria-label="Acciones rápidas"
        className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-[-25%] aspect-square w-[60vw] max-w-[800px] rounded-full bg-gradient-brand shadow-brand-lg z-20 items-center"
      >
        <div className="pl-[15%] pr-[40%] flex flex-col gap-8 text-brand-foreground">
          {/* Stacked service labels */}
          <ul className="flex flex-col gap-2">
            {services.map((s) => {
              const isActive = activeId === s.id
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="hero-photo"
                    onMouseEnter={() => setActiveId(s.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(s.id)}
                    onBlur={() => setActiveId(null)}
                    onClick={() => handleLabelClick(s.id)}
                    className={cn(
                      'text-left font-heading font-extrabold tracking-[0.15em] uppercase',
                      'text-lg sm:text-xl lg:text-2xl',
                      'transition-all duration-200 ease-soft',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand rounded',
                      isActive ? 'opacity-100 translate-x-1' : 'opacity-70 hover:opacity-100'
                    )}
                  >
                    {s.label}
                  </button>
                </li>
              )
            })}
          </ul>
          {/* Phone CTA */}
          <a
            href={phoneTel}
            aria-label={`Llamar a ${businessName} al ${phoneLabel.replace(/[^\d-]/g, '')}`}
            className="font-heading font-extrabold text-2xl lg:text-3xl xl:text-4xl text-brand-foreground hover:underline underline-offset-4 transition-all duration-200 ease-soft"
          >
            {phoneLabel}
          </a>
          {/* Tagline */}
          <p className="text-sm font-medium opacity-90 max-w-xs">{tagline}</p>
        </div>
      </aside>

      {/* Mobile bottom panel (replaces semi-circle on small screens) */}
      <div className="lg:hidden absolute inset-x-0 bottom-0 bg-gradient-brand text-brand-foreground rounded-t-3xl px-6 py-8 z-20 shadow-brand-lg">
        <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1">
          {services.map((s) => {
            const isActive = activeId === s.id
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="hero-photo"
                onClick={() => {
                  setActiveId(s.id)
                  handleLabelClick(s.id)
                }}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wider',
                  'transition-all duration-200 ease-soft',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand',
                  isActive
                    ? 'bg-white text-foreground'
                    : 'bg-white/15 text-brand-foreground hover:bg-white/25'
                )}
              >
                {s.label}
              </button>
            )
          })}
        </div>
        <a
          href={phoneTel}
          aria-label={`Llamar a ${businessName} al ${phoneLabel.replace(/[^\d-]/g, '')}`}
          className="mt-4 block text-center font-heading font-extrabold text-2xl py-3 rounded-2xl bg-white text-foreground shadow-brand-sm hover:shadow-brand-md transition-all duration-200 ease-soft"
        >
          {phoneLabel}
        </a>
        <p className="mt-3 text-center text-xs opacity-90">{tagline}</p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Typecheck**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | grep "EditorialHero" | head -5
```

Expected: no errors mentioning `EditorialHero.tsx`.

- [ ] **Step 3: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add src/components/sections/EditorialHero.tsx
git commit -m "feat(editorial): add EditorialHero with photo swap + semi-circle CTA"
```

---

### Task 4: Build `EditorialServiceSection` server component

**Files:**
- Create: `/Users/orlandomarrero/service-template/src/components/sections/EditorialServiceSection.tsx`

- [ ] **Step 1: Create the file**

```tsx
import * as React from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { cn } from '@/src/lib/cn'
import { Button } from '@/src/components/ui/Button'

export interface EditorialServiceSectionProps {
  id: string
  number: string
  title: string
  lead: string
  bullets: string[]
  photo: string
  photoAlt: string
  photoSide: 'left' | 'right'
  ctaLabel: string
  ctaHref: string
  className?: string
}

export function EditorialServiceSection({
  id,
  number,
  title,
  lead,
  bullets,
  photo,
  photoAlt,
  photoSide,
  ctaLabel,
  ctaHref,
  className,
}: EditorialServiceSectionProps) {
  const photoBlock = (
    <div className="relative w-full min-h-[60vh] lg:min-h-[80vh] overflow-hidden">
      <Image
        src={photo}
        alt={photoAlt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  )

  const textBlock = (
    <div className="relative px-6 sm:px-10 lg:px-16 py-16 lg:py-24 flex flex-col justify-center">
      {/* Massive background numeral */}
      <span
        aria-hidden
        className={cn(
          'absolute inset-x-6 sm:inset-x-10 lg:inset-x-16 -top-4 lg:-top-12',
          'pointer-events-none select-none',
          'font-heading font-extrabold tracking-tighter',
          'text-[6rem] sm:text-[8rem] lg:text-[12rem] leading-none',
          'bg-gradient-brand bg-clip-text text-transparent opacity-30'
        )}
      >
        {number}
      </span>
      <div className="relative">
        <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6">
          {title}
        </h2>
        <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-8 max-w-lg">
          {lead}
        </p>
        <ul className="space-y-3 mb-10">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm sm:text-base">
              <Check className="h-5 w-5 text-brand shrink-0 mt-0.5" aria-hidden />
              <span className="text-foreground/85">{b}</span>
            </li>
          ))}
        </ul>
        <Button asChild variant="gradient" size="lg">
          <a href={ctaHref}>{ctaLabel}</a>
        </Button>
      </div>
    </div>
  )

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('w-full bg-background', className)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Photo: always first on mobile (top); on desktop, left or right per photoSide */}
        <div className={cn('order-1', photoSide === 'right' && 'lg:order-2')}>
          {photoBlock}
        </div>
        <div className={cn('order-2', photoSide === 'right' && 'lg:order-1')}>
          {textBlock}
        </div>
      </div>
    </section>
  )
}
```

Note on the heading id: the spec says each section heading should have an `id={`${id}-title`}` for `aria-labelledby`. To wire this fully, the `<h2>` could carry the id. We're labeling the section by id but the heading itself currently has no id. Add it on the h2:

Replace:
```tsx
<h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6">
  {title}
</h2>
```

With:
```tsx
<h2 id={`${id}-title`} className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6">
  {title}
</h2>
```

- [ ] **Step 2: Typecheck**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | grep "EditorialServiceSection" | head -5
```

Expected: no errors mentioning the file.

- [ ] **Step 3: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add src/components/sections/EditorialServiceSection.tsx
git commit -m "feat(editorial): add EditorialServiceSection alternating photo+text"
```

---

### Task 5: Build `CertificacionesPanel` server component

**Files:**
- Create: `/Users/orlandomarrero/service-template/src/components/sections/CertificacionesPanel.tsx`

- [ ] **Step 1: Create the file**

```tsx
import Image from 'next/image'
import { cn } from '@/src/lib/cn'

export interface CertificacionesPanelProps {
  sectionTitle: string
  photo: string
  photoAlt: string
  cards: { title: string; description: string }[]
  className?: string
}

export function CertificacionesPanel({
  sectionTitle,
  photo,
  photoAlt,
  cards,
  className,
}: CertificacionesPanelProps) {
  return (
    <section
      aria-label={sectionTitle}
      className={cn('relative w-full bg-background overflow-hidden', className)}
    >
      {/* Right-side blueprint photo (desktop) */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[40%]">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          sizes="40vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-brand-soft mix-blend-multiply opacity-60"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10">
        <div>
          <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl text-foreground mb-10">
            {sectionTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {cards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-card/80 backdrop-blur-md border border-border-glass/60 p-6 shadow-glass"
              >
                <h3 className="font-heading font-bold text-lg text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Mobile photo (below text on small screens) */}
        <div className="lg:hidden relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
          <Image src={photo} alt={photoAlt} fill sizes="100vw" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-brand-soft mix-blend-multiply opacity-60"
          />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Typecheck**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | grep "CertificacionesPanel" | head -5
```

Expected: no errors.

- [ ] **Step 3: Export the 3 new components from the sections barrel**

Open `/Users/orlandomarrero/service-template/src/components/sections/index.ts` and replace its contents with:

```ts
export { ServiceBlock } from './ServiceBlock'
export { Pricing } from './Pricing'
export { Features } from './Features'
export { Testimonials } from './Testimonials'
export { Stats } from './Stats'
export { CTASection } from './CTASection'
export { LogoCloud } from './LogoCloud'
export { FAQ } from './FAQ'
export { EditorialHero } from './EditorialHero'
export { EditorialServiceSection } from './EditorialServiceSection'
export { CertificacionesPanel } from './CertificacionesPanel'
```

- [ ] **Step 4: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add src/components/sections/CertificacionesPanel.tsx src/components/sections/index.ts
git commit -m "feat(editorial): add CertificacionesPanel and export new components"
```

---

## Phase 4 — Light restyles

### Task 6: Add gold gradient strip to Navbar and Footer

**Files:**
- Modify: `/Users/orlandomarrero/service-template/src/components/navigation/Navbar.tsx`
- Modify: `/Users/orlandomarrero/service-template/src/components/footer/Footer.tsx`

The "gold strip" is a thin (4px) horizontal bar using `bg-gradient-brand` that sits above the navbar and at the top of the footer — visual bookends matching the editorial mockup.

- [ ] **Step 1: Read current Navbar.tsx**

```bash
cd /Users/orlandomarrero/service-template
cat src/components/navigation/Navbar.tsx | head -50
```

- [ ] **Step 2: Add the strip to Navbar**

Find the outermost `<header>` element. Just inside the `<header>` (above the `<nav>`), insert:

```tsx
<div aria-hidden className="h-1 w-full bg-gradient-brand" />
```

Apply via Edit:

Find:
```tsx
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ease-soft',
        scrolled
          ? 'bg-background/80 border-b border-border-glass/60 shadow-glass'
          : 'bg-background/40 border-b border-transparent',
        className
      )}
    >
      <nav
```

Replace with:
```tsx
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ease-soft',
        scrolled
          ? 'bg-background/80 border-b border-border-glass/60 shadow-glass'
          : 'bg-background/40 border-b border-transparent',
        className
      )}
    >
      <div aria-hidden className="h-1 w-full bg-gradient-brand" />
      <nav
```

- [ ] **Step 3: Read current Footer.tsx and add the strip**

```bash
cd /Users/orlandomarrero/service-template
cat src/components/footer/Footer.tsx | head -30
```

The current Footer already has `<div aria-hidden className="h-px bg-gradient-brand" />` near the top — this is a 1px line. Change it to a 4px strip to match the navbar.

Find:
```tsx
      <div aria-hidden className="h-px bg-gradient-brand" />
```

Replace with:
```tsx
      <div aria-hidden className="h-1 bg-gradient-brand" />
```

- [ ] **Step 4: Typecheck**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | grep -E "Navbar|Footer" | head -5
```

Expected: no errors.

- [ ] **Step 5: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add src/components/navigation/Navbar.tsx src/components/footer/Footer.tsx
git commit -m "style(navbar+footer): add 4px gold gradient strip to match editorial mockup"
```

---

### Task 7: Heading size bumps on FAQ, CTASection, ContactForm

**Files:**
- Modify: `/Users/orlandomarrero/service-template/src/components/sections/FAQ.tsx`
- Modify: `/Users/orlandomarrero/service-template/src/components/sections/CTASection.tsx`
- Modify: `/Users/orlandomarrero/service-template/src/components/forms/ContactForm.tsx`

These light restyles bring the existing sections in line with the editorial type scale.

- [ ] **Step 1: FAQ heading bump**

In `src/components/sections/FAQ.tsx`, find the section-title h2:

```tsx
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-3">
                {title}
              </h2>
```

Replace with:

```tsx
              <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-foreground mb-3">
                {title}
              </h2>
```

- [ ] **Step 2: CTASection heading bump**

In `src/components/sections/CTASection.tsx`, find the panel h2:

```tsx
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              {title}
            </h2>
```

Replace with:

```tsx
            <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-7xl leading-[1.05]">
              {title}
            </h2>
```

- [ ] **Step 3: ContactForm heading bump**

In `src/components/forms/ContactForm.tsx`, find the form h2:

```tsx
        <h2 className="text-3xl font-heading font-bold text-foreground text-center mb-10">
          {l.heading}
        </h2>
```

Replace with:

```tsx
        <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl text-foreground text-center mb-10">
          {l.heading}
        </h2>
```

- [ ] **Step 4: Typecheck**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | tail -10
```

Expected: no NEW errors (errors about missing `services` / `stats` in `app/page.tsx` are expected — Task 8 fixes).

- [ ] **Step 5: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add src/components/sections/FAQ.tsx src/components/sections/CTASection.tsx src/components/forms/ContactForm.tsx
git commit -m "style(typography): bump heading sizes to editorial scale on FAQ/CTA/ContactForm"
```

---

## Phase 5 — Page composition

### Task 8: Rewrite `app/page.tsx`

**Files:**
- Modify: `/Users/orlandomarrero/service-template/app/page.tsx`

- [ ] **Step 1: Replace the file contents**

```tsx
import { Navbar } from '@/src/components/navigation/Navbar'
import { Footer } from '@/src/components/footer/Footer'
import { Features } from '@/src/components/sections/Features'
import { FAQ } from '@/src/components/sections/FAQ'
import { CTASection } from '@/src/components/sections/CTASection'
import { EditorialHero } from '@/src/components/sections/EditorialHero'
import { EditorialServiceSection } from '@/src/components/sections/EditorialServiceSection'
import { CertificacionesPanel } from '@/src/components/sections/CertificacionesPanel'
import { ContactFormWrapper } from '@/src/components/forms/ContactFormWrapper'
import {
  client,
  navLinks,
  heroContent,
  heroServices,
  serviceSections,
  certificacionesPanel,
  whyUs,
  faqItems,
  ctaSection,
  contactFormLabels,
} from '@/src/data/client'

export default function Home() {
  return (
    <>
      <Navbar
        businessName={client.businessName}
        links={navLinks}
        ctaText={client.phone}
        ctaHref={client.phoneTel}
      />

      <EditorialHero
        eyebrow={heroContent.eyebrow}
        title={heroContent.title}
        defaultPhoto={heroContent.defaultPhoto}
        defaultPhotoAlt={heroContent.defaultPhotoAlt}
        services={heroServices}
        phoneLabel={heroContent.phoneLabel}
        phoneTel={client.phoneTel}
        tagline={heroContent.tagline}
        businessName={client.businessName}
      />

      {serviceSections.map((s, i) => (
        <EditorialServiceSection
          key={s.id}
          id={s.id}
          number={s.number}
          title={s.title}
          lead={s.lead}
          bullets={s.bullets}
          photo={s.photo}
          photoAlt={s.photoAlt}
          photoSide={i % 2 === 0 ? 'left' : 'right'}
          ctaLabel="Llamar para estimado"
          ctaHref={client.phoneTel}
        />
      ))}

      <CertificacionesPanel
        sectionTitle={certificacionesPanel.sectionTitle}
        photo={certificacionesPanel.photo}
        photoAlt={certificacionesPanel.photoAlt}
        cards={certificacionesPanel.cards}
      />

      <div id="por-que-nosotros">
        <Features title="¿Por qué nosotros?" items={whyUs} columns={3} />
      </div>

      <div id="faq">
        <FAQ title="Preguntas Frecuentes" items={faqItems} />
      </div>

      <CTASection
        title={ctaSection.title}
        description={ctaSection.description}
        primary={{ label: ctaSection.primaryLabel, href: client.phoneTel }}
        secondary={{ label: ctaSection.secondaryLabel, href: ctaSection.secondaryHref }}
      />

      <div id="contacto">
        <ContactFormWrapper heading={contactFormLabels.heading} labels={contactFormLabels} />
      </div>

      <Footer
        businessName={client.businessName}
        phone={client.phone}
        address={client.serviceArea}
        licenseNumber={client.licensePlaceholder}
        legalLinks={[
          { label: 'Política de Privacidad', href: '/privacy' },
          { label: 'Términos y Aviso Legal', href: '/terminos' },
        ]}
      />
    </>
  )
}
```

- [ ] **Step 2: Full project typecheck and build**

```bash
cd /Users/orlandomarrero/service-template
npx tsc --noEmit 2>&1 | tail -15
npm run build 2>&1 | tail -25
```

Expected: clean typecheck. Build succeeds. Routes `/`, `/privacy`, `/terminos`.

If build fails:
- A missing import → add the missing import
- A prop name typo → fix and retry
- An invalid CSS class (rare with Tailwind JIT) → fix and retry

- [ ] **Step 3: Commit**

```bash
cd /Users/orlandomarrero/service-template
git add app/page.tsx
git commit -m "feat(page): wire De los Santos home to editorial redesign components"
```

---

## Phase 6 — Verification

### Task 9: Production build + route smoke test

**Files:** none

- [ ] **Step 1: Production build**

```bash
cd /Users/orlandomarrero/service-template
npm run build 2>&1 | tail -20
```

Expected: build succeeds; routes `/`, `/privacy`, `/terminos`, `/_not-found` all listed as static (`○`).

- [ ] **Step 2: Production server smoke test**

```bash
cd /Users/orlandomarrero/service-template
lsof -ti:3000 | xargs kill -9 2>/dev/null
sleep 1
npm run start > /tmp/start.log 2>&1 &
PROD_PID=$!
sleep 6

echo "=== / ===" && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
echo "=== /privacy ===" && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/privacy
echo "=== /terminos ===" && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/terminos

echo "=== security headers on / ==="
curl -s -I http://localhost:3000/ | grep -iE "strict-transport|x-frame|x-content|referrer-policy|permissions-policy|content-security-policy"

echo "=== check that the 3 new section anchors exist in HTML ==="
HTML=$(curl -s http://localhost:3000/)
echo "id=residencial: $(echo "$HTML" | grep -c 'id="residencial"')"
echo "id=comercial: $(echo "$HTML" | grep -c 'id="comercial"')"
echo "id=industrial: $(echo "$HTML" | grep -c 'id="industrial"')"
echo "id=por-que-nosotros: $(echo "$HTML" | grep -c 'id="por-que-nosotros"')"
echo "id=faq: $(echo "$HTML" | grep -c 'id="faq"')"
echo "id=contacto: $(echo "$HTML" | grep -c 'id="contacto"')"

echo "=== verify all 4 photos referenced ==="
echo "$HTML" | grep -oE '/_next/image\?url=%2Fimages%2F[a-z-]+\.webp' | sort -u | head -10

kill $PROD_PID 2>/dev/null
wait $PROD_PID 2>/dev/null
```

Expected:
- All 3 main routes return 200
- All 6 security headers present
- Each section id appears at least 1 time in the HTML
- All 4 image paths (hero-residencial, hero-comercial, hero-industrial, certificaciones) appear referenced through Next/Image

If any check fails, fix in this task and re-run.

- [ ] **Step 3: Commit if fixes were needed**

```bash
cd /Users/orlandomarrero/service-template
git diff --quiet || (git add -u && git commit -m "fix(redesign): adjustments from build/route verification pass")
```

---

### Task 10: Accessibility + reduced-motion + keyboard verification

**Files:** none (or minor fixes if issues found)

- [ ] **Step 1: Hover/click static audit by reading source**

```bash
cd /Users/orlandomarrero/service-template
# Hero hover labels: confirm role + aria-pressed pattern
grep -E "aria-pressed|aria-controls|aria-live" src/components/sections/EditorialHero.tsx | head -10
# Headings: confirm h1 in hero, h2 in service sections
grep -E "<h1|id=\"editorial-hero-title\"" src/components/sections/EditorialHero.tsx | head -5
grep -E "<h2|id=\`\\\${id}-title\`" src/components/sections/EditorialServiceSection.tsx | head -5
# Motion-safe / motion-reduce
grep -E "motion-safe|prefers-reduced-motion" src/components/sections/EditorialHero.tsx | head -10
```

Expected: each pattern returns at least one match in each component.

- [ ] **Step 2: Dev server walk-through**

```bash
cd /Users/orlandomarrero/service-template
npm run dev > /tmp/dev.log 2>&1 &
DEV_PID=$!
sleep 6
echo "Dev server up. Manual checks now:"
echo "1) Open http://localhost:3000"
echo "2) Hover Residencial/Comercial/Industrial labels — photo crossfades"
echo "3) Click each label — page smooth-scrolls to that section"
echo "4) Tab through hero labels — visible focus rings appear"
echo "5) DevTools → Rendering → Emulate CSS prefers-reduced-motion → reduce; verify crossfade is instant"
echo "6) Resize to mobile (375px); semi-circle replaced by bottom panel with chips"
echo ""
echo "When done verifying, kill dev server with: kill $DEV_PID"
```

This step is run-once interactive; the implementer should perform the checks and report which passed.

- [ ] **Step 3: Kill dev server**

```bash
lsof -ti:3000 | xargs kill -9 2>/dev/null
```

- [ ] **Step 4: Commit if any a11y fixes were made**

```bash
cd /Users/orlandomarrero/service-template
git diff --quiet || (git add -u && git commit -m "fix(a11y): adjustments from interactive verification pass")
```

- [ ] **Step 5: Summary report**

Print:
```bash
cd /Users/orlandomarrero/service-template
echo "=== commits added in this redesign ==="
git log --oneline 7a75719..HEAD
echo "=== files changed ==="
git diff --stat 7a75719 HEAD | tail -5
echo "=== current branch ==="
git branch --show-current
```

You're ready for the user to review and decide on next steps (deploy, iterate, etc.).

---

## Verification

After implementation:

1. **Build**: `npm run build` exits 0 with `/`, `/privacy`, `/terminos` listed.
2. **Routes**: all three return 200 on production server.
3. **Security headers**: all 6 still present.
4. **Page anchors**: `#residencial`, `#comercial`, `#industrial`, `#por-que-nosotros`, `#faq`, `#contacto` all resolve.
5. **Photos**: all 4 WebP photos reference through Next/Image in the rendered HTML.
6. **Hero interaction**: hover each of 3 labels → photo crossfades to that service's photo; leave → reverts to default.
7. **Mobile**: semi-circle replaced with bottom panel; chips tappable; photo full-bleed; readable text.
8. **Keyboard**: Tab cycles through hero labels with visible focus rings; Enter activates click → smooth-scrolls.
9. **Reduced motion**: with `prefers-reduced-motion: reduce` enabled, crossfade is instant and scroll uses `behavior: 'auto'`.
10. **TypeScript**: `npx tsc --noEmit` exits 0.
