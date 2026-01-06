import React from 'react';
import { Palette, Share2, PenTool, Video, BarChart2, Layers } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  { id: 1, title: 'Identidade Visual', icon: Palette, description: 'Criação de logotipos e manuais de marca completos.' },
  { id: 2, title: 'Social Media', icon: Share2, description: 'Gestão estratégica de Instagram, Facebook e LinkedIn.' },
  { id: 3, title: 'Criação de Conteúdo', icon: PenTool, description: 'Copywriting e roteiros que conectam e convertem.' },
  { id: 4, title: 'Vídeos e Edições', icon: Video, description: 'Produção audiovisual dinâmica para Reels e TikTok.' },
  { id: 5, title: 'Tráfego Pago', icon: BarChart2, description: 'Campanhas de anúncios no Meta Ads e Google Ads.' },
  { id: 6, title: 'Desenvolvimento de Marca', icon: Layers, description: 'Branding e posicionamento de mercado.' },
];

const Services: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-damasko-light/50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-damasko-orange font-bold uppercase tracking-wider text-sm">Nossos Pilares</span>
          <h2 className="text-3xl md:text-5xl font-bold text-damasko-dark mt-2">O que fazemos</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-damasko-light rounded-lg text-damasko-red group-hover:bg-damasko-red group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
              </div>
              <p className="text-gray-500 pl-14 md:pl-0">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;