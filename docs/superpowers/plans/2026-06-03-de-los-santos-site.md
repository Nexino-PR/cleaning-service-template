# De los Santos Electrical Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Spanish-language, sales-pitch + real-feel demo single-page site for prospect "De los Santos Electrical" using the nexino-ui component library copied locally into the `service-template` project, applying the `theme-sunset` preset, with Tier 1 compliance (security headers, privacy + terms pages, zod + honeypot + rate-limited Server Action contact form, accessibility pass).

**Architecture:** `service-template` becomes self-contained by copying nexino-ui's `src/components/`, `src/lib/`, `app/globals.css`, and `tailwind.config.ts` into it. The home page composes the prospect's content from a single `src/data/client.ts` so all copy is editable from one file. The contact form posts to a Next.js Server Action that validates with zod, checks a hidden honeypot, and rate-limits per-IP via Upstash Redis (fail-open if env unset). Security headers come from `next.config.mjs`. Two legal pages (Spanish) live at `/privacy` and `/terminos`.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS 3.4, Radix UI primitives, class-variance-authority, lucide-react, sonner, zod, @upstash/redis + @upstash/ratelimit. Deployed via Vercel.

**Spec reference:** `docs/superpowers/specs/2026-06-03-de-los-santos-site-design.md`

**Branch:** `client/de-los-santos-electrical` (already checked out)

---

## File Map

**Files to copy from `~/nexino-ui/`:**
- `src/components/` → `~/service-template/src/components/` (entire tree)
- `src/lib/cn.ts` → `~/service-template/src/lib/cn.ts` (overwrite existing simple version)
- `src/lib/utils.ts` → `~/service-template/src/lib/utils.ts` (new)
- `app/globals.css` → `~/service-template/app/globals.css` (overwrite)
- `tailwind.config.ts` → `~/service-template/tailwind.config.ts` (overwrite)

**Files to create new in `service-template`:**
- `src/data/client.ts` — all De los Santos content as typed constants
- `src/lib/ratelimit.ts` — Upstash ratelimit instance + fail-open helper
- `app/actions/contact.ts` — `'use server'` Server Action with zod + honeypot + ratelimit
- `app/privacy/page.tsx` — Spanish Privacy Policy
- `app/terminos/page.tsx` — Spanish Terms / Disclaimer
- `.env.example` — Upstash env var template
- `README.md` — project overview, env vars, deploy steps, "what's stubbed"

**Files to modify in `service-template`:**
- `app/page.tsx` — replace Apex Cleaning demo with De los Santos composition
- `app/layout.tsx` — `lang="es"`, `theme-sunset` on `<html>`, no `dark` class, Spanish metadata, font setup (Inter + Plus Jakarta Sans)
- `next.config.mjs` — add `async headers()` with the security header set
- `package.json` — add new dependencies
- `src/components/forms/ContactForm.tsx` (the local copy) — add hidden honeypot field; accept Server Action via prop

---

## Phase 1 — Foundation: copy library, install deps

### Task 1: Copy nexino-ui files and install dependencies

**Files:**
- Copy: `~/nexino-ui/src/components/**` → `~/service-template/src/components/`
- Copy: `~/nexino-ui/src/lib/cn.ts`, `~/nexino-ui/src/lib/utils.ts` → `~/service-template/src/lib/`
- Copy: `~/nexino-ui/app/globals.css` → `~/service-template/app/globals.css`
- Copy: `~/nexino-ui/tailwind.config.ts` → `~/service-template/tailwind.config.ts`
- Modify: `~/service-template/package.json`

- [ ] **Step 1: Copy components and lib files from nexino-ui**

```bash
cd ~/service-template
cp -R ~/nexino-ui/src/components ./src/
cp ~/nexino-ui/src/lib/cn.ts ./src/lib/cn.ts
cp ~/nexino-ui/src/lib/utils.ts ./src/lib/utils.ts
cp ~/nexino-ui/app/globals.css ./app/globals.css
cp ~/nexino-ui/tailwind.config.ts ./tailwind.config.ts
```

Verify with: `ls src/components/`
Expected: directories `ui footer forms hero navigation sections`

- [ ] **Step 2: Delete the nexino-ui test files** (service-template has no test runner; they would only cause confusion)

```bash
cd ~/service-template
find src/components -name "*.test.tsx" -delete
ls src/components/ui/*.test.tsx 2>&1 || echo "no tests remain"
```

Expected: `no tests remain` (or empty output from find — both indicate success)

- [ ] **Step 3: Add new dependencies to package.json**

Open `~/service-template/package.json` and replace its `dependencies` and `devDependencies` blocks with:

```json
{
  "name": "service-template",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@radix-ui/react-accordion": "^1.2.12",
    "@radix-ui/react-avatar": "^1.1.11",
    "@radix-ui/react-dialog": "^1.1.15",
    "@radix-ui/react-separator": "^1.1.8",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-tabs": "^1.1.13",
    "@upstash/ratelimit": "^2.0.5",
    "@upstash/redis": "^1.34.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.469.0",
    "next": "^14.2.3",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "sonner": "^2.0.7",
    "tailwind-merge": "^3.6.0",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.24.1"
  },
  "devDependencies": {
    "@types/node": "^20.14.0",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.4.5"
  }
}
```

