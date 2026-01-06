import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, CheckSquare, Layers, DollarSign, 
  BarChart, Folder, StickyNote, MessageSquare, Plus, MoreVertical,
  Bell, X
} from 'lucide-react';
import DashboardLayout from './DashboardLayout';
import { AdminTab, ClientData } from '../../types';
import { mockBackend } from '../../services/mockBackend';
import Button from '../Button';

interface AdminPanelProps {
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('master');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Data State
  const [clients, setClients] = useState<ClientData[]>([]);
  const [showNewClientModal, setShowNewClientModal] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientContact, setNewClientContact] = useState('');

  // Load clients on mount
  useEffect(() => {
    mockBackend.getClients().then(setClients);
  }, []);

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!newClientName) return;

    const newClient = await mockBackend.addClient({
      name: newClientName,
      contact: newClientContact,
      plan: 'Pacote 1',
      status: 'Novo'
    });

    setClients([newClient, ...clients]);
    setShowNewClientModal(false);
    setNewClientName('');
    setNewClientContact('');
  };

  const menuItems = [
    { id: 'master', label: 'Dashboard Master', icon: LayoutDashboard },
    { id: 'clients', label: 'Gestão de Clientes', icon: Users },
    { id: 'production', label: 'Produção', icon: CheckSquare },
    { id: 'deliveries', label: 'Entregas', icon: Layers },
    { id: 'finance', label: 'Financeiro', icon: DollarSign },
    { id: 'traffic', label: 'Tráfego Pago', icon: BarChart },
    { id: 'internal', label: 'Arquivos Damaskô', icon: Folder },
    { id: 'notes', label: 'Notas', icon: StickyNote },
    { id: 'messages', label: 'Mensagens', icon: MessageSquare },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'master':
        return (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-3xl font-bold text-damasko-dark">Painel Master</h1>
                <p className="text-gray-500 mt-1">Bem-vindos, <span className="text-damasko-red font-bold">Thiago & Sarah</span>. Vamos dominar o mundo hoje?</p>
              </div>
              <div className="flex gap-3">
                 <button className="bg-white p-3 rounded-full shadow-sm text-gray-500 hover:text-damasko-orange">
                   <Bell className="w-5 h-5" />
                 </button>
                 <button className="bg-damasko-dark text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-opacity-90">
                   + Nova Tarefa
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: 'Faturamento Previsto', val: 'R$ 45.800', sub: 'Outubro 2023', color: 'text-green-600' },
                { title: 'Clientes Ativos', val: String(clients.length), sub: '+2 novos este mês', color: 'text-damasko-dark' },
                { title: 'Entregas Pendentes', val: '14', sub: 'Prazo: Esta semana', color: 'text-damasko-orange' },
                { title: 'Alertas de Tráfego', val: '3', sub: 'Campanhas pausadas', color: 'text-red-500' },
              ].map((card, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-sm font-medium text-gray-500 uppercase">{card.title}</h3>
                  <p className={`text-3xl font-bold mt-2 ${card.color}`}>{card.val}</p>
                  <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-damasko-dark mb-4">Deadlines Próximos</h3>
                <div className="space-y-4">
                  {[
                    { client: 'Mode Store', task: 'Pack de Lançamento', date: 'Hoje', tag: 'Urgente', color: 'bg-red-100 text-red-600' },
                    { client: 'Clínica Bem Estar', task: 'Edição Reels', date: 'Amanhã', tag: 'Produção', color: 'bg-orange-100 text-orange-600' },
                    { client: 'Tech Solutions', task: 'Relatório Mensal', date: '15/10', tag: 'Adm', color: 'bg-blue-100 text-blue-600' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{item.client}</p>
                        <p className="text-xs text-gray-500">{item.task}</p>
                      </div>
                      <div className="text-right">
                         <span className={`text-[10px] font-bold px-2 py-1 rounded ${item.color} block mb-1`}>{item.tag}</span>
                         <span className="text-xs text-gray-400">{item.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-damasko-dark mb-4">Avisos do Dia</h3>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded mb-3">
                  <p className="font-bold text-yellow-800 text-sm">Renovação de Contrato</p>
                  <p className="text-sm text-yellow-700">Entrar em contato com Restaurante Sabor & Arte hoje à tarde.</p>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                  <p className="font-bold text-blue-800 text-sm">Briefing Novo</p>
                  <p className="text-sm text-blue-700">Cliente novo (Advocacia Silva) preencheu o formulário de onboarding.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'clients':
        return (
            <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-damasko-dark">Gestão de Clientes</h2>
                    <button 
                      onClick={() => setShowNewClientModal(true)}
                      className="flex items-center gap-2 bg-damasko-orange text-white px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-damasko-red transition-colors"
                    >
                        <Plus className="w-4 h-4" /> Novo Cliente
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clients.map((client) => (
                        <div key={client.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-damasko-light rounded-full flex items-center justify-center text-damasko-red font-bold text-lg">
                                    {client.name.substring(0, 2).toUpperCase()}
                                </div>
                                <button className="text-gray-300 hover:text-gray-600"><MoreVertical className="w-5 h-5" /></button>
                            </div>
                            <h3 className="font-bold text-lg text-gray-800">{client.name}</h3>
                            <p className="text-sm text-gray-500 mb-4">{client.contact}</p>
                            
                            <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">{client.plan}</span>
                                <span className={`text-xs font-bold px-2 py-1 rounded ${client.status === 'Ativo' ? 'text-green-600 bg-green-50' : 'text-damasko-orange bg-orange-50'}`}>{client.status}</span>
                            </div>
                            <button className="w-full mt-4 text-center text-sm font-medium text-damasko-orange hover:underline">Ver Painel do Cliente</button>
                        </div>
                    ))}
                </div>
            </div>
        );

      case 'production':
          return (
              <div className="space-y-6 animate-fadeIn">
                   <h2 className="text-2xl font-bold text-damasko-dark">Calendário de Produção (Interno)</h2>
                   {/* Kanban-like simple structure */}
                   <div className="flex gap-6 overflow-x-auto pb-4">
                       {[
                           { title: 'To Do', items: 5, color: 'border-gray-300' },
                           { title: 'Em Criação', items: 3, color: 'border-blue-400' },
                           { title: 'Aguardando Aprovação', items: 4, color: 'border-orange-400' },
                           { title: 'Finalizados', items: 12, color: 'border-green-400' }
                       ].map((col, idx) => (
                           <div key={idx} className="min-w-[280px] bg-gray-50 p-4 rounded-xl">
                               <div className={`flex justify-between items-center mb-4 border-b-2 ${col.color} pb-2`}>
                                   <h3 className="font-bold text-gray-700">{col.title}</h3>
                                   <span className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-500">{col.items}</span>
                               </div>
                               <div className="space-y-3">
                                   {[1, 2, 3].map((card) => (
                                       <div key={card} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:shadow-md">
                                           <div className="flex justify-between mb-2">
                                               <span className="text-[10px] bg-damasko-light text-damasko-dark px-2 py-0.5 rounded font-bold">Post</span>
                                               <div className="w-5 h-5 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[8px]">T</div>
                                           </div>
                                           <p className="text-sm font-medium text-gray-800 leading-tight">Criação Identidade Visual Campanha Natal</p>
                                           <p className="text-xs text-gray-400 mt-2">Mode Store</p>
                                       </div>
                                   ))}
                               </div>
                           </div>
                       ))}
                   </div>
              </div>
          );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <LayoutDashboard className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-600">Módulo em construção</h3>
            <p className="text-gray-400">Esta funcionalidade estará disponível na próxima atualização.</p>
          </div>
        );
    }
  };

  return (
    <>
      <DashboardLayout
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        menuItems={menuItems}
        onLogout={onLogout}
        userType="Admin"
        userName="Thiago & Sarah"
      >
        {renderContent()}
      </DashboardLayout>

      {/* Add Client Modal */}
      {showNewClientModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-damasko-dark">Adicionar Cliente</h3>
                <button onClick={() => setShowNewClientModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
             </div>
             <form onSubmit={handleAddClient} className="space-y-4">
                <div>
                   <label className="block text-sm font-bold text-gray-600 mb-1">Nome da Empresa</label>
                   <input 
                    type="text" 
                    className="w-full border border-gray-200 rounded-lg p-2 focus:border-damasko-orange outline-none"
                    value={newClientName}
                    onChange={e => setNewClientName(e.target.value)}
                    placeholder="Ex: Damaskô"
                   />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-600 mb-1">Nome do Contato</label>
                   <input 
                    type="text" 
                    className="w-full border border-gray-200 rounded-lg p-2 focus:border-damasko-orange outline-none"
                    value={newClientContact}
                    onChange={e => setNewClientContact(e.target.value)}
                    placeholder="Ex: João"
                   />
                </div>
                <Button fullWidth type="submit">Cadastrar</Button>
             </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPanel;