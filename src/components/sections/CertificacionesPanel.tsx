import Image from 'next/image'
import { cn } from '@/src/lib/cn'

export interface CertificacionesPanelProps {
  sectionTitle: string
  photo: string
  photoAlt: string
  cards: { title: string; description: string }[]
  className?: string
}

export function CertificacionesPanel({
  sectionTitle,
  photo,
  photoAlt,
  cards,
  className,
}: CertificacionesPanelProps) {
  return (
    <section
      aria-label={sectionTitle}
      className={cn('relative w-full bg-background overflow-hidden', className)}
    >
      {/* Right-side blueprint photo (desktop) */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[40%]">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          sizes="40vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-brand-soft mix-blend-multiply opacity-60"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10">
        <div>
          <h2 className="font-heading font-extrabold tracking-tight text-4xl sm:text-5xl text-foreground mb-10">
            {sectionTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {cards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-card/80 backdrop-blur-md border border-border-glass/60 p-6 shadow-glass"
              >
                <h3 className="font-heading font-bold text-lg text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Mobile photo (below text on small screens) */}
        <div className="lg:hidden relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
          <Image src={photo} alt={photoAlt} fill sizes="100vw" className="object-cover" />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-brand-soft mix-blend-multiply opacity-60"
          />
        </div>
      </div>
    </section>
  )
}