Note: nexino-ui used `lucide-react@^1.17.0` but that's actually a quirky old version. `^0.469.0` is the current stable line, which all nexino-ui components are written against (Lucide's `LucideIcon` type, `Loader2`, etc. all exist there). If `npm install` complains about peer ranges, install `lucide-react@0.469.0` explicitly.

- [ ] **Step 4: Install dependencies**

```bash
cd ~/service-template
npm install
```

Expected: completes without errors. Some peer dep warnings are OK.

- [ ] **Step 5: Verify TypeScript can find everything**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | head -30
```

Expected: many errors about the OLD `app/page.tsx` referencing `nexino-primary` classes and possibly broken imports — that's fine. We're about to replace it. **What we DO want to see**: no errors about missing modules in `src/components/**`.

If you see errors like `Cannot find module '@/src/lib/utils'` from the shadcn primitives, that means the `@/` alias isn't yet resolving. Open `~/service-template/tsconfig.json` and ensure it has `"paths": { "@/*": ["./*"] }` under `compilerOptions`. If absent, add it.

- [ ] **Step 6: Commit**

```bash
cd ~/service-template
git add package.json package-lock.json src/ app/globals.css tailwind.config.ts
git commit -m "feat: copy nexino-ui components and brand tokens into service-template"
```

---

### Task 2: Update tsconfig.json to support @ alias if missing

**Files:**
- Modify: `~/service-template/tsconfig.json`

- [ ] **Step 1: Read current tsconfig.json**

Open the file. Check whether `compilerOptions.paths` contains `"@/*": ["./*"]`.

If it does → mark this step done, skip to Step 3.

If it doesn't → continue.

- [ ] **Step 2: Add the @ alias**

Replace the entire file with:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": [
    "next-env.d.ts",
    "src/**/*.ts",
    "src/**/*.tsx",
    "app/**/*.ts",
    "app/**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Verify**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | grep "Cannot find module" | head -5
```

Expected: no output (or only output about the OLD `app/page.tsx` which we replace next).

- [ ] **Step 4: Commit (if changes were made)**

```bash
cd ~/service-template
git diff --quiet tsconfig.json || (git add tsconfig.json && git commit -m "chore(tsconfig): add @ path alias for shadcn primitive imports")
```

---

### Task 3: Replace app/layout.tsx with Spanish + theme-sunset setup

**Files:**
- Modify: `~/service-template/app/layout.tsx`

- [ ] **Step 1: Replace layout.tsx contents**

```tsx
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const heading = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-heading',
})

