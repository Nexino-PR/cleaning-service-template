import * as React from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../../lib/cn'

export interface FeatureItem {
  icon: LucideIcon
  title: string
  description: string
}

export interface FeaturesProps {
  title?: string
  subtitle?: string
  items: FeatureItem[]
  columns?: 2 | 3 | 4
  className?: string
}

const columnClasses: Record<NonNullable<FeaturesProps['columns']>, string> = {
  2: 'md:grid-cols-2 lg:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
}

export function Features({
  title,
  subtitle,
  items,
  columns = 3,
  className,
}: FeaturesProps) {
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
        <div className={cn('grid grid-cols-1 gap-6', columnClasses[columns])}>
          {items.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-card/70 backdrop-blur-xl border border-border-glass/60 p-6 shadow-glass transition-all duration-300 ease-soft hover:-translate-y-1 hover:shadow-brand-md"
              >
                <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-brand-soft text-brand mb-5">
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-xl bg-gradient-brand opacity-20 blur-md"
                  />
                  <Icon className="relative h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
