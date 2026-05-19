interface Service {
  title: string
  description: string
  icon?: string
}

interface ServiceBlockProps {
  heading: string
  subheading?: string
  services: Service[]
}

export function ServiceBlock({ heading, subheading, services }: ServiceBlockProps) {
  return (
    <section id="services" className="py-20 bg-nexino-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-nexino-primary mb-4">
            {heading}
          </h2>
          {subheading && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subheading}</p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {service.icon && (
                <div className="text-4xl mb-4">{service.icon}</div>
              )}
              <h3 className="text-xl font-heading font-semibold text-nexino-primary mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
