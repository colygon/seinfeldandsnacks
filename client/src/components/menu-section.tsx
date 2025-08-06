import { Cookie, Croissant, Sprout, Cake as CakeIcon, Coffee } from "lucide-react";

const snacks = [
  {
    icon: <Cookie size={24} />,
    name: "Black & White Cookies",
    color: "bg-seinfeld-yellow/20 text-seinfeld-blue"
  },
  {
    icon: <Croissant size={24} />,
    name: "Babka (Chocolate + Cinnamon)",
    color: "bg-seinfeld-red/20 text-seinfeld-red"
  },
  {
    icon: <Sprout size={24} />,
    name: "Popcorn, Pretzels, Tiny Snickers",
    color: "bg-psychedelic-orange/20 text-psychedelic-orange"
  },
  {
    icon: <CakeIcon size={24} />,
    name: "Strawberry Shortcake + Chocolate Truffle Cake",
    color: "bg-retro-pink/20 text-retro-pink"
  }
];

const drinks = [
  {
    name: "Eva's Electric Mezcalita",
    color: "bg-seinfeld-yellow/20",
    textColor: "text-seinfeld-blue"
  },
  {
    name: "Colin's Kickback",
    description: "Tequila Spritz – drink when someone has a startup idea",
    color: "bg-seinfeld-blue/20",
    textColor: "text-seinfeld-blue"
  },
  {
    name: "Purple Paws",
    description: "Zero-proof berry lime fizz",
    color: "bg-psychedelic-purple/20",
    textColor: "text-psychedelic-purple"
  }
];

const characterDrinks = [
  "Kramer's Chaos",
  "Elaine's Elixir", 
  "George's Ginger Fizz",
  "Jerry's Stand-Up Sipper"
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 px-4" data-testid="menu-section">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-fredoka text-4xl text-center text-white mb-12" data-testid="menu-title">
          🍴 Snacks & Drinks Menu
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Snacks */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl" data-testid="snacks-section">
            <h3 className="font-fredoka text-2xl text-seinfeld-blue mb-6 flex items-center">
              <Cookie className="mr-3" size={28} />
              Snacks Provided
            </h3>
            <div className="space-y-4">
              {snacks.map((snack, index) => (
                <div 
                  key={index}
                  className={`flex items-center p-3 rounded-lg ${snack.color}`}
                  data-testid={`snack-item-${index}`}
                >
                  <div className="mr-3">
                    {snack.icon}
                  </div>
                  <span className="font-semibold">{snack.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Drinks */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl" data-testid="drinks-section">
            <h3 className="font-fredoka text-2xl text-psychedelic-purple mb-6 flex items-center">
              <Coffee className="mr-3" size={28} />
              Drinks for Purchase
            </h3>
            <div className="space-y-3">
              {drinks.map((drink, index) => (
                <div 
                  key={index}
                  className={`p-3 rounded-lg ${drink.color}`}
                  data-testid={`drink-item-${index}`}
                >
                  <span className={`font-bold ${drink.textColor}`}>{drink.name}</span>
                  {drink.description && (
                    <p className="text-sm text-gray-600 mt-1">{drink.description}</p>
                  )}
                </div>
              ))}
              
              <div className="p-3 bg-retro-green/20 rounded-lg" data-testid="character-drinks">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {characterDrinks.map((drink, index) => (
                    <span key={index} className="font-semibold text-retro-green" data-testid={`character-drink-${index}`}>
                      {drink}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
