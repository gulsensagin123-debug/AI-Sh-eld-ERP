
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import SalesForecast from './components/SalesForecast';
import Finance from './components/Finance';
import Assistant from './components/Assistant';
import About from './components/About';
import Settings from './components/Settings';
import Support from './components/Support';
import Lightning from './components/Lightning';
import RotatingText from './components/RotatingText';
import SplashCursor from './components/SplashCursor';


import {
  AppSection,
  Product,
  BusinessSummary,
  FinanceRecord
} from './types';
import { Bell, LogOut, Lock, Terminal, ShieldCheck, X, Package, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { generateAIInsight } from './services/geminiService';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.DASHBOARD);
  const [aiInsight, setAiInsight] = useState<string>("Sistem analizi bekleniyor...");
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  const [summary] = useState<BusinessSummary>({
    tarih: "25 Ekim 2023",
    ai_shield_tasarrufu_TL: 4500,
    toplam_reklam_butcesi_TL: 15000,
    toplam_kasa: 125400
  });

  const [products, setProducts] = useState<Product[]>([
    { id: "SKU-001", ad: "Akıllı Güvenlik Kamerası", mevcut_stok: 12, kritik_esik: 20, gecen_ay_satis: 45, birim_maliyet: 850, satis_fiyati: 1450 },
    { id: "SKU-002", ad: "Hareket Sensörü", mevcut_stok: 85, kritik_esik: 30, gecen_ay_satis: 25, birim_maliyet: 120, satis_fiyati: 290 }
  ]);

  const [notifications] = useState([
    { id: 1, title: 'KRİTİK_STOK', desc: 'SKU-001 seviyesi kritik: 12 adet kaldı.', type: 'alert', time: '5 dk önce' },
    { id: 2, title: 'BOT_ENGELLEDİ', desc: 'Sektör_01 üzerinde 142 sahte tıklama durduruldu.', type: 'success', time: '12 dk önce' },
    { id: 3, title: 'RAPOR_HAZIR', desc: 'Günlük siber bütçe analizi tamamlandı.', type: 'info', time: '1 saat önce' },
  ]);

  const [financeRecords] = useState<FinanceRecord[]>([
    { id: '1', tarih: '2023-10-24', miktar: 1450, tip: 'GELİR', kategori: 'Satış', aciklama: 'SKU-001 Satışı' },
    { id: '2', tarih: '2023-10-24', miktar: 4500, tip: 'GELİR', kategori: 'AI Tasarruf', aciklama: 'Reklam bütçesi iadesi' },
  ]);

  useEffect(() => {
    if (isLoggedIn) {
      const fetchInsight = async () => {
        try {
          const insight = await generateAIInsight(products, financeRecords, summary);
          setAiInsight(insight || "Analiz tamamlandı.");
        } catch (e) {
          setAiInsight("Analiz motoru çevrimdışı.");
        }
      };
      fetchInsight();
    }
  }, [currentSection, isLoggedIn, products, financeRecords, summary]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate network delay for realism
    setTimeout(() => {
      setIsLoggedIn(true);
      setIsLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProduct: Product = {
      id: `SKU-00${products.length + 1}`,
      ad: formData.get('ad') as string,
      mevcut_stok: Number(formData.get('stok')),
      kritik_esik: Number(formData.get('esik')),
      gecen_ay_satis: 0,
      birim_maliyet: Number(formData.get('maliyet')),
      satis_fiyati: Number(formData.get('fiyat')),
    };
    setProducts([...products, newProduct]);
    setIsAddProductOpen(false);
  };

  if (!isLoggedIn) {
    return (
      <div
        className="h-screen w-full flex items-center justify-center p-4 relative overflow-hidden"
        style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
      >
        <SplashCursor />


        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <RotatingText
            texts={['AI SHIELD', 'SİBER KORUMA', 'BÜTÇE GÜVENLİĞİ', 'BOT ENGELLEME']}
            rotationInterval={3500}
            mainClassName="orbitron font-black tracking-[0.2em] uppercase text-[10vw] text-cyan-400"
            staggerDuration={0.05}
          />
        </div>



        <form onSubmit={handleLogin} className="glass w-full max-w-md p-10 rounded-[40px] border border-cyan-500/30 relative z-10 space-y-8 flex flex-col items-center shadow-2xl">
          <div className="bg-cyan-500 p-4 rounded-3xl electric-glow animate-pulse">
            <ShieldCheck size={48} className="text-slate-950" />
          </div>
          <div className="text-center space-y-2">
            <h1 className="orbitron text-3xl font-black text-white tracking-tighter uppercase">AI <span className="text-glow-blue">SHIELD</span></h1>
            <p className="text-cyan-400/60 text-[10px] font-bold tracking-[0.3em] uppercase">Security ERP Terminal v3.4</p>
          </div>

          <div className="w-full space-y-4">
            <div className="relative group">
              <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input type="text" placeholder="ERİŞİM KİMLİĞİ" className="w-full bg-cyan-500/5 border border-cyan-500/20 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-cyan-500/60 focus:bg-cyan-500/10 outline-none transition-all orbitron text-sm" required defaultValue="ROOT_ADMIN" />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
              <input type="password" placeholder="GÜVENLİK ANAHTARI" className="w-full bg-cyan-500/5 border border-cyan-500/20 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-cyan-500/60 focus:bg-cyan-500/10 outline-none transition-all orbitron text-sm" required defaultValue="********" />
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 orbitron font-black py-4 rounded-2xl transition-all electric-glow text-sm tracking-widest uppercase shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            {isLoading ? 'BAĞLANTI KURULUYOR...' : 'SİSTEME BAĞLAN'}
          </button>

          <p className="text-[10px] text-slate-500 text-center uppercase tracking-widest font-bold animate-pulse">
            Uçtan uca şifreli veri aktarımı aktif
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="flex bg-slate-950 text-slate-100 h-screen overflow-hidden relative">
      <Sidebar
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />

      <main className="flex-1 ml-64 h-full overflow-y-auto relative scroll-smooth custom-scrollbar z-10">
        <div className="scanline"></div>

        <nav className="h-20 glass sticky top-0 z-30 px-8 flex items-center justify-between border-b border-cyan-500/20">
          <div className="flex items-center gap-4">
            <div className="glass px-4 py-2 rounded-xl flex items-center gap-3 border-cyan-500/20">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse electric-glow"></div>
              <div className="text-[10px] orbitron font-bold text-glow-blue w-64 overflow-hidden text-ellipsis whitespace-nowrap uppercase tracking-tighter">
                ANALİZ: {aiInsight}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div
              className={`bg-cyan-500/5 p-2.5 rounded-xl border ${isNotificationOpen ? 'border-cyan-400 shadow-lg' : 'border-cyan-500/20'} cursor-pointer hover:bg-cyan-500/20 relative transition-all`}
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            >
              <Bell size={20} className={isNotificationOpen ? 'text-cyan-300' : 'text-cyan-400'} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full border border-slate-900 animate-pulse"></div>
            </div>

            <div className="flex items-center gap-4 bg-cyan-500/5 px-4 py-1.5 rounded-2xl border border-cyan-500/20 group hover:border-cyan-400 transition-all cursor-pointer">
              <div className="text-right hidden md:block">
                <p className="text-[10px] orbitron font-black text-white leading-none uppercase">ROOT_ADMIN</p>
                <p className="text-[9px] text-cyan-400 font-bold tracking-widest uppercase mt-1">SEKTÖR_01</p>
              </div>
              <div onClick={handleLogout} className="p-2 text-cyan-500 hover:text-pink-500 transition-colors" title="Çıkış Yap">
                <LogOut size={20} />
              </div>
            </div>
          </div>
        </nav>

        {/* Modals and Notifications... */}
        {isNotificationOpen && (
          <div className="fixed top-24 right-8 w-80 glass rounded-2xl border border-cyan-500/30 z-[60] overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-cyan-500/5">
              <h4 className="orbitron font-bold text-xs text-glow-blue uppercase tracking-widest">Sistem Logları</h4>
              <button onClick={() => setIsNotificationOpen(false)} className="text-slate-400 hover:text-white"><X size={16} /></button>
            </div>
            <div className="max-h-96 overflow-y-auto custom-scrollbar">
              {notifications.map((n) => (
                <div key={n.id} className="p-4 border-b border-white/5 hover:bg-cyan-500/5 transition-colors flex gap-3">
                  <div className={`mt-1 ${n.type === 'alert' ? 'text-pink-500' : 'text-cyan-400'}`}>
                    {n.type === 'alert' ? <ShieldAlert size={16} /> : <CheckCircle2 size={16} />}
                  </div>
                  <div>
                    <p className="text-[10px] orbitron font-bold text-white uppercase">{n.title}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{n.desc}</p>
                    <p className="text-[9px] text-cyan-500/50 mt-2 orbitron font-bold">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ürün Ekleme Modalı */}
        {isAddProductOpen && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div className="glass w-full max-w-md rounded-[40px] border border-cyan-500/40 shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-cyan-500/5">
                <div className="flex items-center gap-4">
                  <Package className="text-cyan-400" size={24} />
                  <h3 className="orbitron font-black text-xl text-white tracking-tighter uppercase">ENVANTER_EKLE</h3>
                </div>
                <button onClick={() => setIsAddProductOpen(false)} className="text-slate-400 hover:text-cyan-400">
                  <X size={28} />
                </button>
              </div>
              <form onSubmit={handleAddProduct} className="p-8 space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] orbitron font-bold text-cyan-400/60 uppercase tracking-widest">Ürün_Tanımı</label>
                  <input name="ad" required className="w-full bg-cyan-500/5 border border-cyan-500/20 rounded-2xl px-5 py-3.5 text-white focus:border-cyan-400/60 outline-none transition-all orbitron text-xs" placeholder="Örn: AKILLI_SENSOR_V2" />
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] orbitron font-bold text-cyan-400/60 uppercase tracking-widest">Stok_Adet</label>
                    <input name="stok" type="number" required className="w-full bg-cyan-500/5 border border-cyan-500/20 rounded-2xl px-5 py-3.5 text-white focus:border-cyan-400/60 outline-none transition-all orbitron text-xs" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] orbitron font-bold text-cyan-400/60 uppercase tracking-widest">Eşik_Limiti</label>
                    <input name="esik" type="number" required className="w-full bg-cyan-500/5 border border-cyan-500/20 rounded-2xl px-5 py-3.5 text-white focus:border-cyan-400/60 outline-none transition-all orbitron text-xs" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 orbitron font-black py-4 rounded-2xl mt-4 transition-all electric-glow uppercase tracking-widest">
                  Veritabanına İşle
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="pb-20">
          {currentSection === AppSection.DASHBOARD && <Dashboard summary={summary} products={products} />}
          {currentSection === AppSection.INVENTORY && <Inventory products={products} onAddClick={() => setIsAddProductOpen(true)} />}
          {currentSection === AppSection.FINANCE && <Finance records={financeRecords} totalCash={summary.toplam_kasa} />}
          {currentSection === AppSection.FORECAST && <SalesForecast products={products} factors={{ beklenen_trafik_artisi_yuzde: 30, pazar_trendi: 'Yukarı' }} summary={summary} finance={financeRecords} />}
          {currentSection === AppSection.ASSISTANT && <Assistant />}
          {currentSection === AppSection.SUPPORT && <Support />}
          {currentSection === AppSection.ABOUT && <About />}
          {currentSection === AppSection.SETTINGS && <Settings />}
        </div>
      </main>
    </div>
  );
};

export default App;
