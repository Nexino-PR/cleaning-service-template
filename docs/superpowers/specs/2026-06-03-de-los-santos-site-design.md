# De los Santos Electrical — Sample Site Design Spec

**Date:** 2026-06-03
**Owner:** Orlando Marrero (Nexino)
**Status:** Approved (brainstorm)
**Branch:** `client/de-los-santos-electrical` (on `service-template`)

## 1. Goal

Build a sales-pitch + real-feel demo site for prospect **De los Santos Electrical** (perito electricista, Puerto Rico). The site is a one-page Spanish-language landing site that Nexino will deploy to a temporary Vercel URL and send to the prospect as "this is what we could build for you." It must look genuinely professional, be tailored to the prospect's actual business as described in their newspaper ad, and demonstrate Nexino's standards around compliance, security, and accessibility.

## 2. Prospect information (from newspaper ad)

- **Business:** De los Santos Electrical
- **Tagline:** Perito Electricista
- **Services:** Todo tipo de trabajos eléctricos — residencial, comercial, industrial
- **Specialties:** Certificaciones Eléctricas · Estimados Gratis
- **Phone:** 787-466-0768
- **Email:** not provided in ad (omit; do not fabricate)
- **License/colegiación number:** not provided (footer placeholder `Lic. #____` left for fill-in)

## 3. Decisions locked

| Dimension | Decision |
|---|---|
| Project | `service-template` repo, new branch `client/de-los-santos-electrical`. `main` stays a clean template. |
| Component library | Copy `nexino-ui` components, tokens, Tailwind config into `service-template/src/` to make the project self-contained and Vercel-deployable. |
| Theme | `theme-sunset` (coral → orange → amber). Applied via class on `<html>`. |
| Color mode | Light mode default. Remove `dark` class from `<html>`. |
| Language | Spanish only. `<html lang="es">`. No EN toggle. |
| Sections | Navbar → Hero → Stats → Servicios → ¿Por qué nosotros? → FAQ → CTA → Contacto → Footer |
| Compliance level | Tier 1 + Disclaimer (see Section 6) |
| Contact form backend | Next.js Server Action with zod + honeypot + Upstash rate limiting. Stubs real email send. |

## 4. Library integration approach

Copy the following from `nexino-ui` into `service-template`:
- `src/components/` (all subdirs: `ui`, `navigation`, `hero`, `footer`, `forms`, `sections`)
- `src/lib/cn.ts` and `src/lib/utils.ts`
- `app/globals.css` (the new two-layer token system + 4 preset blocks)
- `tailwind.config.ts` (the brand-token-aware version with gradient, easing, glass shadows)

Install new dependencies in `service-template/package.json`:
- `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`
- `class-variance-authority`, `clsx`, `tailwind-merge`
- `lucide-react`
- `tailwindcss-animate`
- `sonner`
- `zod`
- `@upstash/redis`, `@upstash/ratelimit`

## 5. Page sections

All copy in Spanish. All section IDs use Spanish slugs so anchor links read naturally (`#servicios`, `#por-que-nosotros`, `#contacto`).

### 5.1 Navbar
- Business name: `De los Santos Electrical`
- Links: `Servicios` (`#servicios`) · `¿Por qué nosotros?` (`#por-que-nosotros`) · `Preguntas Frecuentes` (`#faq`) · `Contacto` (`#contacto`)
- CTA: phone `787-466-0768` → `tel:7874660768` (gradient button)
- Scroll-aware glass treatment from nexino-ui Navbar

### 5.2 Hero (compound, variant `centered`)
- Eyebrow: `Perito Electricista · Puerto Rico`
- Title: `Trabajos eléctricos seguros, certificados y bien hechos.`
- Subtitle: `Residencial, comercial e industrial. Certificaciones eléctricas. Estimados gratis y sin compromiso.`
- Actions:
  - Primary (gradient): `Llamar 787-466-0768` → `tel:7874660768`
  - Secondary (outline): `Ver servicios` → `#servicios`

### 5.3 Stats band (non-numerical claims, safe)
Four items, no fabricated numbers:
- `Perito Licenciado`
- `Estimados Gratis`
- `Trabajos Certificados`
- `Servicio en toda PR`

Note: the existing `Stats` component expects `value` and `label`. We'll use short claim text in `value` and a category label in `label`. Reusing the component for visual rhythm.

### 5.4 Servicios (Features grid, 3 columns)
Six service cards with Lucide icons:

