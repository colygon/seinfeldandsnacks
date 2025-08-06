import { Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-4 bg-gray-900 text-white" data-testid="footer">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="mb-6">
          {/* Vintage microphone for comedy/entertainment */}
          <img 
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
            alt="Vintage microphone for comedy and entertainment" 
            className="w-16 h-16 mx-auto rounded-full shadow-lg mb-4"
            data-testid="footer-microphone"
          />
        </div>
        
        <p className="font-fredoka text-xl text-seinfeld-yellow mb-6" data-testid="footer-quote">
          "This is not a show about nothing.<br/>It's a party about everything."
        </p>
        
        <div className="flex justify-center space-x-6 mb-8">
          <a 
            href="#" 
            className="text-white hover:text-seinfeld-yellow transition-colors flex items-center"
            data-testid="link-instagram"
          >
            <Instagram size={24} className="mr-2" />
            <span>Photos after the event</span>
          </a>
          <a 
            href="mailto:eva@seinfelfest.party" 
            className="text-white hover:text-seinfeld-yellow transition-colors flex items-center"
            data-testid="link-contact"
          >
            <Mail size={24} className="mr-2" />
            <span>Contact</span>
          </a>
        </div>
        
        <div className="pt-6 border-t border-gray-700 text-gray-400 text-sm" data-testid="footer-copyright">
          <p>© 2024 Eva's SeinfeldFest • Made with ❤️ and yada yada yada</p>
        </div>
      </div>
    </footer>
  );
}
