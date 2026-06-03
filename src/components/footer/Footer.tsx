import { cn } from '../../lib/cn'

interface FooterProps {
  businessName: string
  phone?: string
  email?: string
  address?: string
  className?: string
}

export function Footer({ businessName, phone, email, address, className }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer
      className={cn('relative bg-background text-muted-foreground', className)}
      role="contentinfo"
    >
      <div aria-hidden className="h-px bg-gradient-brand" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-brand-soft opacity-40 pointer-events-none"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3 tracking-tight">
              {businessName}
            </h3>
            {address && (
              <p className="text-sm leading-relaxed">{address}</p>
            )}
          </div>
          <div>
            <h4 className="text-sm font-heading font-semibold text-foreground mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-2 text-sm">
              {phone && (
                <p>
                  <a
                    href={`tel:${phone}`}
                    className="hover:text-brand transition-colors duration-200 ease-soft"
                  >
                    {phone}
                  </a>
                </p>
              )}
              {email && (
                <p>
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-brand transition-colors duration-200 ease-soft"
                  >
                    {email}
                  </a>
                </p>
              )}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-heading font-semibold text-foreground mb-4 uppercase tracking-wider">
              Built by
            </h4>
            <p className="text-sm">
              Nexino —{' '}
              <a
                href="https://nexinopr.com"
                className="hover:text-brand transition-colors duration-200 ease-soft"
              >
                nexinopr.com
              </a>
            </p>
          </div>
        </div>
        <div className="border-t border-border-glass/40 pt-6 text-center text-xs">
          <p>© {year} {businessName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
