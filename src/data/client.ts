import {
  Home,
  Building2,
  Factory,
  FileCheck,
  Calculator,
  Zap,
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
  { label: 'Servicios', href: '#servicios' },
  { label: '¿Por qué nosotros?', href: '#por-que-nosotros' },
  { label: 'Preguntas Frecuentes', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroContent = {
  eyebrow: 'Perito Electricista · Puerto Rico',
  title: 'Trabajos eléctricos seguros, certificados y bien hechos.',
  subtitle:
    'Residencial, comercial e industrial. Certificaciones eléctricas. Estimados gratis y sin compromiso.',
  primaryCtaLabel: 'Llamar 787-466-0768',
  secondaryCtaLabel: 'Ver servicios',
  secondaryCtaHref: '#servicios',
}

export const stats: { value: string; label: string }[] = [
  { value: 'Perito', label: 'Licenciado' },
  { value: 'Gratis', label: 'Estimados' },
  { value: 'Certificado', label: 'Trabajos' },
  { value: 'Toda PR', label: 'Servicio' },
]

export interface ServiceItem {
  icon: LucideIcon
  title: string
  description: string
}

export const services: ServiceItem[] = [
  {
    icon: Home,
    title: 'Residencial',
    description:
      'Instalaciones, paneles eléctricos, tomacorrientes, iluminación, abanicos y reparaciones en el hogar.',
  },
  {
    icon: Building2,
    title: 'Comercial',
    description:
      'Oficinas, locales comerciales, restaurantes y plazas. Trabajos diurnos o nocturnos según tu operación.',
  },
  {
    icon: Factory,
    title: 'Industrial',
    description:
      'Fábricas, plantas y equipos de alto voltaje. Servicio especializado para entornos industriales.',
  },
  {
    icon: FileCheck,
    title: 'Certificaciones Eléctricas',
    description:
      'Para venta de propiedad, permisos, AAA e inspecciones. Cumplen con el código eléctrico vigente.',
  },
  {
    icon: Calculator,
    title: 'Estimados Gratis',
    description:
      'Visita presencial o consulta por teléfono. Te decimos el costo antes de empezar.',
  },
  {
    icon: Zap,
    title: 'Emergencias',
    description:
      'Respuesta rápida cuando se va la luz o hay un problema urgente. Llámanos al 787-466-0768.',
  },
]

export const whyUs: ServiceItem[] = [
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
