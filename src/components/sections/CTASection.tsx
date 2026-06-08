import * as React from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

export interface CTASectionProps {
  title: string
  description: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  className?: string
}

export function CTASection({
  title,
  description,
  primary,
  secondary,
  className,
}: CTASectionProps) {
  return (
    <section className={cn('py-20 px-4 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-brand text-brand-foreground p-12 sm:p-16 shadow-brand-lg">
          <div
            aria-hidden
            className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />
          <div className="relative max-w-3xl">
            <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-7xl leading-[1.05]">
              {title}
            </h2>
            <p className="mt-4 text-lg opacity-90 leading-relaxed">{description}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-foreground hover:bg-white/90 shadow-none"
              >
                <a href={primary.href}>{primary.label}</a>
              </Button>
              {secondary && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/40 bg-transparent text-white hover:bg-white/10"
                >
                  <a href={secondary.href}>{secondary.label}</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
