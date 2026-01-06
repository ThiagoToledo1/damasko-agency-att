import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ana Souza",
    role: "Diretora da Mode Store",
    content: "A Damaskô transformou completamente nossa identidade. Nossas vendas dobraram após o rebranding!"
  },
  {
    id: 2,
    name: "Carlos Mendes",
    role: "CEO Tech Solutions",
    content: "A gestão de tráfego e conteúdo é impecável. Profissionalismo que se paga no primeiro mês."
  },
  {
    id: 3,
    name: "Juliana Paiva",
    role: "Clínica Bem Estar",
    content: "O atendimento e a criatividade da equipe são diferenciados. Recomendo para todos que querem crescer."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-bold text-damasko-dark mb-16">O que dizem nossos clientes</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-damasko-light p-8 rounded-3xl relative">
              <Quote className="absolute top-6 left-6 w-8 h-8 text-damasko-orange/20 rotate-180" />
              <p className="text-gray-700 italic mb-6 relative z-10 pt-6">"{t.content}"</p>
              <div className="border-t border-damasko-orange/20 pt-4">
                <p className="font-bold text-damasko-red">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;