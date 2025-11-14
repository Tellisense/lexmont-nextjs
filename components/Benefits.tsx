export default function Benefits() {
  const benefits = [
    {
      icon: '🚀',
      title: 'Lightning Fast',
      description: 'Get your project up and running in days, not months. Our streamlined process ensures rapid delivery.',
    },
    {
      icon: '💰',
      title: 'Predictable Pricing',
      description: 'One flat monthly fee. No surprises, no hidden costs. Cancel anytime with no questions asked.',
    },
    {
      icon: '🎨',
      title: 'Premium Design',
      description: 'Beautiful, modern designs that make your product stand out and delight your users.',
    },
    {
      icon: '⚡',
      title: 'Expert Developers',
      description: 'Senior developers with years of experience building scalable, high-performance applications.',
    },
    {
      icon: '🔄',
      title: 'Unlimited Revisions',
      description: 'Unlimited revisions until you\'re 100% satisfied. We don\'t stop until you\'re happy.',
    },
    {
      icon: '🎯',
      title: 'Dedicated Team',
      description: 'Your own dedicated team that learns your business and becomes an extension of your company.',
    },
  ];

  return (
    <section className="py-20 px-4" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container-custom">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-6"
          style={{ color: '#1A1A17' }}
        >
          Why Choose Us?
        </h2>

        <p
          className="text-xl text-center mb-16 max-w-3xl mx-auto"
          style={{ color: '#5F5F5F' }}
        >
          We combine speed, quality, and affordability to deliver exceptional results
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="p-8 rounded-2xl transition-all duration-300 hover:scale-105 shadow-card"
              style={{ backgroundColor: '#F9F7F3' }}
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3
                className="text-2xl font-bold mb-3"
                style={{ color: '#1A1A17' }}
              >
                {benefit.title}
              </h3>
              <p style={{ color: '#5F5F5F' }}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
