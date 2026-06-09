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
                      'motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-soft',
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
            className="font-heading font-extrabold text-2xl lg:text-3xl xl:text-4xl text-brand-foreground hover:underline underline-offset-4 motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-soft"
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
                  'motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-soft',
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
          className="mt-4 block text-center font-heading font-extrabold text-2xl py-3 rounded-2xl bg-white text-foreground shadow-brand-sm hover:shadow-brand-md motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-soft"
        >
          {phoneLabel}
        </a>
        <p className="mt-3 text-center text-xs opacity-90">{tagline}</p>
      </div>
    </section>
  )
}