| Icon | Title | Description |
|---|---|---|
| `Home` | Residencial | Instalaciones, paneles eléctricos, tomacorrientes, iluminación, abanicos y reparaciones en el hogar. |
| `Building2` | Comercial | Oficinas, locales comerciales, restaurantes y plazas. Trabajos diurnos o nocturnos según tu operación. |
| `Factory` | Industrial | Fábricas, plantas y equipos de alto voltaje. Servicio especializado para entornos industriales. |
| `FileCheck` | Certificaciones Eléctricas | Para venta de propiedad, permisos, AAA e inspecciones. Cumplen con el código eléctrico vigente. |
| `Calculator` | Estimados Gratis | Visita presencial o consulta por teléfono. Te decimos el costo antes de empezar. |
| `Zap` | Emergencias | Respuesta rápida cuando se va la luz o hay un problema urgente. Llámanos al 787-466-0768. |

### 5.5 ¿Por qué nosotros? (Features grid, 3 columns)
Three glass cards:

| Icon | Title | Description |
|---|---|---|
| `BadgeCheck` | Perito Licenciado | Trabajos firmados y respaldados por un perito eléctrico autorizado en Puerto Rico. |
| `ShieldCheck` | Certificaciones que Cumplen el Código | Certificaciones eléctricas válidas para AAA, permisos de construcción y ventas de propiedad. |
| `HandCoins` | Estimados Honestos | Te decimos el precio antes de empezar. Sin sorpresas ni cargos ocultos. |

### 5.6 FAQ
Six entries (component handles schema.org JSON-LD automatically):

1. `¿Cuánto cuesta un estimado?` → `Los estimados son completamente gratis y sin compromiso.`
2. `¿Trabajan en toda la isla?` → `Sí, atendemos toda Puerto Rico. Llámanos para confirmar disponibilidad en tu área.`
3. `¿Pueden hacer certificaciones eléctricas para vender mi casa?` → `Sí. Inspeccionamos, identificamos cualquier reparación necesaria, y emitimos la certificación.`
4. `¿Cuánto tarda un trabajo típico?` → `Depende del trabajo. Reparaciones menores el mismo día; instalaciones más grandes, te damos un cronograma claro en el estimado.`
5. `¿Atienden emergencias?` → `Sí. Llama al 787-466-0768 y respondemos lo antes posible.`
6. `¿Aceptan ATH Móvil?` → `Sí, también efectivo y transferencias bancarias.`

### 5.7 CTA section (full-bleed gradient panel)
- Title: `¿Necesitas un electricista hoy?`
- Description: `Llámanos para un estimado gratis. Respondemos rápido.`
- Primary: `Llamar 787-466-0768` → `tel:7874660768`
- Secondary: `Enviar mensaje` → `#contacto`

### 5.8 Contacto (ContactForm)
- Heading: `Hablemos`
- Labels via the `labels` prop on `ContactForm`:
  - `heading`: `Hablemos`
  - `name`: `Nombre`
  - `email`: `Email`
  - `phone`: `Teléfono`
  - `message`: `Mensaje · ¿En qué te podemos ayudar?`
  - `submit`: `Enviar mensaje`
  - `sending`: `Enviando...`
  - `success`: `Mensaje recibido. Te llamaremos pronto.`
- `onSubmit` calls the Server Action defined in Section 6.

### 5.9 Footer
- Business: `De los Santos Electrical`
- Phone: `787-466-0768`
- Email: omit (not in ad)
- Address: `Servicio en toda Puerto Rico`
- License placeholder: `Lic. #____` (visible in footer for prospect to fill in if they want)
- Legal links: `Política de Privacidad` (`/privacy`) · `Términos y Aviso Legal` (`/terminos`)

## 6. Compliance + security

### 6.1 Privacy Policy page (`app/privacy/page.tsx`)
Spanish `/privacy` page. Section headers:
- `¿Qué información recopilamos?` — data submitted via the contact form (name, email, phone, message) and standard server logs (IP, user-agent, timestamp for rate-limit purposes only).
- `¿Cómo la usamos?` — to respond to your inquiry. We do not share, sell, or use it for marketing.
- `¿Cuánto tiempo la guardamos?` — contact form submissions are kept for up to 90 days, then deleted.
- `¿Cómo puedes pedir que la borremos?` — email request to the contact phone/email.
- `Notificación de brecha de seguridad` — under Puerto Rico Act 111-2005, we'll notify affected individuals within the required timeframe.
- Last updated date.

### 6.2 Terms / Disclaimer page (`app/terminos/page.tsx`)
Spanish `/terminos` page. Section headers:
- `Estimados` — los estimados son gratis e informativos; no constituyen contrato vinculante hasta que ambas partes firmen.
- `Limitación de responsabilidad` — la información del sitio es informativa; trabajos eléctricos requieren evaluación presencial.
- `Propiedad intelectual` — copyright De los Santos Electrical.
- `Cambios` — pueden actualizarse sin previo aviso.
- Last updated date.

### 6.3 Security headers (`next.config.mjs`)
Define `async headers()`:

```js
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "img-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",  // Tailwind/glass requires inline styles
      "script-src 'self' 'unsafe-inline'", // Next.js scripts
      "font-src 'self' https://fonts.gstatic.com data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
]
```

