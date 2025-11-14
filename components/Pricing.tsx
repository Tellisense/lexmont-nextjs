export default function Pricing() {
  const plans = [
    {
      name: 'Standard',
      price: '$4,995',
      period: 'per month',
      features: [
        'One request at a time',
        'Average 48h delivery',
        'Unlimited revisions',
        'Unlimited team members',
        'Pause or cancel anytime',
      ],
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$7,995',
      period: 'per month',
      features: [
        'Two requests at a time',
        'Average 24h delivery',
        'Unlimited revisions',
        'Unlimited team members',
        'Dedicated account manager',
        'Priority support',
        'Pause or cancel anytime',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      features: [
        'Unlimited requests',
        'Custom delivery timeline',
        'Unlimited revisions',
        'Unlimited team members',
        'Dedicated development team',
        '24/7 priority support',
        'Custom contract terms',
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="py-20 px-4" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container-custom">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-6"
          style={{ color: '#1A1A17' }}
        >
          Simple, Transparent Pricing
        </h2>

        <p
          className="text-xl text-center mb-16 max-w-3xl mx-auto"
          style={{ color: '#5F5F5F' }}
        >
          Choose the plan that fits your needs. No hidden fees, no surprises.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
                plan.highlighted ? 'shadow-button' : 'shadow-card'
              }`}
              style={{
                backgroundColor: plan.highlighted ? '#FF6311' : '#F9F7F3',
                color: plan.highlighted ? '#FFFFFF' : '#1A1A17',
              }}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span
                  className="text-lg ml-2"
                  style={{
                    color: plan.highlighted ? '#FFFFFF' : '#5F5F5F',
                    opacity: 0.8,
                  }}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <span className="mr-3">✓</span>
                    <span
                      style={{
                        color: plan.highlighted ? '#FFFFFF' : '#1A1A17',
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-4 rounded-full font-semibold transition-all duration-300"
                style={{
                  backgroundColor: plan.highlighted ? '#FFFFFF' : '#FF6311',
                  color: plan.highlighted ? '#FF6311' : '#FFFFFF',
                }}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
