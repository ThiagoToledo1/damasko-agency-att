import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    "Design original e autêntico",
    "Estratégia personalizada para seu nicho",
    "Conteúdo de alto desempenho",
    "Gestão completa das redes sociais",
    "Entrega profissional e pontual",
    "Suporte próximo e humanizado"
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-damasko-light/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-damasko-dark mb-12">Por que a Damaskô?</h2>
        
        <div className="grid sm:grid-cols-2 gap-6 text-left">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <CheckCircle2 className="w-6 h-6 text-damasko-orange flex-shrink-0" />
              <span className="text-lg text-gray-700 font-medium">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;