import React from 'react';
import { Instagram } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-damasko-dark text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        <div className="text-center md:text-left">
          <div className="mb-4 flex justify-center md:justify-start">
             <Logo variant="white" />
          </div>
          <p className="text-white/60 text-sm">Design e Marketing com Propósito.</p>
        </div>

        <div className="flex gap-6">
          <a href="https://www.instagram.com/damasko.agency/" target="_blank" rel="noopener noreferrer" className="hover:text-damasko-orange transition-colors"><Instagram className="w-6 h-6" /></a>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 text-center text-sm text-white/40">
        <p>&copy; {new Date().getFullYear()} Agência Damaskô. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;