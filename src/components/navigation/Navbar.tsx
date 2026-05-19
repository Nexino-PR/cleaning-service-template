'use client'

import { useState } from 'react'

interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  businessName: string
  links: NavLink[]
  ctaText?: string
  ctaHref?: string
}

export function Navbar({ businessName, links, ctaText, ctaHref }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <span className="text-xl font-heading font-bold text-nexino-primary">
          {businessName}
        </span>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-600 hover:text-nexino-primary font-medium transition-colors"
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
              className="hidden md:inline-flex items-center px-5 py-2.5 bg-nexino-accent text-white font-semibold rounded-lg hover:bg-nexino-accent/90 transition-colors"
            >
              {ctaText}
            </a>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-nexino-primary transition-all duration-200 ${
                mobileOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-nexino-primary transition-all duration-200 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-nexino-primary transition-all duration-200 ${
                mobileOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-gray-600 hover:text-nexino-primary hover:bg-gray-50 rounded-lg font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          {ctaText && ctaHref && (
            <a
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="block mt-2 px-3 py-2.5 bg-nexino-accent text-white font-semibold rounded-lg text-center hover:bg-nexino-accent/90 transition-colors"
            >
              {ctaText}
            </a>
          )}
        </div>
      )}
    </header>
  )
}