Applied to all routes via `source: '/(.*)'`.

### 6.4 Contact form Server Action (`app/actions/contact.ts`)
- Marked `'use server'`
- Reads form data via `FormData`
- Validates with zod:
  ```ts
  const ContactSchema = z.object({
    name: z.string().min(2).max(80),
    email: z.string().email().max(120),
    phone: z.string().regex(/^[\d\s\-\(\)\+]{7,20}$/),
    message: z.string().min(10).max(2000),
    website: z.string().max(0), // honeypot — must be empty
  })
  ```
- Honeypot: a hidden `<input name="website">` field. Must be empty. Bots fill it → silent fail (return success to user so they don't retry).
- Rate limiting: `@upstash/ratelimit` sliding window — 5 per IP per hour. IP from `headers().get('x-forwarded-for')`. Fail-open with `console.warn` if Upstash env vars unset.
- On valid submission: `console.log` the submission server-side (real email is TODO). Return `{ ok: true }`.
- Return error details on invalid input for client display.

Client-side wiring (in service-template's local copy of `ContactForm` — we own this copy):
- Hidden honeypot field rendered as `<input type="text" name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px]" aria-hidden />`.
- On submit, calls the server action via plain async function. Updates local React state from result. Shows field-level errors when validation fails; shows the existing success state on success.
- No experimental React APIs required.

### 6.5 Input sanitization / XSS
- React's JSX escaping handles all displayed values. No `dangerouslySetInnerHTML` in user-facing places except the FAQ JSON-LD (which uses our own constant data, not user input).
- All server-side handling uses zod-validated data; never interpolates raw input into HTML or shell.

### 6.6 Accessibility
- `<html lang="es">`
- Skip-to-content link at top of `<body>`: visually hidden until focused, anchors to `#main`
- `<main id="main">` wrapper around page content
- All Lucide icons: `aria-hidden` when decorative; `aria-label` (Spanish) when they convey meaning standalone
- Phone CTAs: `aria-label="Llamar a De los Santos Electrical al 787-466-0768"`
- Form fields: visible `<label>`, `aria-required` on required fields, `aria-describedby` on fields with helper or error text
- Color contrast: verified for `theme-sunset` light mode (gradient text uses a fallback solid color via `color: hsl(var(--brand))` in case `background-clip:text` fails)
- Focus rings on all interactive elements (already covered by nexino-ui Button/Hero)
- All anchor links scroll smoothly via existing `html { scroll-behavior: smooth }`

### 6.7 Environment variables (`.env.local`, documented in `README.md`)
- `UPSTASH_REDIS_REST_URL` (optional — fail-open if unset)
- `UPSTASH_REDIS_REST_TOKEN` (optional — fail-open if unset)

## 7. Metadata + SEO

`app/layout.tsx` metadata in Spanish:
- `title`: `De los Santos Electrical — Perito Electricista en Puerto Rico`
- `description`: `Trabajos eléctricos residenciales, comerciales e industriales. Certificaciones eléctricas y estimados gratis. Llama 787-466-0768.`
- `openGraph` + `twitter` cards with same content (no image for demo)
- `alternates.canonical: 'https://...'` filled in after Vercel deploys

## 8. Out of scope

- Real email sending (Resend/SendGrid). Form logs to server console only. `// TODO` comment in the action.
- Cookie consent banner — no analytics, no banner needed.
- SPF/DKIM/DMARC DNS — needed only when prospect signs and we set up real domain email.
- Custom domain (Vercel preview URL is fine for the pitch).
- Backup strategy — no real persisted data.
- Image assets / hero photo — using brand gradient backgrounds and icons only.
- EN/ES toggle.
- Sitemap.xml, robots.txt — can add if/when prospect signs.
- WAF beyond Vercel's defaults.

## 9. Verification

After implementation:
1. `npm run dev` boots locally without errors.
2. Every section renders correctly in `theme-sunset` light mode.
3. Phone CTAs trigger phone dialer on mobile (tested via DevTools mobile view).
4. Contact form: valid submission → success state; invalid input → field errors; honeypot filled → silent success; rate limit triggered after 5 attempts (if Upstash configured).
5. `/privacy` and `/terminos` pages render with all sections.
6. Lighthouse accessibility score ≥95 on the home page.
7. Security headers present in response (verified via `curl -I` against `npm run dev` or deployed URL).
8. `npm run build` succeeds without errors or warnings.

## 10. Deliverable

Once approved and merged:
- `npm run dev` for local review
- `vercel` deploy → unique preview URL to send to the prospect
- README in `/README.md` with: project overview, env var setup, deploy instructions, "what's stubbed" notes

## 11. Open items

None. All architectural and content decisions are locked. Implementation details (e.g., exact spacing tweaks on the FAQ page) will be settled during implementation against the dev server.
