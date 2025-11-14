export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Subscribe',
      description: 'Choose a plan and subscribe in minutes. No lengthy contracts or complicated onboarding.',
    },
    {
      number: '02',
      title: 'Request',
      description: 'Add as many design and development requests to your queue as you need. We\'ll work on them one by one.',
    },
    {
      number: '03',
      title: 'Receive',
      description: 'Get your completed work in 48 hours or less on average. Request revisions until you\'re satisfied.',
    },
    {
      number: '04',
      title: 'Repeat',
      description: 'Continue adding requests and we\'ll keep delivering. Pause or cancel anytime with no penalties.',
    },
  ];

  return (
    <section className="py-20 px-4" style={{ backgroundColor: '#F9F7F3' }}>
      <div className="container-custom">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-6"
          style={{ color: '#1A1A17' }}
        >
          How It Works
        </h2>

        <p
          className="text-xl text-center mb-16 max-w-3xl mx-auto"
          style={{ color: '#5F5F5F' }}
        >
          Get started in minutes with our simple, streamlined process
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold"
                style={{
                  backgroundColor: '#FF6311',
                  color: '#FFFFFF',
                }}
              >
                {step.number}
              </div>
              <h3
                className="text-2xl font-bold mb-3"
                style={{ color: '#1A1A17' }}
              >
                {step.title}
              </h3>
              <p style={{ color: '#5F5F5F' }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
