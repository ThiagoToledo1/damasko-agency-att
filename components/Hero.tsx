import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <header className="relative bg-gradient-to-br from-damasko-orange to-damasko-red text-white pt-32 pb-24 px-6 md:px-12 overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white blur-3xl"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-damasko-dark blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
            <Star className="w-4 h-4 fill-current" />
            <span>Agência de Design & Marketing</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
            Eleve a presença digital da sua marca com a <span className="text-damasko-dark">Damaskô</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto md:mx-0 font-light">
            Design estratégico, conteúdo profissional e gestão completa para empresas que querem se destacar.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="white" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
              Quero transformar minha marca
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Visual Element / Rocket Emoji */}
        <div className="relative hidden md:flex justify-center items-center">
           <div className="relative z-10 flex justify-center items-center transform hover:scale-110 transition-transform duration-500 cursor-default">
              <span className="text-[12rem] md:text-[18rem] drop-shadow-[0_30px_30px_rgba(0,0,0,0.4)] filter">
                🚀
              </span>
           </div>
           
           <div className="absolute bottom-10 -left-6 w-28 h-28 bg-white text-damasko-red rounded-full flex items-center justify-center shadow-xl animate-bounce border-4 border-damasko-orange/20 z-20">
              <span className="font-bold text-center text-sm leading-tight">30% OFF<br/>1º Mês</span>
           </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;