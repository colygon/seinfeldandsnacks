import { Calendar, Clock, MapPin } from "lucide-react";

export default function HeroSection() {
  const scrollToRsvp = () => {
    const element = document.getElementById('rsvp');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4" data-testid="hero-section">
      {/* Retro living room background */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Retro living room with vintage furniture and TV" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="tv-frame p-8 bg-white/95 backdrop-blur-sm">
          <h1 className="font-fredoka text-4xl md:text-7xl text-seinfeld-blue mb-4 animate-bounce-slow" data-testid="hero-title">
            🎉 Eva's SeinfeldFest<br/>Birthday Bash
          </h1>
          <p className="font-fredoka text-xl md:text-2xl text-psychedelic-purple mb-6" data-testid="hero-tagline">
            A Psychedelic Sitcom Birthday Experience
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8 text-gray-700">
            <div className="flex items-center justify-center" data-testid="event-date">
              <Calendar className="text-seinfeld-red mr-2" size={20} />
              <span className="font-semibold">Saturday, August 10th</span>
            </div>
            <div className="flex items-center justify-center" data-testid="event-time">
              <Clock className="text-seinfeld-blue mr-2" size={20} />
              <span className="font-semibold">8 PM – Midnight</span>
            </div>
            <div className="flex items-center justify-center" data-testid="event-location">
              <MapPin className="text-retro-green mr-2" size={20} />
              <span className="font-semibold">Apartment 5A (SF)</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-6" data-testid="event-details">
            Doors at 7:30 PM • Bring a Plus One • 2 Drink Minimum
          </p>
          
          <button 
            onClick={scrollToRsvp}
            className="retro-button px-12 py-4 rounded-full text-white text-xl font-bold shadow-2xl animate-pulse"
            data-testid="button-reserve-seat"
          >
            🛋️ Reserve Your Seat
          </button>
        </div>
      </div>
    </section>
  );
}
