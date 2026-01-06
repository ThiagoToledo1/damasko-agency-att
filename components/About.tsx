import React from 'react';
import { Target, Lightbulb, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-damasko-dark mb-6">Quem é a Damaskô?</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Somos mais que uma agência de design. Somos parceiros estratégicos do seu crescimento. 
            Na Damaskô, unimos <strong>criatividade visual</strong> com <strong>inteligência de dados</strong> para 
            criar marcas que não apenas aparecem, mas que vendem e fidelizam.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Lightbulb,
              title: "Criatividade & Design",
              desc: "Identidades visuais únicas que traduzem a essência do seu negócio."
            },
            {
              icon: Target,
              title: "Estratégia Personalizada",
              desc: "Planejamento focado nos seus objetivos comerciais e público-alvo."
            },
            {
              icon: TrendingUp,
              title: "Performance & Tráfego",
              desc: "Gestão de anúncios para garantir que sua marca chegue a quem precisa."
            }
          ].map((item, index) => (
            <div key={index} className="bg-damasko-light p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300 border-b-4 border-damasko-orange">
              <div className="w-14 h-14 bg-gradient-to-br from-damasko-orange to-damasko-red rounded-xl flex items-center justify-center mb-6 text-white shadow-lg">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-damasko-dark mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;