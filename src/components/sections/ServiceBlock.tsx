import * as React from 'react'
import { cn } from '../../lib/cn'

interface Service {
  title: string
  description: string
  icon?: React.ReactNode
}

interface ServiceBlockProps {
  heading: string
  subheading?: string
  services: Service[]
  className?: string
}

export function ServiceBlock({ heading, subheading, services, className }: ServiceBlockProps) {
  return (
    <section id="services" className={cn('py-20 px-4 sm:px-6 lg:px-8', className)}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-3">
            {heading}
          </h2>
          {subheading && (
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{subheading}</p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl bg-card/70 backdrop-blur-xl border border-border-glass/60 p-6 shadow-glass transition-all duration-300 ease-soft hover:-translate-y-1 hover:shadow-brand-md"
            >
              {service.icon && (
                <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-brand-soft text-brand mb-4">
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-xl bg-gradient-brand opacity-20 blur-md"
                  />
                  <span className="relative">{service.icon}</span>
                </div>
              )}
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
