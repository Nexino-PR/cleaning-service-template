import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

export interface PricingTier {
  name: string
  price: string
  period?: string
  description?: string
  features: string[]
  cta: { label: string; href: string }
  highlighted?: boolean
}

export interface PricingProps {
  title?: string
  subtitle?: string
  tiers: PricingTier[]
  className?: string
}

export function Pricing({ title, subtitle, tiers, className }: PricingProps) {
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              data-highlighted={tier.highlighted ? 'true' : 'false'}
              className={cn(
                'relative rounded-2xl p-8 transition-all duration-300 ease-soft',
                tier.highlighted
                  ? 'bg-card border-2 border-transparent shadow-brand-lg [background-clip:padding-box] before:absolute before:inset-0 before:rounded-2xl before:p-[2px] before:-z-10 before:bg-gradient-brand before:[mask:linear-gradient(white,white)_content-box,linear-gradient(white,white)] before:[mask-composite:exclude]'
                  : 'bg-card/70 backdrop-blur-xl border border-border-glass/60 shadow-glass hover:shadow-brand-md'
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-gradient-brand text-brand-foreground text-xs font-semibold uppercase tracking-wider px-3 py-1 shadow-brand-sm">
                  Popular
                </span>
              )}
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">{tier.name}</h3>
              {tier.description && (
                <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>
              )}
              <div className="flex items-baseline gap-1 mb-6">
                <span
                  className={cn(
                    'font-heading font-bold text-4xl tracking-tight tabular-nums',
                    tier.highlighted
                      ? 'bg-gradient-brand bg-clip-text text-transparent'
                      : 'text-foreground'
                  )}
                >
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-brand shrink-0 mt-0.5" aria-hidden />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={tier.highlighted ? 'gradient' : 'outline'}
                className="w-full"
              >
                <a href={tier.cta.href}>{tier.cta.label}</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
