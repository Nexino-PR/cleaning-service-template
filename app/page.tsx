import { Navbar } from '@/src/components/navigation/Navbar'
import { Hero } from '@/src/components/hero/Hero'
import { Footer } from '@/src/components/footer/Footer'
import { Stats } from '@/src/components/sections/Stats'
import { Features } from '@/src/components/sections/Features'
import { FAQ } from '@/src/components/sections/FAQ'
import { CTASection } from '@/src/components/sections/CTASection'
import { ContactFormWrapper } from '@/src/components/forms/ContactFormWrapper'
import { Button } from '@/src/components/ui/Button'
import {
  client,
  navLinks,
  heroContent,
  stats,
  services,
  whyUs,
  faqItems,
  ctaSection,
  contactFormLabels,
} from '@/src/data/client'

export default function Home() {
  return (
    <>
      <Navbar
        businessName={client.businessName}
        links={navLinks}
        ctaText={client.phone}
        ctaHref={client.phoneTel}
      />

      <Hero variant="centered">
        <Hero.Eyebrow>{heroContent.eyebrow}</Hero.Eyebrow>
        <Hero.Title>{heroContent.title}</Hero.Title>
        <Hero.Subtitle>{heroContent.subtitle}</Hero.Subtitle>
        <Hero.Actions>
          <Button
            asChild
            variant="gradient"
            size="lg"
            aria-label={`Llamar a ${client.businessName} al ${client.phone}`}
          >
            <a href={client.phoneTel}>{heroContent.primaryCtaLabel}</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={heroContent.secondaryCtaHref}>{heroContent.secondaryCtaLabel}</a>
          </Button>
        </Hero.Actions>
      </Hero>

      <Stats items={stats} />

      <div id="servicios">
        <Features
          title="Servicios"
          subtitle="Todo tipo de trabajos eléctricos, hechos a tiempo y con responsabilidad."
          items={services}
        />
      </div>

      <div id="por-que-nosotros">
        <Features title="¿Por qué nosotros?" items={whyUs} columns={3} />
      </div>

      <div id="faq">
        <FAQ title="Preguntas Frecuentes" items={faqItems} />
      </div>

      <CTASection
        title={ctaSection.title}
        description={ctaSection.description}
        primary={{ label: ctaSection.primaryLabel, href: client.phoneTel }}
        secondary={{ label: ctaSection.secondaryLabel, href: ctaSection.secondaryHref }}
      />

      <div id="contacto">
        <ContactFormWrapper
          heading={contactFormLabels.heading}
          labels={contactFormLabels}
        />
      </div>

      <Footer
        businessName={client.businessName}
        phone={client.phone}
        address={client.serviceArea}
        licenseNumber={client.licensePlaceholder}
        legalLinks={[
          { label: 'Política de Privacidad', href: '/privacy' },
          { label: 'Términos y Aviso Legal', href: '/terminos' },
        ]}
      />
    </>
  )
}
