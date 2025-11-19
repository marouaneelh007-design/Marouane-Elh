import React, { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 border-b ${
      scrolled 
        ? 'bg-smoke-950/90 backdrop-blur-md border-amber-900/30 py-4' 
        : 'bg-transparent border-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-amber-600 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <Flame className="w-8 h-8 text-amber-500 relative z-10 group-hover:text-amber-400 transition-colors" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl tracking-widest text-ember-100 font-bold leading-none">AGADIR</span>
            <span className="font-serif text-xs tracking-[0.3em] text-amber-700 uppercase">Smoke & Ember</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-12">
          {['Menu', 'Experience', 'Private Dining', 'Reserve'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="font-sans text-sm uppercase tracking-widest text-neutral-400 hover:text-amber-500 transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-amber-500 group-hover:w-full transition-all duration-300 -translate-x-1/2"></span>
            </a>
          ))}
        </div>

        <button className="md:hidden text-amber-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;