export const metadata: Metadata = {
  title: 'De los Santos Electrical — Perito Electricista en Puerto Rico',
  description:
    'Trabajos eléctricos residenciales, comerciales e industriales. Certificaciones eléctricas y estimados gratis. Llama 787-466-0768.',
  openGraph: {
    title: 'De los Santos Electrical — Perito Electricista en Puerto Rico',
    description:
      'Trabajos eléctricos residenciales, comerciales e industriales. Certificaciones eléctricas y estimados gratis. Llama 787-466-0768.',
    locale: 'es_PR',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${heading.variable} theme-sunset`}>
      <body className="bg-background text-foreground antialiased font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-foreground focus:shadow-brand-md focus:outline-none focus:ring-2 focus:ring-brand"
        >
          Saltar al contenido
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  )
}
```

Key choices documented inline:
- `lang="es"` — Spanish.
- `theme-sunset` class on `<html>` — applies the sunset preset (no `dark` class → light mode).
- Skip-to-content link at top of `<body>` for keyboard users; hidden until focused.
- `<main id="main">` wraps page content for the anchor target.

- [ ] **Step 2: Add Tailwind `sr-only` and `not-sr-only` plugins (verify they exist)**

These are built-in to Tailwind CSS by default — no install needed. Confirm by running:

```bash
cd ~/service-template
grep -c "sr-only" node_modules/tailwindcss/src/corePlugins.js 2>/dev/null || echo "tailwind has sr-only built in (this grep is informational only)"
```

- [ ] **Step 3: Commit**

```bash
cd ~/service-template
git add app/layout.tsx
git commit -m "feat(layout): Spanish lang, theme-sunset preset, skip-to-content, brand fonts"
```

---

## Phase 2 — Site content

### Task 4: Create `src/data/client.ts` with all De los Santos copy

**Files:**
- Create: `~/service-template/src/data/client.ts`

- [ ] **Step 1: Create the file**

```ts
import {
  Home,
  Building2,
  Factory,
  FileCheck,
  Calculator,
  Zap,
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
  { label: 'Servicios', href: '#servicios' },
  { label: '¿Por qué nosotros?', href: '#por-que-nosotros' },
  { label: 'Preguntas Frecuentes', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroContent = {
  eyebrow: 'Perito Electricista · Puerto Rico',
  title: 'Trabajos eléctricos seguros, certificados y bien hechos.',
  subtitle:
    'Residencial, comercial e industrial. Certificaciones eléctricas. Estimados gratis y sin compromiso.',
  primaryCtaLabel: 'Llamar 787-466-0768',
  secondaryCtaLabel: 'Ver servicios',
  secondaryCtaHref: '#servicios',
}

export const stats: { value: string; label: string }[] = [
  { value: 'Perito', label: 'Licenciado' },
  { value: 'Gratis', label: 'Estimados' },
  { value: 'Certificado', label: 'Trabajos' },
  { value: 'Toda PR', label: 'Servicio' },
]

export interface ServiceItem {
  icon: LucideIcon
  title: string
  description: string
}

export const services: ServiceItem[] = [
  {
    icon: Home,
    title: 'Residencial',
    description:
      'Instalaciones, paneles eléctricos, tomacorrientes, iluminación, abanicos y reparaciones en el hogar.',
  },
  {
    icon: Building2,
    title: 'Comercial',
    description:
      'Oficinas, locales comerciales, restaurantes y plazas. Trabajos diurnos o nocturnos según tu operación.',
  },
  {
    icon: Factory,
    title: 'Industrial',
    description:
      'Fábricas, plantas y equipos de alto voltaje. Servicio especializado para entornos industriales.',
  },
  {
    icon: FileCheck,
    title: 'Certificaciones Eléctricas',
    description:
      'Para venta de propiedad, permisos, AAA e inspecciones. Cumplen con el código eléctrico vigente.',
  },
  {
    icon: Calculator,
    title: 'Estimados Gratis',
    description:
      'Visita presencial o consulta por teléfono. Te decimos el costo antes de empezar.',
  },
  {
    icon: Zap,
    title: 'Emergencias',
    description:
      'Respuesta rápida cuando se va la luz o hay un problema urgente. Llámanos al 787-466-0768.',
  },
]

export const whyUs: ServiceItem[] = [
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

- [ ] **Step 2: Typecheck**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | grep "src/data" | head -5
```

Expected: no errors mentioning `src/data/client.ts`.

- [ ] **Step 3: Commit**

```bash
cd ~/service-template
git add src/data/client.ts
git commit -m "feat(content): add De los Santos site content in src/data/client.ts"
```

---

### Task 5: Compose `app/page.tsx` for De los Santos

**Files:**
- Modify: `~/service-template/app/page.tsx`

- [ ] **Step 1: Replace page.tsx contents**

```tsx
import { Navbar } from '@/src/components/navigation/Navbar'
import { Hero } from '@/src/components/hero/Hero'
import { Footer } from '@/src/components/footer/Footer'
import { Stats } from '@/src/components/sections/Stats'
import { Features } from '@/src/components/sections/Features'
import { FAQ } from '@/src/components/sections/FAQ'
import { CTASection } from '@/src/components/sections/CTASection'
import { ContactForm } from '@/src/components/forms/ContactForm'
import { Button } from '@/src/components/ui/Button'
import { submitContactAction } from './actions/contact'
import {
  client,
  navLinks,
  heroContent,
  stats,
  services,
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

      <Hero variant="centered">
        <Hero.Eyebrow>{heroContent.eyebrow}</Hero.Eyebrow>
        <Hero.Title>{heroContent.title}</Hero.Title>
        <Hero.Subtitle>{heroContent.subtitle}</Hero.Subtitle>
        <Hero.Actions>
          <Button
            asChild
            variant="gradient"
            size="lg"
            aria-label={`Llamar a ${client.businessName} al ${client.phone}`}
          >
            <a href={client.phoneTel}>{heroContent.primaryCtaLabel}</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={heroContent.secondaryCtaHref}>{heroContent.secondaryCtaLabel}</a>
          </Button>
        </Hero.Actions>
      </Hero>

      <Stats items={stats} />

      <div id="servicios">
        <Features
          title="Servicios"
          subtitle="Todo tipo de trabajos eléctricos, hechos a tiempo y con responsabilidad."
          items={services}
        />
      </div>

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
        <ContactForm
          heading={contactFormLabels.heading}
          labels={contactFormLabels}
          onSubmit={async (data) => {
            const result = await submitContactAction(data)
            if (!result.ok) {
              throw new Error(result.error ?? 'Error desconocido')
            }
          }}
        />
      </div>

      <Footer
        businessName={client.businessName}
        phone={client.phone}
        address={client.serviceArea}
      />
    </>
  )
}
```

Note: `submitContactAction` is built in Task 8 and accepts `{ name, email, phone, message }` to match the existing `ContactForm` `onSubmit` signature. The honeypot is handled inside the modified ContactForm in Task 9.

- [ ] **Step 2: This will fail to typecheck until actions/contact.ts exists.**

Don't run typecheck yet — we'll verify after Task 8. Skip to commit.

- [ ] **Step 3: Commit**

```bash
cd ~/service-template
git add app/page.tsx
git commit -m "feat(page): compose De los Santos home page from content data + nexino-ui sections"
```

---

## Phase 3 — Contact form Server Action with compliance

### Task 6: Create rate-limit helper

**Files:**
- Create: `~/service-template/src/lib/ratelimit.ts`

- [ ] **Step 1: Create the file**

```ts
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let cached: Ratelimit | null = null

/**
 * Returns a configured Ratelimit instance if Upstash env vars are present,
 * or null if they are not (fail-open mode for local development).
 *
 * Limit: 5 requests per IP per hour, sliding window.
 */
export function getRatelimit(): Ratelimit | null {
  if (cached) return cached

  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN

  if (!url || !token) {
    console.warn(
      '[ratelimit] UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN not set — running fail-open (no rate limiting). This is OK locally but should NOT be the production state.'
    )
    return null
  }

  cached = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, '1 h'),
    analytics: false,
    prefix: 'dls-contact',
  })

  return cached
}
```

- [ ] **Step 2: Typecheck**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | grep "src/lib/ratelimit" | head -5
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
cd ~/service-template
git add src/lib/ratelimit.ts
git commit -m "feat(ratelimit): add Upstash rate-limit helper with fail-open fallback"
```

---

### Task 7: Create the contact Server Action with zod + honeypot + ratelimit

**Files:**
- Create: `~/service-template/app/actions/contact.ts`

- [ ] **Step 1: Create the file**

```ts
'use server'

import { headers } from 'next/headers'
import { z } from 'zod'
import { getRatelimit } from '@/src/lib/ratelimit'

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Nombre demasiado corto').max(80, 'Nombre demasiado largo'),
  email: z.string().trim().email('Email inválido').max(120, 'Email demasiado largo'),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s\-()+]{7,20}$/, 'Teléfono inválido'),
  message: z
    .string()
    .trim()
    .min(10, 'Mensaje demasiado corto')
    .max(2000, 'Mensaje demasiado largo'),
  website: z.string().max(0).optional(), // honeypot — must be empty
})

