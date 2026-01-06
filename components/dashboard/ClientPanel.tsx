import React, { useState } from 'react';
import { 
  LayoutDashboard, FolderOpen, Calendar, PenTool, CreditCard, 
  LifeBuoy, User, Clock, CheckCircle2, AlertCircle, FileText, 
  Download, Upload, PlayCircle, Image as ImageIcon
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import Button from '../Button';
import { ClientTab } from '../../types';

interface ClientPanelProps {
  onLogout: () => void;
}

const ClientPanel: React.FC<ClientPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<ClientTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'library', label: 'Meus Arquivos', icon: FolderOpen },
    { id: 'calendar', label: 'Calendário', icon: Calendar },
    { id: 'requests', label: 'Solicitações', icon: PenTool },
    { id: 'finance', label: 'Financeiro', icon: CreditCard },
    { id: 'support', label: 'Suporte', icon: LifeBuoy },
    { id: 'profile', label: 'Dados da Empresa', icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h1 className="text-3xl font-bold text-damasko-dark">Olá, Ana Souza 👋</h1>
                <p className="text-gray-500 mt-1">Bem-vinda à sua área exclusiva Damaskô.</p>
              </div>
              <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-gray-600">Status do contrato: Ativo</span>
              </div>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-500 font-medium">Entregues este mês</h3>
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-4xl font-bold text-damasko-dark">12</p>
                <p className="text-xs text-gray-400 mt-2">Posts e vídeos finalizados</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-500 font-medium">Em produção</h3>
                  <div className="p-2 bg-orange-100 text-damasko-orange rounded-lg">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-4xl font-bold text-damasko-dark">4</p>
                <p className="text-xs text-gray-400 mt-2">Aguardando aprovação ou edição</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-500 font-medium">Próxima Fatura</h3>
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <CreditCard className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-4xl font-bold text-damasko-dark">15/Out</p>
                <p className="text-xs text-gray-400 mt-2">Valor: R$ 1.400,00</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-damasko-dark mb-6">Linha do Tempo (Outubro)</h3>
              <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:h-full before:w-0.5 before:bg-gray-100">
                {[
                  { title: 'Entrega de Posts (Semana 2)', date: 'Hoje, 14:00', status: 'pending', desc: 'Pack com 3 artes para aprovação.' },
                  { title: 'Vídeo Reels Aprovado', date: 'Ontem, 16:30', status: 'done', desc: 'Enviado para agendamento.' },
                  { title: 'Reunião de Alinhamento', date: '05/10, 10:00', status: 'done', desc: 'Definição de pautas do mês.' },
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-12">
                    <div className={`absolute left-2 top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm ${item.status === 'done' ? 'bg-green-500' : 'bg-damasko-orange'}`}></div>
                    <div>
                      <h4 className="font-bold text-gray-800">{item.title}</h4>
                      <span className="text-xs text-gray-400">{item.date}</span>
                      <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'library':
        return (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-2xl font-bold text-damasko-dark">Biblioteca de Arquivos</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Outubro 2023', 'Setembro 2023', 'Agosto 2023', 'Identidade Visual'].map((folder) => (
                <div key={folder} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group text-center">
                  <FolderOpen className="w-16 h-16 mx-auto text-damasko-orange/50 group-hover:text-damasko-orange transition-colors mb-4" />
                  <p className="font-bold text-gray-700">{folder}</p>
                  <p className="text-xs text-gray-400">12 arquivos</p>
                </div>
              ))}
            </div>

            <h3 className="text-lg font-bold text-damasko-dark mt-8">Arquivos Recentes</h3>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {[
                { name: 'Post_Carrossel_Dicas.png', type: 'Imagem', date: '10/10/2023', icon: ImageIcon },
                { name: 'Reels_Promocao.mp4', type: 'Vídeo', date: '09/10/2023', icon: PlayCircle },
                { name: 'Stories_Q&A.png', type: 'Imagem', date: '08/10/2023', icon: ImageIcon },
              ].map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-damasko-light rounded-lg text-damasko-red">
                      <file.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{file.name}</p>
                      <p className="text-xs text-gray-500">{file.type} • {file.date}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-damasko-orange">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'calendar':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-damasko-dark">Calendário de Conteúdo</h2>
              <div className="flex gap-2 text-sm">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span> Aprovado</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-400"></span> Em Produção</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-gray-300"></span> Agendado</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              {/* Mock Calendar Grid */}
              <div className="grid grid-cols-7 gap-4 mb-4 text-center text-gray-400 font-medium text-sm">
                <div>DOM</div><div>SEG</div><div>TER</div><div>QUA</div><div>QUI</div><div>SEX</div><div>SAB</div>
              </div>
              <div className="grid grid-cols-7 gap-2 md:gap-4">
                 {Array.from({ length: 31 }).map((_, i) => {
                   const day = i + 1;
                   const status = day % 2 === 0 ? 'production' : day % 3 === 0 ? 'approved' : 'none';
                   return (
                     <div key={i} className={`min-h-[80px] md:min-h-[100px] border rounded-xl p-2 md:p-3 relative ${status === 'none' ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200'}`}>
                       <span className="text-sm font-bold text-gray-700">{day}</span>
                       {status === 'approved' && (
                         <div className="mt-2 text-[10px] md:text-xs bg-green-100 text-green-700 p-1 rounded font-medium truncate">
                           Post Feed
                         </div>
                       )}
                       {status === 'production' && (
                         <div className="mt-2 text-[10px] md:text-xs bg-orange-50 text-orange-600 p-1 rounded font-medium truncate">
                           Reels Edição
                         </div>
                       )}
                     </div>
                   )
                 })}
              </div>
            </div>
          </div>
        );

      case 'requests':
        return (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-2xl font-bold text-damasko-dark">Nova Solicitação</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {[
                  { title: 'Novo Post', desc: 'Solicitar criação de arte ou carrossel' },
                  { title: 'Ajuste de Arte', desc: 'Pedir alteração em material enviado' },
                  { title: 'Edição de Vídeo', desc: 'Enviar brutos para edição' },
                  { title: 'Tráfego Pago', desc: 'Solicitar nova campanha ou ajuste' },
                ].map((item) => (
                  <button key={item.title} className="w-full text-left bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-damasko-orange hover:shadow-md transition-all group">
                    <h3 className="font-bold text-gray-800 group-hover:text-damasko-orange">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </button>
                ))}
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg">
                <h3 className="text-lg font-bold text-damasko-dark mb-4">Preencha os detalhes</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Título da Solicitação</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-damasko-orange focus:ring-1 focus:ring-damasko-orange" placeholder="Ex: Post dia das mães" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Descrição / Briefing</label>
                    <textarea className="w-full p-3 rounded-lg border border-gray-200 h-32 focus:outline-none focus:border-damasko-orange focus:ring-1 focus:ring-damasko-orange" placeholder="Descreva o que você precisa..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Anexos (Opcional)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 hover:bg-gray-50 cursor-pointer">
                      <Upload className="w-6 h-6 mx-auto mb-2" />
                      <span className="text-sm">Clique para enviar arquivos</span>
                    </div>
                  </div>
                  <Button fullWidth>Enviar Solicitação</Button>
                </form>
              </div>
            </div>
          </div>
        );

        case 'finance':
          return (
            <div className="space-y-6 animate-fadeIn">
               <h2 className="text-2xl font-bold text-damasko-dark">Financeiro</h2>
               <div className="bg-gradient-to-r from-damasko-dark to-damasko-red rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-center shadow-lg">
                 <div>
                   <p className="opacity-80 mb-1">Fatura Atual (Outubro)</p>
                   <h3 className="text-4xl font-bold">R$ 1.400,00</h3>
                   <span className="inline-block mt-2 bg-white/20 px-3 py-1 rounded-full text-sm">Vencimento: 15/10</span>
                 </div>
                 <div className="mt-6 md:mt-0">
                   <Button variant="white">Baixar Boleto</Button>
                 </div>
               </div>

               <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mt-8">
                 <div className="p-4 border-b border-gray-100 font-bold text-gray-700">Histórico de Pagamentos</div>
                 {[
                   { month: 'Setembro 2023', val: 'R$ 1.400,00', status: 'Pago', date: '14/09' },
                   { month: 'Agosto 2023', val: 'R$ 1.400,00', status: 'Pago', date: '15/08' },
                   { month: 'Julho 2023', val: 'R$ 900,00', status: 'Pago', date: '15/07' },
                 ].map((item, idx) => (
                   <div key={idx} className="flex justify-between items-center p-4 border-b border-gray-50 last:border-0">
                     <div>
                       <p className="font-bold text-gray-800">{item.month}</p>
                       <p className="text-xs text-gray-500">Pago em {item.date}</p>
                     </div>
                     <div className="text-right">
                       <p className="font-medium text-gray-800">{item.val}</p>
                       <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded">{item.status}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <AlertCircle className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-600">Em desenvolvimento</h3>
            <p className="text-gray-400">Esta seção estará disponível em breve.</p>
          </div>
        );
    }
  };

  return (
    <DashboardLayout
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      menuItems={menuItems}
      onLogout={onLogout}
      userType="Cliente"
      userName="Mode Store"
    >
      {renderContent()}
    </DashboardLayout>
  );
};

export default ClientPanel;
