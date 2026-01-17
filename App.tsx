import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Hero } from './components/Hero';
import { Objective } from './components/Objective';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { WA_LINK } from './constants';

const App: React.FC = () => {
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-brand-dark antialiased bg-white overflow-x-hidden">
      <Hero />
      <Objective />
      <Features />
      <Pricing />
      <FAQ />
      <Footer />

      {/* Floating Action Button for Mobile/Desktop */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-full shadow-2xl hover:bg-green-700 transition-all duration-300 transform ${
          showSticky 
            ? 'translate-y-0 opacity-100 animate-bounce-gentle' 
            : 'translate-y-20 opacity-0'
        }`}
      >
        <MessageCircle size={24} />
        <span className="font-semibold hidden md:inline">Chat WhatsApp</span>
        <span className="font-semibold md:hidden">Book Now</span>
      </a>
    </div>
  );
};

export default App;