export type ContactInput = z.infer<typeof ContactSchema>

export interface ContactResult {
  ok: boolean
  error?: string
  fieldErrors?: Partial<Record<keyof ContactInput, string>>
}

/**
 * Server Action invoked by ContactForm.
 *
 * Validates input with zod, drops bot submissions caught by honeypot,
 * and rate-limits per IP via Upstash (fail-open if Upstash env vars unset).
 *
 * Does NOT actually send email — logs to server console for now.
 * TODO: integrate Resend or SendGrid before going to production.
 */
export async function submitContactAction(input: ContactInput): Promise<ContactResult> {
  // Validate first — catches type errors and the honeypot in one pass
  const parsed = ContactSchema.safeParse(input)

  if (!parsed.success) {
    // Honeypot failure (website filled) → silent success so bots don't retry
    if (parsed.error.flatten().fieldErrors.website) {
      console.info('[contact] honeypot triggered — silently dropping submission')
      return { ok: true }
    }

    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {}
    for (const [field, errors] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (errors?.[0]) {
        fieldErrors[field as keyof ContactInput] = errors[0]
      }
    }
    return { ok: false, error: 'Revisa los campos resaltados.', fieldErrors }
  }

  // Rate limit by IP (fail-open if Upstash not configured)
  const ratelimit = getRatelimit()
  if (ratelimit) {
    const ip = headers().get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const { success } = await ratelimit.limit(ip)
    if (!success) {
      return {
        ok: false,
        error: 'Demasiados intentos. Por favor intenta de nuevo en una hora.',
      }
    }
  }

  // Log only — no email integration in this demo
  console.info('[contact] valid submission received:', {
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    // intentionally not logging full message to keep logs cleaner
    messageLength: parsed.data.message.length,
  })

  return { ok: true }
}
```

- [ ] **Step 2: Typecheck**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | grep "app/actions" | head -5
```

Expected: no errors in `app/actions/contact.ts`.

- [ ] **Step 3: Commit**

```bash
cd ~/service-template
git add app/actions/contact.ts
git commit -m "feat(contact): add Server Action with zod + honeypot + Upstash rate limiting"
```

---

### Task 8: Modify local ContactForm — honeypot, error state, pass-through

**Files:**
- Modify: `~/service-template/src/components/forms/ContactForm.tsx`

The copied ContactForm needs three changes: (1) add hidden honeypot field, (2) pass `website` through to `onSubmit`, (3) catch errors from `onSubmit` so a rejected Promise displays an inline error instead of leaving the form stuck in "Sending…".

- [ ] **Step 1: Read current local ContactForm.tsx**

```bash
cd ~/service-template
cat src/components/forms/ContactForm.tsx
```

Confirm the file structure: it has `useState` for `form` (with name/email/phone/message), a `handleSubmit` that calls `await onSubmit(form)`, then `setSubmitting(false); setSubmitted(true)`. There is currently no error state.

- [ ] **Step 2: Apply all four edits below in one pass**

**a) Update the `ContactFormData` interface near the top of the file:**

```ts
// before
interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

// after
interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  website?: string
}
```

**b) Update the initial `useState` to include `website` and add an `error` state right below:**

```ts
// before
const [form, setForm] = useState<ContactFormData>({
  name: '',
  email: '',
  phone: '',
  message: '',
})
const [submitting, setSubmitting] = useState(false)
const [submitted, setSubmitted] = useState(false)

// after
const [form, setForm] = useState<ContactFormData>({
  name: '',
  email: '',
  phone: '',
  message: '',
  website: '',
})
const [submitting, setSubmitting] = useState(false)
const [submitted, setSubmitted] = useState(false)
const [error, setError] = useState<string | null>(null)
```

