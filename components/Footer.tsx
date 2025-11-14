import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-4" style={{ backgroundColor: '#1A1A17' }}>
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Image
              src="/logo.png"
              alt="Pixel Goat"
              width={160}
              height={40}
              className="h-10 w-auto mb-6 brightness-0 invert"
            />
            <p
              className="mb-6 max-w-md"
              style={{ color: '#FFFFFF', opacity: 0.7 }}
            >
              Your dedicated design and development team. Subscribe and get unlimited requests for one flat monthly fee.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ color: '#FFFFFF' }}>
              Services
            </h4>
            <ul className="space-y-3">
              {['Mobile Apps', 'Web Apps', 'Websites', 'UI/UX Design', 'Branding', 'Marketing'].map(
                (service) => (
                  <li key={service}>
                    <a
                      href="#"
                      className="transition-colors duration-300 hover:text-orange-500"
                      style={{ color: '#FFFFFF', opacity: 0.7 }}
                    >
                      {service}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ color: '#FFFFFF' }}>
              Company
            </h4>
            <ul className="space-y-3">
              {['About', 'Pricing', 'FAQ', 'Contact', 'Blog', 'Careers'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="transition-colors duration-300 hover:text-orange-500"
                      style={{ color: '#FFFFFF', opacity: 0.7 }}
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}
        >
          <p style={{ color: '#FFFFFF', opacity: 0.5 }}>
            © {currentYear} Pixel Goat. All rights reserved.
          </p>

          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-300 hover:text-orange-500"
                style={{ color: '#FFFFFF', opacity: 0.5 }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
