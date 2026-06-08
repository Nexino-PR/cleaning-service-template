'use client'

import { useEffect, useState } from 'react'
import { cn } from '../../lib/cn'

interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  businessName: string
  links: NavLink[]
  ctaText?: string
  ctaHref?: string
  className?: string
}

export function Navbar({ businessName, links, ctaText, ctaHref, className }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ease-soft',
        scrolled
          ? 'bg-background/80 border-b border-border-glass/60 shadow-glass'
          : 'bg-background/40 border-b border-transparent',
        className
      )}
    >
      <div aria-hidden className="h-1 w-full bg-gradient-brand" />
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <span className="text-xl font-heading font-bold text-foreground tracking-tight">
          {businessName}
        </span>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-brand transition-colors duration-200 ease-soft"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {ctaText && ctaHref && (
            <a
              href={ctaHref}
              className="hidden md:inline-flex items-center px-5 py-2.5 bg-gradient-brand text-brand-foreground font-semibold rounded-xl shadow-brand-md hover:shadow-brand-lg hover:-translate-y-0.5 transition-all duration-200 ease-soft"
            >
              {ctaText}
            </a>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span
              className={`block h-0.5 w-6 bg-foreground transition-all duration-200 ease-soft ${
                mobileOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-foreground transition-all duration-200 ease-soft ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-foreground transition-all duration-200 ease-soft ${
                mobileOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-xl border-t border-border-glass/60 px-4 py-4 space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-foreground/70 hover:text-brand hover:bg-secondary/50 rounded-lg font-medium transition-colors duration-200 ease-soft"
            >
              {link.label}
            </a>
          ))}
          {ctaText && ctaHref && (
            <a
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="block mt-2 px-3 py-2.5 bg-gradient-brand text-brand-foreground font-semibold rounded-xl text-center shadow-brand-sm"
            >
              {ctaText}
            </a>
          )}
        </div>
      )}
    </header>
  )
}
