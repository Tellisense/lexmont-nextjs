export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4" style={{ backgroundColor: '#F9F7F3' }}>
      <div className="container-custom text-center">
        <h1
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          style={{ color: '#1A1A17' }}
        >
          Your Dream Product,
          <br />
          Built in Record Time
        </h1>

        <p
          className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto"
          style={{ color: '#5F5F5F' }}
        >
          Get a dedicated team of expert designers and developers
          <br />
          for one flat monthly fee. Cancel anytime.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 shadow-button hover:shadow-button-hover"
            style={{
              backgroundColor: '#FF6311',
              color: '#FFFFFF',
            }}
          >
            See Plans
          </button>

          <button
            className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#1A1A17',
              border: '2px solid #1A1A17',
            }}
          >
            Book a Call
          </button>
        </div>
      </div>
    </section>
  );
}
