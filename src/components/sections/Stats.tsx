import * as React from 'react'
import { cn } from '../../lib/cn'

export interface StatItem {
  value: string
  label: string
  suffix?: string
}

export interface StatsProps {
  items: StatItem[]
  className?: string
}

export function Stats({ items, className }: StatsProps) {
  return (
    <section className={cn('py-16 px-4 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto max-w-6xl">
        <div
          className="grid grid-cols-2 gap-8"
          style={{ gridTemplateColumns: `repeat(${Math.min(items.length, 4)}, minmax(0, 1fr))` }}
        >
          {items.map((s, i) => (
            <div key={i} className="text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span className="font-heading font-bold text-4xl sm:text-5xl tabular-nums bg-gradient-brand bg-clip-text text-transparent">
                  {s.value}
                </span>
                {s.suffix && (
                  <span className="font-heading font-bold text-2xl bg-gradient-brand bg-clip-text text-transparent">
                    {s.suffix}
                  </span>
                )}
              </div>
              <div className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
