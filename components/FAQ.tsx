'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How does the subscription work?',
      answer: 'You subscribe to a plan and can add unlimited design and development requests to your queue. We work on them one at a time and deliver in 48 hours or less on average. You can pause or cancel anytime.',
    },
    {
      question: 'What if I\'m not satisfied with the work?',
      answer: 'We offer unlimited revisions on all requests until you\'re 100% satisfied. If you\'re still not happy, you can cancel your subscription at any time with no questions asked.',
    },
    {
      question: 'How fast will I receive my work?',
      answer: 'Most requests are completed in 48 hours or less. More complex requests may take longer, but we\'ll always keep you updated on progress.',
    },
    {
      question: 'Who will be working on my project?',
      answer: 'You\'ll work with a dedicated team of senior designers and developers. For Pro and Enterprise plans, you\'ll also have a dedicated account manager.',
    },
    {
      question: 'Can I pause my subscription?',
      answer: 'Yes! You can pause your subscription at any time and resume when you\'re ready. Unused time rolls over to your next billing cycle.',
    },
    {
      question: 'What types of projects do you work on?',
      answer: 'We work on web apps, mobile apps, websites, UI/UX design, branding, and marketing. If you have a specific request, feel free to reach out and we\'ll let you know if we can help.',
    },
  ];

  return (
    <section className="py-20 px-4" style={{ backgroundColor: '#F9F7F3' }}>
      <div className="container-custom max-w-4xl mx-auto">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-6"
          style={{ color: '#1A1A17' }}
        >
          Frequently Asked Questions
        </h2>

        <p
          className="text-xl text-center mb-16"
          style={{ color: '#5F5F5F' }}
        >
          Everything you need to know about our service
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-card"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-opacity-95 transition-all duration-300"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                style={{ backgroundColor: '#FFFFFF' }}
              >
                <span
                  className="text-lg font-semibold pr-8"
                  style={{ color: '#1A1A17' }}
                >
                  {faq.question}
                </span>
                <span
                  className="text-2xl font-bold transition-transform duration-300"
                  style={{
                    color: '#FF6311',
                    transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0)',
                  }}
                >
                  +
                </span>
              </button>

              {openIndex === index && (
                <div
                  className="px-6 pb-6"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <p style={{ color: '#5F5F5F' }}>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
