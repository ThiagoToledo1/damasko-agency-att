import React from 'react';
import { MessageCircle } from 'lucide-react';
import Button from './Button';

const CTA: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-r from-damasko-orange via-damasko-red to-damasko-dark text-white text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Pronto para dar o próximo passo?</h2>
        <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">
          Não deixe sua marca ser apenas mais uma. Vamos construir sua autoridade hoje.
        </p>
        <div className="flex justify-center">
          <Button variant="white" className="text-lg px-10 py-4" onClick={() => window.open('https://wa.me/5524998497866', '_blank')}>
            <MessageCircle className="w-6 h-6" />
            Falar com a Damaskô agora
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;