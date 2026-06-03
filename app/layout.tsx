import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const heading = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-heading',
})

export const metadata: Metadata = {
  title: 'De los Santos Electrical — Perito Electricista en Puerto Rico',
  description:
    'Trabajos eléctricos residenciales, comerciales e industriales. Certificaciones eléctricas y estimados gratis. Llama 787-466-0768.',
  openGraph: {
    title: 'De los Santos Electrical — Perito Electricista en Puerto Rico',
    description:
      'Trabajos eléctricos residenciales, comerciales e industriales. Certificaciones eléctricas y estimados gratis. Llama 787-466-0768.',
    locale: 'es_PR',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${heading.variable} theme-sunset`}>
      <body className="bg-background text-foreground antialiased font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-foreground focus:shadow-brand-md focus:outline-none focus:ring-2 focus:ring-brand"
        >
          Saltar al contenido
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  )
}
