import { Navbar } from '@/src/components/navigation/Navbar'
import { Footer } from '@/src/components/footer/Footer'
import { Features } from '@/src/components/sections/Features'
import { FAQ } from '@/src/components/sections/FAQ'
import { CTASection } from '@/src/components/sections/CTASection'
import { EditorialHero } from '@/src/components/sections/EditorialHero'
import { EditorialServiceSection } from '@/src/components/sections/EditorialServiceSection'
import { CertificacionesPanel } from '@/src/components/sections/CertificacionesPanel'
import { ContactFormWrapper } from '@/src/components/forms/ContactFormWrapper'
import {
  client,
  navLinks,
  heroContent,
  heroServices,
  serviceSections,
  certificacionesPanel,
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

      <EditorialHero
        eyebrow={heroContent.eyebrow}
        title={heroContent.title}
        defaultPhoto={heroContent.defaultPhoto}
        defaultPhotoAlt={heroContent.defaultPhotoAlt}
        services={heroServices}
        phoneLabel={heroContent.phoneLabel}
        phoneTel={client.phoneTel}
        tagline={heroContent.tagline}
        businessName={client.businessName}
      />

      {serviceSections.map((s, i) => (
        <EditorialServiceSection
          key={s.id}
          id={s.id}
          number={s.number}
          title={s.title}
          lead={s.lead}
          bullets={s.bullets}
          photo={s.photo}
          photoAlt={s.photoAlt}
          photoSide={i % 2 === 0 ? 'left' : 'right'}
          ctaLabel="Llamar para estimado"
          ctaHref={client.phoneTel}
        />
      ))}

      <CertificacionesPanel
        sectionTitle={certificacionesPanel.sectionTitle}
        photo={certificacionesPanel.photo}
        photoAlt={certificacionesPanel.photoAlt}
        cards={certificacionesPanel.cards}
      />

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
        <ContactFormWrapper heading={contactFormLabels.heading} labels={contactFormLabels} />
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
