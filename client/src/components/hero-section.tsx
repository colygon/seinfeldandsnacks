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
        <div className="tv-frame p-8 bg-white/98 backdrop-blur-sm shadow-2xl">
          <h1 className="font-fredoka text-4xl md:text-7xl text-gray-900 mb-4 animate-bounce-slow drop-shadow-lg" data-testid="hero-title" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>
            🎉 Eva's SeinfeldFest<br/>Birthday Bash
          </h1>
          <p className="font-fredoka text-xl md:text-2xl text-purple-700 mb-6 font-bold drop-shadow-md" data-testid="hero-tagline">
            A Psychedelic Sitcom Birthday Experience
          </p>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8 text-gray-800">
            <div className="flex items-center justify-center bg-yellow-50 p-3 rounded-lg border-2 border-yellow-200" data-testid="event-date">
              <Calendar className="text-red-600 mr-2" size={20} />
              <span className="font-bold text-gray-900">Saturday, August 10th</span>
            </div>
            <div className="flex items-center justify-center bg-blue-50 p-3 rounded-lg border-2 border-blue-200" data-testid="event-time">
              <Clock className="text-blue-700 mr-2" size={20} />
              <span className="font-bold text-gray-900">8 PM – Midnight</span>
            </div>
            <div className="flex items-center justify-center bg-green-50 p-3 rounded-lg border-2 border-green-200" data-testid="event-location">
              <MapPin className="text-green-700 mr-2" size={20} />
              <span className="font-bold text-gray-900">Apartment 5A (SF)</span>
            </div>
          </div>
          
          <p className="text-base text-gray-700 mb-6 font-semibold bg-gray-100 p-3 rounded-lg" data-testid="event-details">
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
