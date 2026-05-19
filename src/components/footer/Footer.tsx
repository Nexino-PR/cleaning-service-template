interface FooterProps {
  businessName: string
  phone?: string
  email?: string
  address?: string
}

export function Footer({ businessName, phone, email, address }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-nexino-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-heading font-bold mb-4">{businessName}</h3>
            {address && <p className="text-gray-400 text-sm">{address}</p>}
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              {phone && <p>{phone}</p>}
              {email && <p>{email}</p>}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Built by</h4>
            <p className="text-gray-400 text-sm">
              Nexino —{' '}
              <a href="https://nexinopr.com" className="hover:text-white transition-colors">
                nexinopr.com
              </a>
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© {year} {businessName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
