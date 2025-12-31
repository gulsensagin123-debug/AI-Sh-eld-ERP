
import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Shield, Bell, Cpu, Globe, Database, Sliders, Sparkles, Palette, Moon, Sun } from 'lucide-react';
import GhostCursor from './GhostCursor';

const Settings: React.FC = () => {
  // Güvenlik Protokolleri State
  const [securitySettings, setSecuritySettings] = useState([
    { id: '2fa', label: 'İki Faktörlü Kimlik Doğrulama', status: true },
    { id: 'enc', label: 'Uçtan Uca Veri Şifreleme (AES-256)', status: true },
    { id: 'ip', label: 'IP Bazlı Erişim Kısıtlama', status: false },
    { id: 'scan', label: 'Sürekli Bot Taraması (DeepScan)', status: true }
  ]);

  // Bildirim Tercihleri State
  const [notificationSettings, setNotificationSettings] = useState([
    { id: 'stock', label: 'Anlık Stok Uyarıları', status: true },
    { id: 'fraud', label: 'Reklam Sahtekarlığı Raporları', status: true },
    { id: 'finance', label: 'Finansal Hareket Özetleri', status: true },
    { id: 'ai', label: 'AI Analiz Tamamlanma Sinyali', status: false }
  ]);

  // UI/UX Tercihleri
  const [ghostCursorActive, setGhostCursorActive] = useState(true);

  // Tema Ayarları
  const [currentTheme, setCurrentTheme] = useState('#00f2ff');
  const themes = [
    { name: 'Siber Mavi', color: '#00f2ff' },
    { name: 'Kızıl Alarm', color: '#ff0055' },
    { name: 'Neon Yeşil', color: '#39ff14' },
    { name: 'Elektrik Mor', color: '#bc13fe' },
    { name: 'Solar Turuncu', color: '#ffaa00' },
  ];

  const changeTheme = (color: string) => {
    setCurrentTheme(color);
    document.documentElement.style.setProperty('--cyber-blue', color);
  };

  // Light/Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(true);
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      // Switch to Light
      document.documentElement.style.setProperty('--bg-primary', '#f0f4f8');
      document.documentElement.style.setProperty('--text-primary', '#0f172a');
      document.documentElement.style.setProperty('--glass-bg', 'rgba(255, 255, 255, 0.7)');
      document.documentElement.style.setProperty('--glass-border', 'rgba(0, 0, 0, 0.1)');
    } else {
      // Switch to Dark
      document.documentElement.style.setProperty('--bg-primary', '#020617');
      document.documentElement.style.setProperty('--text-primary', '#f8fafc');
      document.documentElement.style.setProperty('--glass-bg', 'rgba(15, 23, 42, 0.7)');
      document.documentElement.style.setProperty('--glass-border', 'rgba(0, 242, 255, 0.15)');
    }
  };

  const toggleSecurity = (id: string) => {
    setSecuritySettings(prev => prev.map(s => s.id === id ? { ...s, status: !s.status } : s));
  };

  const toggleNotification = (id: string) => {
    setNotificationSettings(prev => prev.map(s => s.id === id ? { ...s, status: !s.status } : s));
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-20 relative">
      {ghostCursorActive && <GhostCursor color="#00f2ff" trailLength={40} brightness={1.5} bloomStrength={0.2} zIndex={5} />}

      <header className="flex items-center gap-5 relative z-10">
        <div className="bg-cyan-500/10 p-4 rounded-[20px] border border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_rgba(0,242,255,0.1)]">
          <SettingsIcon size={32} />
        </div>
        <div>
          <h2 className="orbitron text-3xl font-black text-white uppercase tracking-tighter">SİSTEM <span className="text-glow-blue">KONFİGÜRASYONU</span></h2>
          <p className="text-cyan-400/60 orbitron text-xs font-bold tracking-widest uppercase mt-1 underline decoration-cyan-500/30">Root_Access // Kernel_Settings</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {/* Güvenlik Protokolleri */}
        <div className="glass p-8 rounded-[32px] border-cyan-500/10 space-y-6">
          <div className="flex items-center gap-3 text-cyan-400 mb-2">
            <Shield size={20} />
            <h3 className="orbitron font-bold text-sm tracking-widest uppercase">Güvenlik Protokolleri</h3>
          </div>
          <div className="space-y-4">
            {securitySettings.map((s) => (
              <div
                key={s.id}
                onClick={() => toggleSecurity(s.id)}
                className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-cyan-500/30 transition-all cursor-pointer"
              >
                <span className={`text-xs font-medium transition-colors ${s.status ? 'text-slate-100' : 'text-slate-500'}`}>{s.label}</span>
                <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${s.status ? 'bg-cyan-500 shadow-[0_0_15px_rgba(0,242,255,0.5)]' : 'bg-slate-800'}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${s.status ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bildirim Tercihleri */}
        <div className="glass p-8 rounded-[32px] border-indigo-500/10 space-y-6">
          <div className="flex items-center gap-3 text-indigo-400 mb-2">
            <Bell size={20} />
            <h3 className="orbitron font-bold text-sm tracking-widest uppercase">Bildirim Tercihleri</h3>
          </div>
          <div className="space-y-4">
            {notificationSettings.map((s) => (
              <div
                key={s.id}
                onClick={() => toggleNotification(s.id)}
                className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-indigo-500/30 transition-all cursor-pointer"
              >
                <span className={`text-xs font-medium transition-colors ${s.status ? 'text-slate-100' : 'text-slate-500'}`}>{s.label}</span>
                <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${s.status ? 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-slate-800'}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${s.status ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Görsel Tercihler (Ghost Cursor Toggle) */}
        <div className="md:col-span-2 glass p-8 rounded-[32px] border-pink-500/10 space-y-6">
          <div className="flex items-center gap-3 text-pink-400 mb-2">
            <Sparkles size={20} />
            <h3 className="orbitron font-bold text-sm tracking-widest uppercase">UI/UX Deneyimi</h3>
          </div>
          <div
            onClick={() => setGhostCursorActive(!ghostCursorActive)}
            className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-pink-500/30 transition-all cursor-pointer max-w-md"
          >
            <div className="space-y-1">
              <span className={`text-xs font-medium transition-colors ${ghostCursorActive ? 'text-slate-100' : 'text-slate-500'}`}>Siber Takipçi (Ghost Cursor) Efekti</span>
              <p className="text-[9px] text-slate-500 uppercase tracking-tight">İmleci takip eden siber duman ve ışık izi.</p>
            </div>
            <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${ghostCursorActive ? 'bg-pink-500 shadow-[0_0_15px_rgba(255,0,255,0.5)]' : 'bg-slate-800'}`}>
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${ghostCursorActive ? 'right-1' : 'left-1'}`}></div>
            </div>
          </div>
        </div>

        {/* Tema Seçimi */}
        <div className="md:col-span-2 glass p-8 rounded-[32px] border-cyan-500/10 space-y-6">
          <div className="flex items-center gap-3 text-cyan-400 mb-2" style={{ color: currentTheme }}>
            <Palette size={20} />
            <h3 className="orbitron font-bold text-sm tracking-widest uppercase">Arayüz Teması</h3>
          </div>
          <div className="flex flex-wrap gap-4">
            {themes.map((t) => (
              <button
                key={t.color}
                onClick={() => changeTheme(t.color)}
                className={`group relative flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-300 ${currentTheme === t.color ? 'bg-white/10 border-white/20' : 'bg-transparent border-white/5 hover:border-white/10'}`}
              >
                <div
                  className={`w-6 h-6 rounded-full shadow-[0_0_10px_currentColor] transition-transform group-hover:scale-110`}
                  style={{ backgroundColor: t.color, color: t.color }}
                ></div>
                <span className={`text-xs font-bold orbitron uppercase ${currentTheme === t.color ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                  {t.name}
                </span>
                {currentTheme === t.color && (
                  <div className="absolute inset-0 rounded-2xl border border-current opacity-20 pointer-events-none" style={{ color: t.color }}></div>
                )}
              </button>
            ))}
          </div>

          <div
            onClick={toggleDarkMode}
            className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-slate-400 transition-all cursor-pointer mt-4"
          >
            <div className="flex items-center gap-3">
              {isDarkMode ? <Moon size={20} className="text-indigo-400" /> : <Sun size={20} className="text-amber-500" />}
              <span className={`text-xs font-medium transition-colors orbitron uppercase tracking-widest ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                {isDarkMode ? 'Karanlık Mod (Aktif)' : 'Aydınlık Mod (Aktif)'}
              </span>
            </div>
            <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${isDarkMode ? 'bg-indigo-900 border border-indigo-500/50' : 'bg-amber-100 border border-amber-500/50'}`}>
              <div className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 ${isDarkMode ? 'bg-indigo-400 right-1' : 'bg-amber-500 left-1'}`}></div>
            </div>
          </div>
        </div>

        {/* AI Modül Bilgisi */}
        <div className="md:col-span-2 glass p-8 rounded-[32px] border-cyan-500/10">
          <div className="flex items-center gap-3 text-cyan-400 mb-6">
            <Cpu size={20} />
            <h3 className="orbitron font-bold text-sm tracking-widest uppercase">Yapay Zeka Kernel Bilgisi</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-cyan-500/5 p-6 rounded-2xl border border-cyan-500/10 text-center space-y-3 group hover:border-cyan-400 transition-all">
              <Globe size={32} className="mx-auto text-cyan-400 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] orbitron font-bold text-slate-400 uppercase">Aktif Model</p>
              <p className="text-xs text-white font-bold text-glow-blue">GEMINI_3_FLASH_PRO</p>
            </div>
            <div className="bg-cyan-500/5 p-6 rounded-2xl border border-cyan-500/10 text-center space-y-3 group hover:border-cyan-400 transition-all">
              <Database size={32} className="mx-auto text-cyan-400 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] orbitron font-bold text-slate-400 uppercase">Veri Havuzu</p>
              <p className="text-xs text-white font-bold text-glow-blue">128_GB_NEURAL_LINK</p>
            </div>
            <div className="bg-cyan-500/5 p-6 rounded-2xl border border-cyan-500/10 text-center space-y-3 group hover:border-cyan-400 transition-all">
              <Sliders size={32} className="mx-auto text-cyan-400 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] orbitron font-bold text-slate-400 uppercase">Güvenlik Seviyesi</p>
              <p className="text-xs text-white font-bold text-glow-blue">ROOT_LEVEL_99</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
