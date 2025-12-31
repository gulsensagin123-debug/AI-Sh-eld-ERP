
import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  Bot, 
  Info,
  ShieldCheck,
  Landmark,
  Settings,
  HeartPulse
} from 'lucide-react';
import { AppSection } from '../types';

interface SidebarProps {
  currentSection: AppSection;
  onSectionChange: (section: AppSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentSection, onSectionChange }) => {
  const menuItems = [
    { id: AppSection.DASHBOARD, label: 'KONTROL PANELİ', icon: <LayoutDashboard size={20} /> },
    { id: AppSection.INVENTORY, label: 'STOK YÖNETİMİ', icon: <Package size={20} /> },
    { id: AppSection.FINANCE, label: 'FİNANS ANALİZİ', icon: <Landmark size={20} /> },
    { id: AppSection.FORECAST, label: 'STRATEJİK TAHMİN', icon: <TrendingUp size={20} /> },
    { id: AppSection.ASSISTANT, label: 'SİBER ASİSTAN', icon: <Bot size={20} /> },
    { id: AppSection.SUPPORT, label: 'DESTEK & GERİ BİLDİRİM', icon: <HeartPulse size={20} /> },
    { id: AppSection.ABOUT, label: 'KURUMSAL KİMLİK', icon: <Info size={20} /> },
  ];

  return (
    <div className="w-64 h-screen glass border-r border-cyan-500/20 flex flex-col p-6 fixed left-0 top-0 z-20">
      <div className="flex items-center gap-3 mb-10 px-2 group cursor-pointer" onClick={() => onSectionChange(AppSection.DASHBOARD)}>
        <div className="bg-cyan-500 p-2.5 rounded-2xl electric-glow transition-all group-hover:rotate-12 shadow-[0_0_15px_rgba(0,242,255,0.4)]">
          <ShieldCheck className="text-slate-950" size={24} />
        </div>
        <h1 className="orbitron font-black text-xl tracking-tighter text-white">
          AI <span className="text-glow-blue">SHIELD</span>
        </h1>
      </div>

      <nav className="flex-1 space-y-2.5 overflow-y-auto custom-scrollbar pr-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 orbitron text-[9px] font-bold tracking-widest border ${
              currentSection === item.id 
              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40 electric-glow shadow-[0_0_15px_rgba(0,242,255,0.1)]' 
              : 'text-slate-500 border-transparent hover:text-cyan-400 hover:bg-cyan-500/5'
            }`}
          >
            <span className={currentSection === item.id ? 'text-cyan-400' : 'text-slate-600'}>{item.icon}</span>
            <span className="uppercase text-left leading-tight">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-cyan-500/10 space-y-4">
        <button 
          onClick={() => onSectionChange(AppSection.SETTINGS)}
          className={`w-full flex items-center gap-4 px-5 py-3 rounded-2xl transition-all orbitron text-[10px] font-bold tracking-widest border ${
            currentSection === AppSection.SETTINGS 
            ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40 electric-glow' 
            : 'text-slate-500 border-transparent hover:text-white'
          }`}
        >
           <Settings size={18} /> AYARLAR
        </button>
        <div className="glass p-4 rounded-2xl text-[8px] orbitron font-bold text-cyan-400/50 uppercase tracking-widest text-center border-cyan-500/5 shadow-inner">
          <p>SYSTEM_v3.4.1_STABLE</p>
          <p className="mt-1">ENCRYPTED_OS_SECURE</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
