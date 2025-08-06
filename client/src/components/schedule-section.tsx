import { Tv, Cake, Music, Brain } from "lucide-react";

const scheduleItems = [
  {
    icon: <Tv className="text-3xl" />,
    title: "Clip Show & Quote-a-thon",
    time: "8:00 PM",
    color: "border-l-seinfeld-yellow"
  },
  {
    icon: <Cake className="text-3xl" />,
    title: "Cake Break #1",
    time: "8:45 PM",
    color: "border-l-seinfeld-red"
  },
  {
    icon: <Music className="text-3xl" />,
    title: "Dance-Off after The Little Kicks",
    time: "9:45 PM",
    color: "border-l-seinfeld-blue"
  },
  {
    icon: <Cake className="text-3xl" />,
    title: "Cake Break #2",
    time: "10:45 PM",
    color: "border-l-psychedelic-orange"
  },
  {
    icon: <Brain className="text-3xl" />,
    title: "Trivia, Shrinkage, Limericks, Soup",
    time: "Ongoing",
    color: "border-l-retro-green"
  }
];

export default function ScheduleSection() {
  return (
    <section id="program" className="py-20 px-4 bg-white/10" data-testid="schedule-section">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-fredoka text-4xl text-center text-white mb-12" data-testid="schedule-title">
          📺 What's Happening
        </h2>
        
        <div className="space-y-6">
          {scheduleItems.map((item, index) => (
            <div 
              key={index}
              className={`bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-6 ${item.color}`}
              data-testid={`schedule-item-${index}`}
            >
              <div className="flex items-center space-x-4">
                <div className="text-seinfeld-blue" data-testid={`schedule-icon-${index}`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-gray-800" data-testid={`schedule-title-${index}`}>
                    {item.title}
                  </h3>
                  <p className="text-seinfeld-red font-semibold" data-testid={`schedule-time-${index}`}>
                    {item.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
