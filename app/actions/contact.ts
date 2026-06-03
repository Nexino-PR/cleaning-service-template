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
