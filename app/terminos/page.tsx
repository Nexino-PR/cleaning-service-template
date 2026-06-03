import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Términos y Aviso Legal — De los Santos Electrical',
  description: 'Términos de uso y aviso legal de nuestros servicios.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = '3 de junio de 2026'

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-brand hover:underline mb-8"
      >
        ← Volver a inicio
      </Link>

      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-2">
        Términos y Aviso Legal
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        Última actualización: {LAST_UPDATED}
      </p>

      <div className="prose prose-sm sm:prose max-w-none space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Estimados
          </h2>
          <p>
            Los estimados que ofrecemos son gratuitos e informativos. No constituyen un
            contrato vinculante hasta que ambas partes firmen un acuerdo de trabajo por
            escrito o por medios electrónicos. Cualquier variación significativa en el
            alcance del trabajo puede resultar en una actualización del estimado.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Limitación de responsabilidad
          </h2>
          <p>
            La información de este sitio web es de carácter informativo. Todo trabajo
            eléctrico requiere evaluación presencial por un perito licenciado antes de
            ejecutarse. No nos hacemos responsables por trabajos realizados sin nuestra
            supervisión directa basándose únicamente en información de este sitio.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Propiedad intelectual
          </h2>
          <p>
            Todo el contenido de este sitio web —incluyendo textos, imágenes, logo y diseño—
            es propiedad de De los Santos Electrical, salvo que se indique lo contrario. No
            está autorizada su reproducción sin permiso por escrito.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Cambios a estos términos
          </h2>
          <p>
            Estos términos pueden actualizarse sin previo aviso. La fecha de última
            actualización aparece al inicio de esta página.
          </p>
        </section>
      </div>
    </article>
  )
}
