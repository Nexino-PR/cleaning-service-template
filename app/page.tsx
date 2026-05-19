import { Navbar } from '../src/components/navigation/Navbar'
import { Hero } from '../src/components/hero/Hero'
import { ServiceBlock } from '../src/components/sections/ServiceBlock'
import { ContactForm } from '../src/components/forms/ContactForm'
import { Footer } from '../src/components/footer/Footer'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  {
    icon: '🏠',
    title: 'Residential Cleaning',
    description:
      'Regular home cleaning tailored to your schedule. We handle every room so you can focus on what matters.',
  },
  {
    icon: '🏢',
    title: 'Office Cleaning',
    description:
      'Keep your workspace professional and hygienic. After-hours service so your team arrives to a spotless office every morning.',
  },
  {
    icon: '✨',
    title: 'Deep Cleaning',
    description:
      'Top-to-bottom thorough clean for homes that need extra attention — perfect for seasonal refresh or before special events.',
  },
  {
    icon: '📦',
    title: 'Move-In / Move-Out',
    description:
      'Make transitions stress-free. We clean before you move in or after you move out so you can focus on your new chapter.',
  },
  {
    icon: '🪟',
    title: 'Window Cleaning',
    description:
      'Crystal-clear windows inside and out. We handle residential and light commercial windows safely and efficiently.',
  },
  {
    icon: '🔨',
    title: 'Post-Construction',
    description:
      'New renovation? We remove dust, debris, and residue so your newly renovated space is ready to enjoy right away.',
  },
]

const WHY_US = [
  { icon: '🛡️', title: 'Trusted & Insured', body: 'Fully licensed and insured. Your home and belongings are in safe hands.' },
  { icon: '🌿', title: 'Eco-Friendly Products', body: 'We use non-toxic, environmentally friendly cleaning solutions that are safe for kids and pets.' },
  { icon: '⭐', title: '5-Star Guarantee', body: 'Not satisfied? We come back and make it right — no questions asked.' },
]

export default function Home() {
  return (
    <>
      <Navbar
        businessName="Apex Cleaning Co."
        links={NAV_LINKS}
        ctaText="Get a Free Quote"
        ctaHref="#contact"
      />

      <Hero
        title="Your Home, Spotless."
        subtitle="Professional cleaning services for homes and offices across San Juan, Puerto Rico. Reliable, thorough, and always on time."
        ctaText="Get a Free Quote"
        ctaHref="#contact"
        secondaryCtaText="See Our Services"
        secondaryCtaHref="#services"
      />

      <ServiceBlock
        heading="What We Offer"
        subheading="From a quick tidy-up to a full deep clean — we have a service that fits your needs and your schedule."
        services={SERVICES}
      />

      {/* Why Us */}
      <section id="why-us" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-nexino-primary mb-4">
              Why Choose Apex?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We are a local Puerto Rico business built on trust, quality, and care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {WHY_US.map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-5xl mb-5">{item.icon}</div>
                <h3 className="text-xl font-heading font-semibold text-nexino-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm heading="Ready to Book? Let's Talk." />

      <Footer
        businessName="Apex Cleaning Co."
        phone="(787) 555-0123"
        email="info@apexcleaning.com"
        address="San Juan, Puerto Rico"
      />
    </>
  )
}
