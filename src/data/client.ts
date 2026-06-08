import {
  BadgeCheck,
  ShieldCheck,
  HandCoins,
  type LucideIcon,
} from 'lucide-react'

export const client = {
  businessName: 'De los Santos Electrical',
  tagline: 'Perito Electricista',
  phone: '787-466-0768',
  phoneTel: 'tel:7874660768',
  serviceArea: 'Servicio en toda Puerto Rico',
  licensePlaceholder: 'Lic. #____',
}

export const navLinks: { label: string; href: string }[] = [
  { label: 'Servicios', href: '#residencial' },
  { label: 'Nosotros', href: '#por-que-nosotros' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroContent = {
  eyebrow: 'PERITO ELECTRICISTA · PUERTO RICO',
  title: 'Trabajos eléctricos seguros, certificados y bien hechos.',
  phoneLabel: 'Llamar 787-466-0768',
  tagline: 'Estimados gratis · Toda PR',
  defaultPhoto: '/images/hero-residencial.webp',
  defaultPhotoAlt: 'Electricista licenciado instalando tomacorrientes en una pared residencial',
}

export interface HeroService {
  id: 'residencial' | 'comercial' | 'industrial'
  label: string
  photo: string
  alt: string
}

export const heroServices: HeroService[] = [
  {
    id: 'residencial',
    label: 'RESIDENCIAL',
    photo: '/images/hero-residencial.webp',
    alt: 'Electricista licenciado instalando tomacorrientes en una pared residencial',
  },
  {
    id: 'comercial',
    label: 'COMERCIAL',
    photo: '/images/hero-comercial.webp',
    alt: 'Electricista instalando una bombilla con luz cálida en un local comercial',
  },
  {
    id: 'industrial',
    label: 'INDUSTRIAL',
    photo: '/images/hero-industrial.webp',
    alt: 'Instalador autorizado trabajando en un panel eléctrico industrial',
  },
]

export interface ServiceSectionData {
  id: HeroService['id']
  number: string
  title: string
  lead: string
  bullets: string[]
  photo: string
  photoAlt: string
}

export const serviceSections: ServiceSectionData[] = [
  {
    id: 'residencial',
    number: '01',
    title: 'Residencial',
    lead:
      'Tu casa funciona con electricidad. Cuando algo falla o necesitas algo nuevo, queremos que sea seguro, esté al código y dure años — no semanas.',
    bullets: [
      'Instalación y reemplazo de paneles eléctricos',
      'Tomacorrientes, interruptores y abanicos de techo',
      'Iluminación interior y exterior, dimmers y LED',
      'Reparaciones de emergencia 24/7',
    ],
    photo: '/images/hero-residencial.webp',
    photoAlt: 'Electricista trabajando en instalación residencial',
  },
  {
    id: 'comercial',
    number: '02',
    title: 'Comercial',
    lead:
      'Negocios, oficinas, locales, restaurantes y plazas. Trabajos diurnos o nocturnos para que tu operación no pare.',
    bullets: [
      'Iluminación de locales y cartelería',
      'Tomacorrientes especializados para equipos',
      'Cumplimiento del código eléctrico para inspecciones',
      'Mantenimiento preventivo programado',
    ],
    photo: '/images/hero-comercial.webp',
    photoAlt: 'Instalación eléctrica en local comercial',
  },
  {
    id: 'industrial',
    number: '03',
    title: 'Industrial',
    lead:
      'Fábricas, plantas y equipos de alto voltaje. Servicio especializado para entornos donde la confiabilidad y la seguridad no son negociables.',
    bullets: [
      'Paneles industriales y subestaciones',
      'Cableado de alta tensión',
      'Sistemas de respaldo y generadores',
      'Diagnóstico y resolución de fallas en línea',
    ],
    photo: '/images/hero-industrial.webp',
    photoAlt: 'Instalador autorizado trabajando en panel eléctrico industrial',
  },
]

export const certificacionesPanel = {
  sectionTitle: 'Más que electricidad',
  photo: '/images/certificaciones.webp',
  photoAlt: 'Lápiz sobre un plano arquitectónico con dimensiones eléctricas',
  cards: [
    {
      title: 'Certificaciones Eléctricas',
      description:
        'Para venta de propiedad, permisos de construcción, AAA e inspecciones. Cumplen con el código eléctrico vigente y vienen firmadas por perito licenciado.',
    },
    {
      title: 'Estimados Gratis',
      description:
        'Visita presencial o consulta por teléfono. Te decimos el costo antes de empezar — sin sorpresas, sin cargos ocultos.',
    },
  ],
}

export interface WhyUsItem {
  icon: LucideIcon
  title: string
  description: string
}

export const whyUs: WhyUsItem[] = [
  {
    icon: BadgeCheck,
    title: 'Perito Licenciado',
    description:
      'Trabajos firmados y respaldados por un perito eléctrico autorizado en Puerto Rico.',
  },
  {
    icon: ShieldCheck,
    title: 'Certificaciones que Cumplen el Código',
    description:
      'Certificaciones eléctricas válidas para AAA, permisos de construcción y ventas de propiedad.',
  },
  {
    icon: HandCoins,
    title: 'Estimados Honestos',
    description: 'Te decimos el precio antes de empezar. Sin sorpresas ni cargos ocultos.',
  },
]

export const faqItems: { question: string; answer: string }[] = [
  {
    question: '¿Cuánto cuesta un estimado?',
    answer: 'Los estimados son completamente gratis y sin compromiso.',
  },
  {
    question: '¿Trabajan en toda la isla?',
    answer:
      'Sí, atendemos toda Puerto Rico. Llámanos para confirmar disponibilidad en tu área.',
  },
  {
    question: '¿Pueden hacer certificaciones eléctricas para vender mi casa?',
    answer:
      'Sí. Inspeccionamos, identificamos cualquier reparación necesaria, y emitimos la certificación.',
  },
  {
    question: '¿Cuánto tarda un trabajo típico?',
    answer:
      'Depende del trabajo. Reparaciones menores el mismo día; instalaciones más grandes, te damos un cronograma claro en el estimado.',
  },
  {
    question: '¿Atienden emergencias?',
    answer: 'Sí. Llama al 787-466-0768 y respondemos lo antes posible.',
  },
  {
    question: '¿Aceptan ATH Móvil?',
    answer: 'Sí, también efectivo y transferencias bancarias.',
  },
]

export const ctaSection = {
  title: '¿Necesitas un electricista hoy?',
  description: 'Llámanos para un estimado gratis. Respondemos rápido.',
  primaryLabel: 'Llamar 787-466-0768',
  secondaryLabel: 'Enviar mensaje',
  secondaryHref: '#contacto',
}

export const contactFormLabels = {
  heading: 'Hablemos',
  name: 'Nombre',
  email: 'Email',
  phone: 'Teléfono',
  message: 'Mensaje · ¿En qué te podemos ayudar?',
  submit: 'Enviar mensaje',
  sending: 'Enviando...',
  success: 'Mensaje recibido. Te llamaremos pronto.',
}

export const footerLegal = {
  privacy: { label: 'Política de Privacidad', href: '/privacy' },
  terms: { label: 'Términos y Aviso Legal', href: '/terminos' },
}
