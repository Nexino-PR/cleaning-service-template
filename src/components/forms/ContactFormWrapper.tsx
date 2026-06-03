import { ContactForm, ContactFormLabels } from './ContactForm'
import { submitContactAction } from '@/app/actions/contact'

interface ContactFormWrapperProps {
  heading?: string
  labels?: ContactFormLabels
  className?: string
}

export async function ContactFormWrapper({ heading, labels, className }: ContactFormWrapperProps) {
  async function handleSubmit(data: Parameters<typeof submitContactAction>[0]) {
    'use server'
    const result = await submitContactAction(data)
    if (!result.ok) {
      throw new Error(result.error ?? 'Error desconocido')
    }
  }

  return (
    <ContactForm
      heading={heading}
      labels={labels}
      className={className}
      onSubmit={handleSubmit}
    />
  )
}