**c) Replace the existing `handleSubmit` with an error-aware version:**

```ts
// before
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setSubmitting(true)
  await onSubmit(form)
  setSubmitting(false)
  setSubmitted(true)
}

// after
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setSubmitting(true)
  setError(null)
  try {
    await onSubmit(form)
    setSubmitted(true)
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Error al enviar el mensaje.')
  } finally {
    setSubmitting(false)
  }
}
```

**d) Inside the `<form>` JSX, render the honeypot immediately after the opening `<form>` tag, and render the error message immediately above the submit button.**

Find the opening `<form onSubmit={handleSubmit} className="space-y-5">` and insert the honeypot input as the first child:

```tsx
<form onSubmit={handleSubmit} className="space-y-5">
  {/* Honeypot — hidden from humans, bots fill it and get silently dropped */}
  <input
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
    value={form.website ?? ''}
    onChange={handleChange}
    className="absolute -left-[9999px] h-0 w-0 opacity-0"
  />
  {/* ...existing labeled fields stay as they are... */}
```

Then find the existing `<Button type="submit" ...>` and insert the error block immediately above it:

```tsx
{error && (
  <p
    role="alert"
    className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3"
  >
    {error}
  </p>
)}
<Button
  type="submit"
  variant="gradient"
  size="lg"
  loading={submitting}
  className="w-full"
>
  {submitting ? l.sending : l.submit}
</Button>
```

- [ ] **Step 3: Typecheck**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | grep "ContactForm" | head -10
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
cd ~/service-template
git add src/components/forms/ContactForm.tsx
git commit -m "feat(contact-form): add honeypot, error state, and pass-through to onSubmit"
```

---

### Task 9: Wire `page.tsx` server action and verify the home page builds

**Files:**
- (No new edits — `app/page.tsx` from Task 5 already imports `submitContactAction`)

- [ ] **Step 1: Run typecheck across the whole project**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | tail -20
```

Expected: clean (no errors).

- [ ] **Step 2: Build the project to catch issues typecheck misses**

```bash
cd ~/service-template
npm run build 2>&1 | tail -30
```

Expected: build succeeds. You should see route output for `/`, `/api` (none), and after Tasks 10/11 you'll also see `/privacy` and `/terminos`.

- [ ] **Step 3: Boot dev server and check the home page**

```bash
cd ~/service-template
npm run dev
```

Open `http://localhost:3000`.

Acceptance for this step:
- Page loads in `theme-sunset` light mode (warm coral/orange brand color visible)
- All sections render in order: Navbar → Hero → Stats → Servicios → ¿Por qué nosotros? → FAQ → CTA → Contacto → Footer
- Phone link in Navbar shows `787-466-0768`
- Spanish copy throughout — no English leakage
- No console errors

Stop the server with `Ctrl-C`.

- [ ] **Step 4: Commit if anything was adjusted** (often the dev session reveals a small copy or layout tweak)

```bash
cd ~/service-template
git diff --quiet || (git add -u && git commit -m "fix(page): adjustments from initial dev server pass")
```

---

## Phase 4 — Compliance pages

### Task 10: Build /privacy (Política de Privacidad) page

**Files:**
- Create: `~/service-template/app/privacy/page.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidad — De los Santos Electrical',
  description: 'Cómo recopilamos, usamos y protegemos tu información.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = '3 de junio de 2026'

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-brand hover:underline mb-8"
      >
        ← Volver a inicio
      </Link>

      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-2">
        Política de Privacidad
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        Última actualización: {LAST_UPDATED}
      </p>

      <div className="prose prose-sm sm:prose max-w-none space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Qué información recopilamos?
          </h2>
          <p>
            A través del formulario de contacto recopilamos los datos que tú nos provees
            directamente: nombre, correo electrónico, número de teléfono y el mensaje que
            envías. Además, registramos información técnica estándar (dirección IP, navegador
            y fecha/hora de la solicitud) únicamente para fines de seguridad y prevención de
            abuso del formulario.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Cómo la usamos?
          </h2>
          <p>
            La información que envías por el formulario de contacto se usa exclusivamente
            para responder a tu consulta o coordinar un estimado. No vendemos, alquilamos ni
            compartimos tus datos con terceros para fines de mercadeo.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Cuánto tiempo guardamos tu información?
          </h2>
          <p>
            Las solicitudes recibidas a través del formulario de contacto se conservan por un
            máximo de noventa (90) días, salvo que sigamos coordinando un trabajo activo
            contigo. Después de ese período son eliminadas.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Cómo puedes solicitar que la borremos?
          </h2>
          <p>
            Puedes pedir la eliminación de tu información en cualquier momento llamándonos al{' '}
            <a href="tel:7874660768" className="text-brand hover:underline">
              787-466-0768
            </a>{' '}
            o respondiendo a cualquier mensaje que hayas recibido de nuestra parte.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Notificación de brecha de seguridad
          </h2>
          <p>
            En cumplimiento con la Ley 111 de 2005 de Puerto Rico, si ocurriera un acceso no
            autorizado a tu información, notificaremos a las personas afectadas dentro de los
            plazos requeridos por ley.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Cambios a esta política
          </h2>
          <p>
            Esta política puede actualizarse sin previo aviso. La fecha de última
            actualización aparece al inicio de esta página.
          </p>
        </section>
      </div>
    </article>
  )
}
```

