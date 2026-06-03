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
