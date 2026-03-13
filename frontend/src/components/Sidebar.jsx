import React from 'react';
import { LayoutDashboard, MessageSquare, HardDrive, Shield, Lock, Lightbulb, Settings } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'upload', label: 'Upload Data', icon: HardDrive },
    { id: 'chat', label: 'AI Assistant', icon: MessageSquare },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-gray-800 bg-gray-950 flex flex-col fixed h-full z-20 shadow-2xl">
      <div className="p-8 flex items-center space-x-3 cursor-default">
        <div className="bg-gray-900 p-2 rounded-lg border border-gray-800">
          <Shield className="w-7 h-7 text-indigo-400" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold tracking-wider text-white leading-tight">Sovereign<span className="text-indigo-400">AI</span></span>
          <span className="text-[10px] text-gray-500 tracking-widest uppercase font-semibold">Local Vault</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-2 flex flex-col space-y-1.5">
        <div className="space-y-1.5 flex-1">
          {navItems.filter(item => item.id !== 'settings').map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 group ${
                activeTab === item.id 
                  ? 'bg-gray-900 text-indigo-400' 
                  : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-colors ${activeTab === item.id ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
              <span className="font-medium tracking-wide text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Settings pinned to bottom */}
        {navItems.filter(item => item.id === 'settings').map((item) => (
          <div key={item.id} className="pt-4 border-t border-gray-800/50 mt-auto">
            <button
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 group ${
                activeTab === item.id 
                  ? 'bg-gray-900 text-indigo-400' 
                  : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-colors ${activeTab === item.id ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
              <span className="font-medium tracking-wide text-sm">{item.label}</span>
            </button>
          </div>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-gray-900 border border-gray-800 rounded-md p-4 relative overflow-hidden group hover:border-gray-700 transition-colors ease-[cubic-bezier(0.4,0,0.2,1)]">
          <p className="flex items-center space-x-2 mb-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-gray-300">Vault Secured</span>
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            Your personal data is encrypted and zero-knowledge.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