- [ ] **Step 2: Typecheck + visual check**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | grep "privacy" | head -5
npm run dev
# visit http://localhost:3000/privacy
# Ctrl-C
```

Expected: clean typecheck, page renders.

- [ ] **Step 3: Commit**

```bash
cd ~/service-template
git add app/privacy/page.tsx
git commit -m "feat(privacy): add Spanish Privacy Policy page with Ley 111 compliance"
```

---

### Task 11: Build /terminos (Términos y Aviso Legal) page

**Files:**
- Create: `~/service-template/app/terminos/page.tsx`

- [ ] **Step 1: Create the file**

```tsx
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Términos y Aviso Legal — De los Santos Electrical',
  description: 'Términos de uso y aviso legal de nuestros servicios.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = '3 de junio de 2026'

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-brand hover:underline mb-8"
      >
        ← Volver a inicio
      </Link>

      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-2">
        Términos y Aviso Legal
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        Última actualización: {LAST_UPDATED}
      </p>

      <div className="prose prose-sm sm:prose max-w-none space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Estimados
          </h2>
          <p>
            Los estimados que ofrecemos son gratuitos e informativos. No constituyen un
            contrato vinculante hasta que ambas partes firmen un acuerdo de trabajo por
            escrito o por medios electrónicos. Cualquier variación significativa en el
            alcance del trabajo puede resultar en una actualización del estimado.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Limitación de responsabilidad
          </h2>
          <p>
            La información de este sitio web es de carácter informativo. Todo trabajo
            eléctrico requiere evaluación presencial por un perito licenciado antes de
            ejecutarse. No nos hacemos responsables por trabajos realizados sin nuestra
            supervisión directa basándose únicamente en información de este sitio.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Propiedad intelectual
          </h2>
          <p>
            Todo el contenido de este sitio web —incluyendo textos, imágenes, logo y diseño—
            es propiedad de De los Santos Electrical, salvo que se indique lo contrario. No
            está autorizada su reproducción sin permiso por escrito.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Cambios a estos términos
          </h2>
          <p>
            Estos términos pueden actualizarse sin previo aviso. La fecha de última
            actualización aparece al inicio de esta página.
          </p>
        </section>
      </div>
    </article>
  )
}
```

- [ ] **Step 2: Visual check + commit**

```bash
cd ~/service-template
npm run dev
# visit http://localhost:3000/terminos
# Ctrl-C
git add app/terminos/page.tsx
git commit -m "feat(terms): add Spanish Terms / Aviso Legal page"
```

---

### Task 12: Wire footer to legal pages

**Files:**
- Modify: `~/service-template/src/components/footer/Footer.tsx` (the local copy)

The footer currently has a hard-coded "Built by" column. We'll repurpose one column for legal links and one for the license placeholder.

- [ ] **Step 1: Read current Footer.tsx**

```bash
cd ~/service-template
cat src/components/footer/Footer.tsx
```

Confirm the structure: has columns for `Contact` (phone/email) and `Built by` (nexinopr link).

- [ ] **Step 2: Update Footer.tsx to add Legal links and License placeholder**

Replace the file's contents with:

```tsx
import { cn } from '../../lib/cn'

interface FooterProps {
  businessName: string
  phone?: string
  email?: string
  address?: string
  licenseNumber?: string
  legalLinks?: { label: string; href: string }[]
  className?: string
}

