export default function Services() {
  const services = [
    'Mobile Apps',
    'Web Apps',
    'Websites',
    'UI/UX Design',
    'Branding',
    'Marketing',
  ];

  return (
    <section className="py-20 px-4" style={{ backgroundColor: '#F9F7F3' }}>
      <div className="container-custom">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          style={{ color: '#1A1A17' }}
        >
          Services We Offer
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {services.map((service) => (
            <div
              key={service}
              className="px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-card cursor-pointer"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#1A1A17',
              }}
            >
              {service}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
