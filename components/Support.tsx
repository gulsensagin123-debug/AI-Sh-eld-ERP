
import React from 'react';
import { 
  HeartPulse, 
  MessageSquareText, 
  ShieldCheck, 
  CheckCircle2, 
  LifeBuoy
} from 'lucide-react';

const Support: React.FC = () => {
  const securityStatus = [
    { label: 'Siber Firewall', status: 'AKTİF', value: 100, color: 'text-glow-blue' },
    { label: 'Bot Shield v4', status: 'TARANIYOR', value: 85, color: 'text-cyan-400' },
    { label: 'Veri Şifreleme', status: 'GÜVENLİ', value: 100, color: 'text-glow-lime' },
    { label: 'SSL Sertifikası', status: 'GEÇERLİ', value: 100, color: 'text-glow-blue' },
  ];

  const recentFeedbacks = [
    { id: 1, user: 'Müşteri #421', text: 'Reklam bütçesi tasarrufu beklediğimden iyi.', type: 'POZİTİF', time: '2s önce' },
    { id: 2, user: 'Müşteri #109', text: 'Mobil arayüzde bazı gecikmeler yaşanıyor.', type: 'ŞİKAYET', time: '5s önce' },
    { id: 3, user: 'Admin #02', text: 'Yeni siber filtreleme modülü başarıyla entegre edildi.', type: 'SİSTEM', time: '1g önce' },
    { id: 4, user: 'Müşteri #205', text: 'Stok tahminleri sayesinde Black Friday dönemini kayıpsız atlattık.', type: 'POZİTİF', time: '2g önce' },
    { id: 5, user: 'Sistem #01', text: 'Otomatik bütçe optimizasyonu %15 daha fazla verim sağladı.', type: 'SİSTEM', time: '3g önce' },
    { id: 6, user: 'Müşteri #88', text: 'Panel yükleme hızı siber asistan güncellemesi sonrası arttı.', type: 'POZİTİF', time: '4g önce' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
      <header className="flex items-center gap-5">
        <div className="bg-cyan-500/10 p-4 rounded-[20px] border border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_rgba(0,242,255,0.1)]">
          <HeartPulse size={32} />
        </div>
        <div>
          <h2 className="orbitron text-3xl font-black text-white uppercase tracking-tighter">DESTEK & <span className="text-glow-blue">GERİ BİLDİRİM</span></h2>
          <p className="text-cyan-400/60 orbitron text-[10px] font-bold tracking-[0.3em] uppercase mt-1">Sistem_Sağlığı // Müşteri_Deneyimi_Arşivi</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Kontrol Paneli - Daha Geniş Görünüm */}
        <div className="lg:col-span-1 glass p-8 rounded-[40px] border-cyan-500/20 space-y-8 h-fit sticky top-24">
          <div className="flex items-center gap-3 text-cyan-400">
            <ShieldCheck size={24} />
            <h3 className="orbitron font-bold text-sm tracking-widest uppercase">SİBER KONTROL</h3>
          </div>
          <div className="space-y-6">
            {securityStatus.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] orbitron font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                  <span className={`text-[10px] orbitron font-bold ${item.color} uppercase`}>{item.status}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={`h-full bg-cyan-500 shadow-[0_0_10px_rgba(0,242,255,0.5)] transition-all duration-1000`} 
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <div className="bg-cyan-500/5 p-4 rounded-2xl border border-cyan-500/10 flex items-center gap-4">
              <LifeBuoy className="text-cyan-400 animate-spin-slow" size={20} />
              <p className="text-[10px] text-slate-300 font-medium">Güvenlik kalkanı tam kapasite aktif.</p>
            </div>
          </div>
        </div>

        {/* Gelen Geri Bildirimler Listesi - Form kalkınca burası daha fazla alan kaplıyor */}
        <div className="lg:col-span-3 glass p-8 rounded-[40px] border-cyan-500/10 h-fit">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3 text-cyan-400">
              <MessageSquareText size={24} />
              <h3 className="orbitron font-bold text-sm tracking-widest uppercase">MÜŞTERİ DENEYİM KAYITLARI</h3>
            </div>
            <div className="flex gap-4">
               <button className="text-[9px] orbitron font-bold text-slate-500 hover:text-cyan-400 tracking-widest transition-colors uppercase border border-white/5 px-3 py-1.5 rounded-lg">Filtrele</button>
               <button className="text-[9px] orbitron font-bold text-cyan-500 hover:underline tracking-widest uppercase">Tümünü Arşivle</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentFeedbacks.map((fb) => (
              <div key={fb.id} className="bg-cyan-500/5 border border-cyan-500/10 p-6 rounded-[32px] space-y-4 hover:border-cyan-500/30 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 -mr-8 -mt-8 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all"></div>
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-cyan-400 border border-cyan-500/20 shadow-inner">
                      {fb.user.split('#')[1]}
                    </div>
                    <span className="text-[10px] orbitron font-bold text-white uppercase tracking-tight">{fb.user}</span>
                  </div>
                  <span className={`text-[8px] orbitron font-bold px-2.5 py-1 rounded-lg border ${
                    fb.type === 'ŞİKAYET' ? 'bg-pink-500/10 text-pink-500 border-pink-500/20' : 
                    fb.type === 'POZİTİF' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                    'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                  }`}>
                    {fb.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed italic relative z-10">"{fb.text}"</p>
                <div className="pt-2 flex justify-between items-center relative z-10 border-t border-white/5">
                  <span className="text-[9px] orbitron font-bold text-slate-600 uppercase tracking-widest">{fb.time}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] orbitron font-bold text-slate-700 uppercase group-hover:text-cyan-800 transition-colors">DOĞRULANDI</span>
                    <CheckCircle2 size={14} className="text-slate-700 group-hover:text-cyan-500 transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <button className="orbitron text-[10px] font-bold text-slate-500 hover:text-white transition-colors tracking-[0.3em] uppercase">
              Daha Fazla Kayıt Yükle [+]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