export function Footer({
  businessName,
  phone,
  email,
  address,
  licenseNumber,
  legalLinks,
  className,
}: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer
      className={cn('relative bg-background text-muted-foreground', className)}
      role="contentinfo"
    >
      <div aria-hidden className="h-px bg-gradient-brand" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-brand-soft opacity-40 pointer-events-none"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3 tracking-tight">
              {businessName}
            </h3>
            {address && <p className="text-sm leading-relaxed">{address}</p>}
            {licenseNumber && (
              <p className="text-sm mt-3 text-muted-foreground">{licenseNumber}</p>
            )}
          </div>
          <div>
            <h4 className="text-sm font-heading font-semibold text-foreground mb-4 uppercase tracking-wider">
              Contacto
            </h4>
            <div className="space-y-2 text-sm">
              {phone && (
                <p>
                  <a
                    href={`tel:${phone.replace(/[^\d]/g, '')}`}
                    className="hover:text-brand transition-colors duration-200 ease-soft"
                  >
                    {phone}
                  </a>
                </p>
              )}
              {email && (
                <p>
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-brand transition-colors duration-200 ease-soft"
                  >
                    {email}
                  </a>
                </p>
              )}
            </div>
          </div>
          {legalLinks && legalLinks.length > 0 && (
            <div>
              <h4 className="text-sm font-heading font-semibold text-foreground mb-4 uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-2 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-brand transition-colors duration-200 ease-soft"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="border-t border-border-glass/40 pt-6 text-center text-xs">
          <p>
            © {year} {businessName}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Update `app/page.tsx` Footer usage**

Find the existing `<Footer>` usage at the bottom of `app/page.tsx` and replace it with:

```tsx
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
```

- [ ] **Step 4: Typecheck + visual check + commit**

```bash
cd ~/service-template
npx tsc --noEmit 2>&1 | tail -5
npm run dev
# visit /, scroll to footer, confirm 3 columns including Legal links and Lic. #____
# Ctrl-C
git add src/components/footer/Footer.tsx app/page.tsx
git commit -m "feat(footer): add legal links + license number column"
```

---

## Phase 5 — Security headers + final accessibility

### Task 13: Add security headers via next.config.mjs

**Files:**
- Modify: `~/service-template/next.config.mjs`

- [ ] **Step 1: Read current next.config.mjs**

```bash
cd ~/service-template
cat next.config.mjs
```

It is currently a minimal file (1–3 lines).

- [ ] **Step 2: Replace contents**

```js
/** @type {import('next').NextConfig} */

const cspDirectives = [
  "default-src 'self'",
  "img-src 'self' data: https://placehold.co",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  "font-src 'self' https://fonts.gstatic.com data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=()',
  },
  { key: 'Content-Security-Policy', value: cspDirectives },
]

const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
```

- [ ] **Step 3: Boot dev server and verify headers**

```bash
cd ~/service-template
npm run dev &
DEV_PID=$!
sleep 5
curl -s -I http://localhost:3000 | grep -iE "strict-transport|x-frame|x-content|referrer-policy|permissions-policy|content-security-policy" | head -10
kill $DEV_PID
```

Expected: all six headers present in the response.

- [ ] **Step 4: Verify the dev server still renders pages correctly**

```bash
cd ~/service-template
npm run dev
# visit / and verify no CSP-related console errors that break functionality
# common false positives: report-only warnings, blocked inline styles that don't matter visually
# Ctrl-C
```

If you see CSP errors that BLOCK content (e.g., font not loading, page styled incorrectly), tighten the CSP further or check that the directive list above matches what's actually being requested.

- [ ] **Step 5: Commit**

```bash
cd ~/service-template
git add next.config.mjs
git commit -m "feat(security): add HSTS, X-Frame-Options, CSP, and 4 more security headers"
```

---

### Task 14: Accessibility pass + Lighthouse verification

**Files:**
- No edits unless issues are found.

- [ ] **Step 1: Audit alt text and aria-labels manually**

Open `~/service-template/app/page.tsx` and verify:

1. The hero phone CTA has `aria-label={\`Llamar a ${client.businessName} al ${client.phone}\`}` — confirm it's there.
2. Open `~/service-template/src/components/sections/Features.tsx` — the icons are rendered with `aria-hidden` (verify by searching the file: `grep "aria-hidden" src/components/sections/Features.tsx`).
3. Open `~/service-template/src/components/sections/FAQ.tsx` — verify the JSON-LD `<script>` is present.

If any of these are missing, add them.

- [ ] **Step 2: Boot dev server and run Lighthouse**

```bash
cd ~/service-template
npm run dev
```

In a browser, open Chrome DevTools → Lighthouse tab → check Accessibility + Best Practices + SEO → run for `http://localhost:3000`.

Acceptance:
- Accessibility score ≥ 95
- Best Practices score ≥ 90
- SEO score ≥ 90

If accessibility score is < 95, common fixes:
- Missing `alt=""` on a decorative image → add `alt=""`
- Heading hierarchy skips → confirm `<h1>` is from Hero, `<h2>` from Features/FAQ headers, no skips
- Insufficient color contrast → check which element; for gradient text, the spec-mandated fallback solid color should kick in

Re-run Lighthouse after fixes.

- [ ] **Step 3: Commit if any fixes were made**

```bash
cd ~/service-template
git diff --quiet || (git add -u && git commit -m "fix(a11y): address Lighthouse accessibility findings")
```

---

## Phase 6 — Documentation + final verification

### Task 15: Create .env.example and README

**Files:**
- Create: `~/service-template/.env.example`
- Create or overwrite: `~/service-template/README.md`

- [ ] **Step 1: Create .env.example**

```bash
cat <<'EOF' > .env.example
# Upstash Redis credentials for contact-form rate limiting.
# Sign up free at https://upstash.com/, create a Redis database, copy the REST URL + REST Token.
# If these are unset, rate limiting silently fails open (OK for local dev, NOT for production).
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
EOF
```

- [ ] **Step 2: Create README.md**

```bash
cat <<'EOF' > README.md
# De los Santos Electrical — Sample Site

Single-page Spanish-language demo site built for the prospect De los Santos Electrical.
Built on Next.js 14 + nexino-ui components, theme-sunset preset.

This is a sales-pitch demo — not the prospect's production site. Real email sending
is stubbed; see "What's stubbed" below.

## Running locally

```sh
npm install
cp .env.example .env.local
# Optionally fill in UPSTASH_* env vars to enable rate limiting locally
npm run dev
```

Open http://localhost:3000.

## Deploying to Vercel

```sh
vercel
# Add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN as env vars
# in the Vercel dashboard or via `vercel env add`
```

The Vercel preview URL is what you send to the prospect.

## What's stubbed

- **Contact form does not send real email.** Submissions are validated, rate-limited,
  and logged to the server console only. To wire real email, add Resend or SendGrid
  in `app/actions/contact.ts` where the `// Log only` comment lives.
- **License number** in the footer shows `Lic. #____` as a placeholder. Replace
  `licensePlaceholder` in `src/data/client.ts` with the real number when the prospect
  provides it.
- **Vercel Analytics / GA** is NOT enabled. If added, a cookie consent banner needs
  to be added too.

## Security & compliance

- Security headers (HSTS, CSP, X-Frame-Options, etc.) defined in `next.config.mjs`
- Privacy Policy at `/privacy`, Terms at `/terminos` (both Spanish)
- Contact form: zod validation + honeypot field + Upstash rate limiting (5/IP/hour)

## Editing copy

All site copy lives in `src/data/client.ts`. To change a service description, the
hero headline, FAQ answers, etc., edit there — no markup hunting needed.

## Brand theming

Theme is `theme-sunset` (coral/orange/amber). To try a different preset:
- Open `app/layout.tsx`
- Change `theme-sunset` on the `<html>` element to `theme-lagoon`, `theme-nebula`,
  or `theme-mono` (defined in `app/globals.css`).
EOF
```

- [ ] **Step 3: Verify .env.example is committed but `.env.local` is gitignored**

```bash
cd ~/service-template
grep -E "^\.env\.local|^\.env$" .gitignore || echo "WARNING: .env files might be committed"
```

Expected: at least `.env.local` (or `.env*.local`) is in `.gitignore`. If not, add this line to `.gitignore`:

```
# Local env (do not commit)
.env*.local
```

- [ ] **Step 4: Commit**

```bash
cd ~/service-template
git add README.md .env.example .gitignore
git commit -m "docs: add README + .env.example with deploy and stub notes"
```

---

### Task 16: Final end-to-end verification

**Files:** none

- [ ] **Step 1: Production build**

```bash
cd ~/service-template
npm run build 2>&1 | tail -20
```

Expected: build succeeds. Route table should include `/`, `/privacy`, `/terminos`. No TypeScript errors. No serious warnings.

- [ ] **Step 2: Production server smoke**

```bash
cd ~/service-template
npm run start &
PROD_PID=$!
sleep 5
echo "=== / ===" && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
echo "=== /privacy ===" && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/privacy
echo "=== /terminos ===" && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/terminos
echo "=== security headers ===" && curl -s -I http://localhost:3000/ | grep -iE "strict-transport|x-frame|x-content|referrer-policy|permissions-policy|content-security-policy"
kill $PROD_PID
```

Expected: all routes return 200. All six security headers present.

- [ ] **Step 3: Contact form behavioral test (via dev server)**

```bash
cd ~/service-template
npm run dev
```

In the browser at `/#contacto`:

1. **Valid submission**: fill in real-looking data → success state appears → server console logs `[contact] valid submission received`.
2. **Invalid email**: fill in `not-an-email` for email → error displayed near field (form shows error from server action).
3. **Honeypot**: open DevTools, find the hidden `<input name="website">`, type "spam" in it, then submit. Expected: success state shows (silent drop). Server logs `[contact] honeypot triggered`.
4. **Rate limit** (only if `UPSTASH_*` env vars set): submit 6 times in a row. The 6th attempt shows error `Demasiados intentos`.

Stop the server.

- [ ] **Step 4: Final commit if any tweaks were needed**

```bash
cd ~/service-template
git diff --quiet || (git add -u && git commit -m "fix: end-to-end QA pass adjustments")
```

- [ ] **Step 5: Summary report**

Print:
```bash
cd ~/service-template
echo "=== commits ===" && git log --oneline f0dc366..HEAD
echo "=== files changed ===" && git diff --stat f0dc366..HEAD | tail -5
echo "=== current branch ===" && git branch --show-current
```

You're ready for the user to review and deploy.

---

## Verification

After implementation, the following must all be true:

1. **TypeScript** — `npx tsc --noEmit` exits 0.
2. **Build** — `npm run build` succeeds, includes routes `/`, `/privacy`, `/terminos`.
3. **Routes load** — `/`, `/privacy`, `/terminos` all return 200 on `npm run start`.
4. **Security headers** — all 6 (HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Content-Security-Policy) present on `curl -I`.
5. **Spanish-only** — no English microcopy in any rendered section.
6. **Theme** — sunset gradient visible in Hero background, CTA buttons, FAQ accent, stats numerals.
7. **Contact form** — valid submission succeeds; invalid input returns field errors; honeypot causes silent drop; rate limit triggers if Upstash configured.
8. **Accessibility** — Lighthouse accessibility score ≥ 95.
9. **Phone CTAs** — all phone-link buttons use `tel:7874660768` href.
10. **Footer** — shows business name, phone, service area, `Lic. #____`, and legal links to `/privacy` and `/terminos`.
