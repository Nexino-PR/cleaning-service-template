import * as React from 'react'
import { Quote } from 'lucide-react'
import { cn } from '../../lib/cn'

export interface Testimonial {
  quote: string
  author: string
  role?: string
  avatar?: string
  logo?: string
}

export interface TestimonialsProps {
  title?: string
  subtitle?: string
  items: Testimonial[]
  layout?: 'grid' | 'single'
  className?: string
}

export function Testimonials({
  title,
  subtitle,
  items,
  layout = 'grid',
  className,
}: TestimonialsProps) {
  if (layout === 'single' && items[0]) {
    const t = items[0]
    return (
      <section className={cn('py-20 px-4 sm:px-6 lg:px-8', className)}>
        <div className="mx-auto max-w-3xl text-center">
          <Quote className="h-12 w-12 mx-auto mb-6 text-brand opacity-40" aria-hidden />
          <blockquote className="font-heading font-semibold text-2xl sm:text-3xl leading-snug text-foreground">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-4">
            {t.avatar && (
              <img
                src={t.avatar}
                alt=""
                className="h-12 w-12 rounded-full object-cover ring-2 ring-border-glass/40"
              />
            )}
            <div className="text-left">
              <div className="font-semibold text-foreground">{t.author}</div>
              {t.role && <div className="text-sm text-muted-foreground">{t.role}</div>}
            </div>
          </figcaption>
        </div>
      </section>
    )
  }

  return (
    <section className={cn('py-20 px-4 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto max-w-6xl">
        {(title || subtitle) && (
          <div className="mb-12 text-center">
            {title && (
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-3">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
            )}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <figure
              key={i}
              className="rounded-2xl bg-card/70 backdrop-blur-xl border border-border-glass/60 p-6 shadow-glass"
            >
              <Quote className="h-6 w-6 text-brand opacity-50 mb-4" aria-hidden />
              <blockquote className="text-foreground leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.avatar && (
                  <img
                    src={t.avatar}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-border-glass/40"
                  />
                )}
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.author}</div>
                  {t.role && <div className="text-xs text-muted-foreground">{t.role}</div>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
