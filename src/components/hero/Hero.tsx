import * as React from 'react'
import { cn } from '../../lib/cn'

type HeroVariant = 'centered' | 'split' | 'image-right' | 'video'

interface HeroContextValue {
  variant: HeroVariant
}

const HeroContext = React.createContext<HeroContextValue>({ variant: 'centered' })

export interface HeroProps {
  variant?: HeroVariant
  children: React.ReactNode
  className?: string
}

export function Hero({ variant = 'centered', children, className }: HeroProps) {
  return (
    <HeroContext.Provider value={{ variant }}>
      <section
        role="region"
        className={cn(
          'relative overflow-hidden min-h-[80vh] flex items-center bg-background text-foreground',
          className
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-brand-soft"
        />
        <div
          aria-hidden
          className="absolute -top-32 left-1/2 -translate-x-1/2 -z-10 h-[60vh] w-[80vw] bg-gradient-brand opacity-20 blur-3xl rounded-full"
        />
        <div
          className={cn(
            'relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 animate-fade-up',
            variant === 'centered' && 'text-center flex flex-col items-center',
            variant === 'split' &&
              'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center',
            variant === 'image-right' &&
              'grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center',
            variant === 'video' && 'text-center flex flex-col items-center'
          )}
        >
          {children}
        </div>
      </section>
    </HeroContext.Provider>
  )
}

Hero.Eyebrow = function HeroEyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-brand/10 text-brand text-xs font-semibold tracking-wider uppercase px-3 py-1 mb-6 border border-brand/20',
        className
      )}
    >
      {children}
    </span>
  )
}

Hero.Title = function HeroTitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h1
      className={cn(
        'font-heading font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-foreground',
        className
      )}
    >
      {children}
    </h1>
  )
}

Hero.Subtitle = function HeroSubtitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { variant } = React.useContext(HeroContext)
  return (
    <p
      className={cn(
        'mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed',
        (variant === 'centered' || variant === 'video') && 'max-w-2xl mx-auto',
        className
      )}
    >
      {children}
    </p>
  )
}

Hero.Actions = function HeroActions({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { variant } = React.useContext(HeroContext)
  return (
    <div
      className={cn(
        'mt-10 flex flex-col sm:flex-row gap-4',
        (variant === 'centered' || variant === 'video') && 'justify-center',
        className
      )}
    >
      {children}
    </div>
  )
}

Hero.Media = function HeroMedia({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden border border-border-glass/60 shadow-brand-lg',
        className
      )}
    >
      {children}
    </div>
  )
}
