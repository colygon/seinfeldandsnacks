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
        <div className="tv-frame p-8 bg-gray-900/95 backdrop-blur-sm shadow-2xl border-4 border-yellow-400">
          <h1 className="font-fredoka text-4xl md:text-7xl text-white mb-4 animate-bounce-slow font-black" data-testid="hero-title" style={{textShadow: '3px 3px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000, 0px 0px 8px rgba(255,215,0,0.8)'}}>
            🎉 Eva's SeinfeldFest<br/>Birthday Bash
          </h1>
          <p className="font-fredoka text-xl md:text-2xl text-yellow-300 mb-6 font-bold" data-testid="hero-tagline" style={{textShadow: '2px 2px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000'}}>
            A Psychedelic Sitcom Birthday Experience
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center justify-center bg-yellow-400 p-3 rounded-lg border-2 border-yellow-300" data-testid="event-date">
              <Calendar className="text-gray-900 mr-2" size={20} />
              <span className="font-bold text-gray-900">Saturday, August 10th</span>
            </div>
            <div className="flex items-center justify-center bg-blue-400 p-3 rounded-lg border-2 border-blue-300" data-testid="event-time">
              <Clock className="text-white mr-2" size={20} />
              <span className="font-bold text-white">8 PM – Midnight</span>
            </div>
            <div className="flex items-center justify-center bg-green-400 p-3 rounded-lg border-2 border-green-300" data-testid="event-location">
              <MapPin className="text-gray-900 mr-2" size={20} />
              <span className="font-bold text-gray-900">Apartment 5A (SF)</span>
            </div>
          </div>
          
          <p className="text-base text-white mb-6 font-semibold bg-red-600 p-3 rounded-lg border-2 border-red-400" data-testid="event-details">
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
