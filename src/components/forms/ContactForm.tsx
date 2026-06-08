'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'

interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
  website?: string
}

export interface ContactFormLabels {
  heading?: string
  name?: string
  email?: string
  phone?: string
  message?: string
  submit?: string
  sending?: string
  success?: string
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>
  heading?: string
  labels?: ContactFormLabels
  className?: string
}

const defaultLabels: Required<ContactFormLabels> = {
  heading: 'Get in Touch',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  message: 'Message',
  submit: 'Send Message',
  sending: 'Sending...',
  success: 'Message sent! We will get back to you shortly.',
}

export function ContactForm({ onSubmit, heading, labels, className }: ContactFormProps) {
  const l = { ...defaultLabels, ...labels, heading: heading ?? labels?.heading ?? defaultLabels.heading }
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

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

  const fieldClass =
    'w-full px-4 py-3 rounded-xl bg-card/70 backdrop-blur-md border border-border-glass/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all duration-200 ease-soft'

  if (submitted) {
    return (
      <section className={cn('py-20', className)}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-card/70 backdrop-blur-xl border border-border-glass/60 shadow-glass p-12 text-center">
            <p className="text-2xl font-heading font-semibold text-foreground">
              {l.success}
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className={cn('py-20', className)}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl text-foreground text-center mb-10">
          {l.heading}
        </h2>
        <div className="rounded-2xl bg-card/70 backdrop-blur-xl border border-border-glass/60 shadow-glass p-8">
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
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                {l.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                {l.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                {l.phone}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                {l.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                className={cn(fieldClass, 'resize-none')}
              />
            </div>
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
          </form>
        </div>
      </div>
    </section>
  )
}
