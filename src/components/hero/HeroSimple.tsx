import { cn } from '../../lib/cn'

interface HeroSimpleProps {
  title: string
  subtitle: string
  ctaText: string
  ctaHref: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
  backgroundImage?: string
  className?: string
}

/**
 * @deprecated Use the new compound `<Hero>` component. `HeroSimple` is the legacy
 * prop-driven API kept for back-compat. It will be removed in v1.0.
 */
export function HeroSimple({
  title,
  subtitle,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  backgroundImage,
  className,
}: HeroSimpleProps) {
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.warn(
      '[nexino-ui] <HeroSimple> is deprecated. Migrate to the compound <Hero> API.'
    )
  }

  return (
    <section
      role="region"
      className={cn(
        'relative min-h-screen flex items-center justify-center bg-background text-foreground',
        className
      )}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      {backgroundImage && <div className="absolute inset-0 bg-background/70" />}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6 text-foreground">
          {title}
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-brand text-brand-foreground font-semibold rounded-xl shadow-brand-md hover:shadow-brand-lg hover:-translate-y-0.5 transition-all duration-200 ease-soft text-lg"
          >
            {ctaText}
          </a>
          {secondaryCtaText && secondaryCtaHref && (
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center justify-center px-8 py-4 border border-border bg-transparent text-foreground font-semibold rounded-xl hover:bg-secondary/50 transition-colors duration-200 ease-soft text-lg"
            >
              {secondaryCtaText}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
