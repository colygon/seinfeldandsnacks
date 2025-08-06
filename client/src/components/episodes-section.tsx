import { Video, Users, Shirt, Trophy, RotateCcw, HelpCircle } from "lucide-react";
import { useState } from "react";

const episodes = [
  {
    icon: <Video size={32} />,
    title: "The Clip Show (Chronicle)",
    color: "bg-seinfeld-yellow",
    textColor: "text-gray-800"
  },
  {
    icon: <Users size={32} />,
    title: "The Little Kicks",
    color: "bg-seinfeld-blue",
    textColor: "text-white"
  },
  {
    icon: <Shirt size={32} />,
    title: "The Puffy Shirt",
    color: "bg-seinfeld-red",
    textColor: "text-white",
    quote: "But I don't wanna be a pirate!"
  },
  {
    icon: <Trophy size={32} />,
    title: "The Contest",
    color: "bg-psychedelic-purple",
    textColor: "text-white"
  },
  {
    icon: <RotateCcw size={32} />,
    title: "The Betrayal",
    color: "bg-psychedelic-orange",
    textColor: "text-white"
  },
  {
    icon: <HelpCircle size={32} />,
    title: "Secret Final Episode",
    color: "bg-retro-green",
    textColor: "text-white"
  }
];

const seinfeldQuotes = [
  "Not that there's anything wrong with that!",
  "These pretzels are making me thirsty!",
  "Yada, yada, yada...",
  "No soup for you!",
  "Serenity now!",
  "It's gold, Jerry! Gold!",
  "I don't want to be a pirate!",
  "Summer of George!"
];

export default function EpisodesSection() {
  const [showQuote, setShowQuote] = useState<number | null>(null);
  const [currentQuote, setCurrentQuote] = useState("");

  const handleEpisodeClick = (index: number, episodeQuote?: string) => {
    if (episodeQuote) {
      setCurrentQuote(episodeQuote);
    } else {
      const randomQuote = seinfeldQuotes[Math.floor(Math.random() * seinfeldQuotes.length)];
      setCurrentQuote(randomQuote);
    }
    setShowQuote(index);
    
    setTimeout(() => {
      setShowQuote(null);
    }, 3000);
  };

  return (
    <section className="py-20 px-4" data-testid="episodes-section">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-fredoka text-4xl text-center text-white mb-12" data-testid="episodes-title">
          🎬 Featured Episodes
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {episodes.map((episode, index) => (
            <div 
              key={index}
              className={`episode-card ${episode.color} rounded-xl p-6 shadow-lg transition-all duration-300 cursor-pointer relative ${episode.textColor}`}
              onClick={() => handleEpisodeClick(index, episode.quote)}
              data-testid={`episode-card-${index}`}
            >
              <div className="mb-4" data-testid={`episode-icon-${index}`}>
                {episode.icon}
              </div>
              <h3 className="font-bold text-lg" data-testid={`episode-title-${index}`}>
                {episode.title}
              </h3>
              
              {/* Quote overlay */}
              {showQuote === index && (
                <div 
                  className="absolute inset-0 bg-gray-900/90 backdrop-blur-sm rounded-xl flex items-center justify-center p-4 z-10"
                  data-testid={`episode-quote-${index}`}
                >
                  <p className="text-white text-center font-bold animate-bounce">
                    "{currentQuote}"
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
