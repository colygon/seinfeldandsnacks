export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4" data-testid="about-section">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
          <h2 className="font-fredoka text-4xl text-seinfeld-blue mb-6" data-testid="about-title">
            🎂 About the Party
          </h2>
          <div className="text-lg text-gray-700 leading-relaxed" data-testid="about-description">
            <p className="mb-4">
              Join us to celebrate Eva's birthday… Seinfeld style.
            </p>
            <p>
              We're transforming our townhouse into <strong>Apartment 5A</strong>, a psychedelic sitcom wonderland 
              with snacks, games, and screenings of the funniest, weirdest, and most iconic episodes of Seinfeld.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
