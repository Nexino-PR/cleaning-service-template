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
        <h2 id={`${id}-title`} className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6">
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
