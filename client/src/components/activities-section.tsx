import { VenetianMask, Brain, Wine, Gamepad2, Music, Cake } from "lucide-react";

const activities = [
  {
    icon: <VenetianMask size={40} />,
    title: "Costume Contest",
    color: "text-seinfeld-blue"
  },
  {
    icon: <Brain size={40} />,
    title: "Seinfeld Trivia",
    color: "text-seinfeld-red"
  },
  {
    icon: <Wine size={40} />,
    title: "Drinking Game",
    description: "With trigger phrases!",
    color: "text-psychedelic-purple"
  },
  {
    icon: <Gamepad2 size={40} />,
    title: "Mini Games",
    description: "Between episodes",
    color: "text-retro-green"
  },
  {
    icon: <Music size={40} />,
    title: "Dance-Off",
    color: "text-psychedelic-orange"
  },
  {
    icon: <Cake size={40} />,
    title: "Cake Celebrations",
    description: "Twice!",
    color: "text-retro-pink"
  }
];

export default function ActivitiesSection() {
  return (
    <section className="py-20 px-4 bg-white/10" data-testid="activities-section">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-fredoka text-4xl text-center text-white mb-12" data-testid="activities-title">
          🎮 Activities & Games
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <div 
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              data-testid={`activity-card-${index}`}
            >
              <div className={`mb-4 flex justify-center ${activity.color}`} data-testid={`activity-icon-${index}`}>
                {activity.icon}
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2" data-testid={`activity-title-${index}`}>
                {activity.title}
              </h3>
              {activity.description && (
                <p className="text-sm text-gray-600" data-testid={`activity-description-${index}`}>
                  {activity.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
