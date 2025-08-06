import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 shadow-lg" data-testid="navigation">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="font-fredoka text-2xl text-seinfeld-blue" data-testid="logo">
          📺 SeinfeldFest
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          <button 
            onClick={() => scrollToSection('hero')} 
            className="text-gray-700 hover:text-seinfeld-blue transition-colors"
            data-testid="nav-home"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('about')} 
            className="text-gray-700 hover:text-seinfeld-blue transition-colors"
            data-testid="nav-about"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('program')} 
            className="text-gray-700 hover:text-seinfeld-blue transition-colors"
            data-testid="nav-program"
          >
            Program
          </button>
          <button 
            onClick={() => scrollToSection('menu')} 
            className="text-gray-700 hover:text-seinfeld-blue transition-colors"
            data-testid="nav-menu"
          >
            Menu
          </button>
          <button 
            onClick={() => scrollToSection('rsvp')} 
            className="retro-button px-6 py-2 rounded-full text-white font-bold"
            data-testid="nav-rsvp"
          >
            RSVP
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="mobile-menu-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg md:hidden" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4 p-4">
              <button 
                onClick={() => scrollToSection('hero')} 
                className="text-gray-700 hover:text-seinfeld-blue transition-colors text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-gray-700 hover:text-seinfeld-blue transition-colors text-left"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('program')} 
                className="text-gray-700 hover:text-seinfeld-blue transition-colors text-left"
                data-testid="mobile-nav-program"
              >
                Program
              </button>
              <button 
                onClick={() => scrollToSection('menu')} 
                className="text-gray-700 hover:text-seinfeld-blue transition-colors text-left"
                data-testid="mobile-nav-menu"
              >
                Menu
              </button>
              <button 
                onClick={() => scrollToSection('rsvp')} 
                className="retro-button px-6 py-2 rounded-full text-white font-bold text-center"
                data-testid="mobile-nav-rsvp"
              >
                RSVP
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
