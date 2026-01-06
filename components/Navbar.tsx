import React, { useState, useEffect } from 'react';
import Button from './Button';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{ 
              filter: scrolled 
                ? 'brightness(0) saturate(100%) invert(13%) sepia(76%) saturate(5412%) hue-rotate(340deg) brightness(88%) contrast(105%)' 
                : 'none' 
            }}>
             <Logo variant="white" />
          </div>
        </div>
        
        <div className="hidden md:flex gap-8 items-center">
            {['Sobre', 'Planos'].map((item) => (
               <button 
                key={item}
                onClick={() => {
                  const sectionId = item === 'Planos' ? 'pricing' : item === 'Sobre' ? 'about' : 'pricing';
                  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-sm font-medium hover:opacity-75 transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}
               >
                 {item}
               </button>
            ))}
            <div className="flex items-center gap-4">
              <Button 
                variant={scrolled ? 'primary' : 'white'} 
                className="px-6 py-2 text-sm"
                onClick={() => window.open('https://wa.me/5524998497866', '_blank')}
              >
                Falar com Consultor
              </Button>
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;