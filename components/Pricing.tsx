import React from 'react';
import { Check, X } from 'lucide-react';
import Button from './Button';
import { PricingPlan } from '../types';

const plans: PricingPlan[] = [
  {
    id: 1,
    name: 'Pacote 1',
    price: '900,00',
    discount: '30%',
    whatsappLink: 'https://wa.me/5524998497866?text=Ol%C3%A1!%20Quero%20agendar%20uma%20reuni%C3%A3o%20para%20fechar%20pacote%201',
    features: [
      { text: 'Padronização de Perfil', included: true },
      { text: 'Identidade Visual', included: true },
      { text: 'Adaptação de Biografia', included: true },
      { text: 'Reuniões Quinzenais', included: true },
      { text: '2 Posts Semanais', included: true, highlight: true },
      { text: '4 Vídeos (Filmagens e Edições)', included: true, highlight: true },
      { text: 'Material Visual Extra', included: true },
      { text: '4 Anúncios de Tráfego Pago', included: true },
      { text: 'Storys Diário', included: true },
      { text: 'Iniciação de Projetos', included: false },
      { text: 'Desenvolvimento de Marca', included: false },
    ]
  },
  {
    id: 2,
    name: 'Pacote 2',
    price: '1.400,00',
    recommended: true,
    discount: '35%',
    whatsappLink: 'https://wa.me/5524998497866?text=Ol%C3%A1!%20Quero%20agendar%20uma%20reuni%C3%A3o%20para%20fechar%20pacote%202',
    features: [
      { text: 'Padronização de Perfil', included: true },
      { text: 'Identidade Visual Completa', included: true },
      { text: 'Adaptação de Biografia', included: true },
      { text: 'Reuniões Quinzenais', included: true },
      { text: '3 Posts Semanais', included: true, highlight: true },
      { text: '6 Vídeos (Filmagens e Edições)', included: true, highlight: true },
      { text: 'Material Visual Extra', included: true },
      { text: '6 Anúncios de Tráfego Pago', included: true },
      { text: 'Storys Diário + Interativo', included: true },
      { text: 'Iniciação de Projetos', included: true },
      { text: 'Desenvolvimento de Marca', included: false },
    ]
  },
  {
    id: 3,
    name: 'Pacote 3',
    price: '1.900,00',
    discount: '40%',
    whatsappLink: 'https://wa.me/5524998497866?text=Ol%C3%A1!%20Quero%20agendar%20uma%20reuni%C3%A3o%20para%20fechar%20pacote%203',
    features: [
      { text: 'Padronização de Perfil', included: true },
      { text: 'Identidade Visual Premium', included: true },
      { text: 'Adaptação de Biografia', included: true },
      { text: 'Reuniões Semanais', included: true },
      { text: '5 Posts Semanais (Seg-Sex)', included: true, highlight: true },
      { text: '8 Vídeos (Filmagens e Edições)', included: true, highlight: true },
      { text: 'Material Visual Extra', included: true },
      { text: 'Gestão Completa Tráfego Pago', included: true },
      { text: 'Storys Diário Estratégico', included: true },
      { text: 'Iniciação de Projetos', included: true },
      { text: 'Desenvolvimento de Marca', included: true },
    ]
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 px-6 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-damasko-light/30 -skew-y-3 transform origin-top-left -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-damasko-dark mb-4">Escolha o plano ideal</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Soluções completas para escalar sua marca, do iniciante ao avançado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`
                relative bg-damasko-light rounded-3xl p-8 transition-transform duration-300 hover:scale-105 flex flex-col
                ${plan.recommended ? 'border-4 border-damasko-orange shadow-2xl scale-105 z-10' : 'border border-transparent hover:shadow-xl'}
              `}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-damasko-orange text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                  Mais Popular
                </div>
              )}

              {plan.discount && (
                <div className="absolute top-6 right-6 bg-damasko-red text-white text-xs font-bold px-2 py-1 rounded">
                  -{plan.discount} 1º Mês
                </div>
              )}

              <h3 className="text-2xl font-bold text-damasko-red mb-2">{plan.name}</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-sm text-gray-500 font-medium">R$</span>
                <span className="text-4xl font-extrabold text-damasko-dark">{plan.price}</span>
                <span className="text-gray-500 ml-1">/mês</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-damasko-orange shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${feature.highlight ? 'font-bold text-damasko-dark' : 'text-gray-600'} ${!feature.included && 'text-gray-400 line-through'}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button fullWidth onClick={() => window.open(plan.whatsappLink || 'https://wa.me/5524998497866', '_blank')}>
                Assinar agora
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;