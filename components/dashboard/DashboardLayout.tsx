import React from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import Logo from '../Logo';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

interface DashboardLayoutProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  menuItems: MenuItem[];
  onLogout: () => void;
  userType: 'Cliente' | 'Admin';
  userName: string;
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  setActiveTab,
  menuItems,
  onLogout,
  userType,
  userName,
  children
}) => {
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 shadow-xl md:shadow-none transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-8 flex items-center justify-between">
            <Logo variant="color" />
            <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <div className="px-6 mb-8">
            <div className="bg-gradient-to-r from-damasko-orange to-damasko-red p-[1px] rounded-xl">
              <div className="bg-white rounded-[10px] p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">{userType}</p>
                <p className="font-bold text-damasko-dark truncate">{userName}</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
                  ${activeTab === item.id 
                    ? 'bg-gradient-to-r from-damasko-orange to-damasko-red text-white shadow-lg shadow-damasko-orange/20' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-damasko-red'}
                `}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-gray-400'}`} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-100">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-damasko-red hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sair do Painel
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-white border-b border-gray-100 p-4 md:hidden flex items-center justify-between">
          <Logo variant="color" className="scale-75 origin-left" />
          <button onClick={() => setSidebarOpen(true)} className="text-damasko-dark">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8 relative">
           {/* Background Decoration */}
           <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-damasko-light/50 to-transparent -z-10 pointer-events-none"></div>
           {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
