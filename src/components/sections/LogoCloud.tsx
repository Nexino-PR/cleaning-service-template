import * as React from 'react'
import { cn } from '../../lib/cn'

export interface Logo {
  src: string
  alt: string
  href?: string
}

export interface LogoCloudProps {
  title?: string
  logos: Logo[]
  className?: string
}

export function LogoCloud({ title, logos, className }: LogoCloudProps) {
  return (
    <section className={cn('py-16 px-4 sm:px-6 lg:px-8', className)}>
      <div className="mx-auto max-w-6xl">
        {title && (
          <p className="text-center text-sm uppercase tracking-widest text-muted-foreground mb-8">
            {title}
          </p>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-10 gap-y-8 items-center justify-items-center">
          {logos.map((logo, i) => {
            const img = (
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-8 w-auto opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 ease-soft"
              />
            )
            return logo.href ? (
              <a key={i} href={logo.href} target="_blank" rel="noopener noreferrer">
                {img}
              </a>
            ) : (
              <React.Fragment key={i}>{img}</React.Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
