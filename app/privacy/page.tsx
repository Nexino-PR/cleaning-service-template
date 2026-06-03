import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidad — De los Santos Electrical',
  description: 'Cómo recopilamos, usamos y protegemos tu información.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = '3 de junio de 2026'

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-brand hover:underline mb-8"
      >
        ← Volver a inicio
      </Link>

      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-2">
        Política de Privacidad
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        Última actualización: {LAST_UPDATED}
      </p>

      <div className="prose prose-sm sm:prose max-w-none space-y-8 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Qué información recopilamos?
          </h2>
          <p>
            A través del formulario de contacto recopilamos los datos que tú nos provees
            directamente: nombre, correo electrónico, número de teléfono y el mensaje que
            envías. Además, registramos información técnica estándar (dirección IP, navegador
            y fecha/hora de la solicitud) únicamente para fines de seguridad y prevención de
            abuso del formulario.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Cómo la usamos?
          </h2>
          <p>
            La información que envías por el formulario de contacto se usa exclusivamente
            para responder a tu consulta o coordinar un estimado. No vendemos, alquilamos ni
            compartimos tus datos con terceros para fines de mercadeo.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Cuánto tiempo guardamos tu información?
          </h2>
          <p>
            Las solicitudes recibidas a través del formulario de contacto se conservan por un
            máximo de noventa (90) días, salvo que sigamos coordinando un trabajo activo
            contigo. Después de ese período son eliminadas.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            ¿Cómo puedes solicitar que la borremos?
          </h2>
          <p>
            Puedes pedir la eliminación de tu información en cualquier momento llamándonos al{' '}
            <a href="tel:7874660768" className="text-brand hover:underline">
              787-466-0768
            </a>{' '}
            o respondiendo a cualquier mensaje que hayas recibido de nuestra parte.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Notificación de brecha de seguridad
          </h2>
          <p>
            En cumplimiento con la Ley 111 de 2005 de Puerto Rico, si ocurriera un acceso no
            autorizado a tu información, notificaremos a las personas afectadas dentro de los
            plazos requeridos por ley.
          </p>
        </section>

        <section>
          <h2 className="font-heading font-semibold text-xl text-foreground mb-3">
            Cambios a esta política
          </h2>
          <p>
            Esta política puede actualizarse sin previo aviso. La fecha de última
            actualización aparece al inicio de esta página.
          </p>
        </section>
      </div>
    </article>
  )
}
