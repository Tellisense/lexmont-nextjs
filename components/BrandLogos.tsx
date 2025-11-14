export default function BrandLogos() {
  const brands = [
    'Google',
    'Microsoft',
    'Apple',
    'Amazon',
    'Meta',
    'Netflix',
  ];

  return (
    <section className="py-16 px-4" style={{ backgroundColor: '#F9F7F3' }}>
      <div className="container-custom">
        <p
          className="text-center text-sm uppercase tracking-wider mb-12 font-semibold"
          style={{ color: '#5F5F5F' }}
        >
          Trusted by teams from
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {brands.map((brand) => (
            <div
              key={brand}
              className="flex items-center justify-center p-6 rounded-lg transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <span
                className="text-2xl font-bold"
                style={{ color: '#1A1A17', opacity: 0.6 }}
              >
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
