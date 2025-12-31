
import React from 'react';
import { ShieldCheck, Target, Eye, Users, Cpu, BarChart3, Lock, Zap } from 'lucide-react';
import LetterGlitch from './LetterGlitch';
import TrueFocus from './TrueFocus';

const About: React.FC = () => {
  const team = [
    { name: 'Ayşe Yüsra Başer', role: 'Yönetici' },
    { name: 'Işıl Altınok', role: 'Yönetici' },
    { name: 'Gülşen Sağın', role: 'Yönetici' },
  ];

  const expertise = [
    { 
      title: 'Reklam Sahtekarlığı Tespiti', 
      desc: 'Tıklama çiftliklerini ve bot trafiklerini gerçek zamanlı engelleyen algoritmalar.',
      icon: <ShieldCheck className="text-cyan-400" size={24} />
    },
    { 
      title: 'Yapay Zeka Analitiği', 
      desc: 'İşletme verilerinden anlamlı içgörüler ve gelecek dönem tahminleri üretme.',
      icon: <Cpu className="text-indigo-400" size={24} />
    },
    { 
      title: 'Stratejik Talep Tahmini', 
      desc: 'Pazar trendleri ve reklam verimliliğine dayalı dinamik stok planlama.',
      icon: <BarChart3 className="text-cyan-400" size={24} />
    },
    { 
      title: 'Veri ve Bütçe Güvenliği', 
      desc: 'Reklam harcamalarınızın her kuruşunun gerçek müşteriye ulaşmasını sağlama.',
      icon: <Lock className="text-indigo-400" size={24} />
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Harf Glitch Arka Planı */}
      <LetterGlitch 
        glitchColors={['#2b4539', '#61dca3', '#61b3dc']}
        glitchSpeed={50}
        centerVignette={false}
        outerVignette={true}
        smooth={true}
        characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789"
      />

      <div className="p-8 max-w-5xl mx-auto space-y-12 pb-20 relative z-10">
        <header className="text-center space-y-6 pt-10">
          <div className="inline-block glass px-6 py-2 rounded-full border border-cyan-500/30 mb-4 animate-cyber-pulse">
             <p className="orbitron text-[10px] font-bold text-cyan-400 tracking-[0.4em] uppercase">AI_SHIELD // Kurumsal_Kimlik</p>
          </div>
          <div className="orbitron text-5xl font-black text-white tracking-tighter uppercase">
            <TrueFocus 
              sentence="GÜVENLİĞİN MİMARI" 
              blurAmount={5}
              borderColor="#00f2ff"
              animationDuration={0.8}
              pauseBetweenAnimations={1.5}
            />
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto italic font-medium leading-relaxed">
            "Dijital reklam dünyasını güvende tutarak KOBİ'lerin emeğini koruyoruz."
          </p>
        </header>

        {/* Vizyon & Misyon */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass p-8 rounded-[40px] border-cyan-500/20 space-y-4 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-cyan-500/30"></div>
            <div className="bg-cyan-500/10 w-14 h-14 rounded-2xl flex items-center justify-center text-cyan-400 mb-2 border border-cyan-500/30 group-hover:scale-110 transition-transform">
              <Target size={28} />
            </div>
            <h3 className="orbitron text-xl font-bold text-white uppercase tracking-tight">Vizyonumuz</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Şirketlerin dijital reklam sahtekarlığından (click fraud) kaynaklanan bütçe kayıplarını sıfıra indirgeyerek, global pazarda sürdürülebilir bir reklam ekosistemi oluşturmak.
            </p>
          </div>

          <div className="glass p-8 rounded-[40px] border-indigo-500/20 space-y-4 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500/30"></div>
            <div className="bg-indigo-500/10 w-14 h-14 rounded-2xl flex items-center justify-center text-indigo-400 mb-2 border border-indigo-500/30 group-hover:scale-110 transition-transform">
              <Eye size={28} />
            </div>
            <h3 className="orbitron text-xl font-bold text-white uppercase tracking-tight">Misyonumuz</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Yüksek teknolojili yapay zeka çözümlerimiz ile KOBİ ve kurumsal markaların gerçek kullanıcılara ulaşmasını sağlamak, reklam yatırım getirisini (ROI) maksimize etmek.
            </p>
          </div>
        </div>

        {/* Uzmanlık Alanlarımız */}
        <section className="space-y-10 py-10">
          <div className="flex flex-col items-center gap-3">
            <div className="bg-cyan-500/10 p-4 rounded-full border border-cyan-500/20 mb-2 shadow-[0_0_20px_rgba(0,242,255,0.1)]">
               <Zap className="text-cyan-400 animate-pulse" size={32} />
            </div>
            <h3 className="orbitron text-2xl font-black text-white text-center uppercase tracking-tighter">TEKNOLOJİK <span className="text-glow-blue">ÜSTÜNLÜK</span></h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, idx) => (
              <div key={idx} className="glass p-6 rounded-[32px] space-y-4 hover:border-cyan-500/40 transition-all group border border-white/5">
                <div className="bg-slate-900/50 p-4 rounded-2xl w-fit border border-white/5 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-all">
                  {item.icon}
                </div>
                <h4 className="text-white font-bold orbitron text-xs tracking-wider uppercase leading-tight">{item.title}</h4>
                <p className="text-slate-500 text-[11px] leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Yönetim Ekibi */}
        <section className="space-y-10 pt-10">
          <div className="flex flex-col items-center gap-3">
             <div className="bg-indigo-500/10 p-4 rounded-full border border-indigo-500/20 mb-2">
                <Users className="text-indigo-400" size={32} />
             </div>
            <h3 className="orbitron text-2xl font-black text-white text-center uppercase tracking-tighter">YÖNETİM <span className="text-indigo-400">EKİBİ</span></h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="glass p-10 rounded-[40px] text-center group hover:border-cyan-500/30 transition-all border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h4 className="orbitron text-lg font-black text-white mb-2 relative z-10">{member.name}</h4>
                <div className="h-0.5 w-10 bg-cyan-500 mx-auto mb-4 group-hover:w-20 transition-all"></div>
                <p className="text-cyan-400 text-[10px] font-bold tracking-[0.2em] uppercase relative z-10">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* İstatistikler */}
        <div className="glass p-12 rounded-[48px] border-cyan-500/20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
          <div className="flex justify-center mb-8 relative z-10">
            <div className="bg-cyan-500 p-5 rounded-[24px] electric-glow shadow-[0_0_30px_rgba(0,242,255,0.2)]">
               <ShieldCheck size={48} className="text-slate-950" />
            </div>
          </div>
          <h3 className="orbitron text-2xl font-black text-white mb-10 uppercase tracking-widest relative z-10">SEKTÖREL <span className="text-glow-blue">METRİKLER</span></h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div>
              <p className="orbitron text-4xl font-black text-glow-blue mb-2">%40</p>
              <p className="text-[10px] orbitron font-bold text-slate-500 uppercase tracking-widest">KOBİ Gelir Kaybı</p>
            </div>
            <div>
              <p className="orbitron text-4xl font-black text-glow-blue mb-2">%45</p>
              <p className="text-[10px] orbitron font-bold text-slate-500 uppercase tracking-widest">Sahtekarlık Azalması</p>
            </div>
            <div>
              <p className="orbitron text-4xl font-black text-glow-blue mb-2">%30</p>
              <p className="text-[10px] orbitron font-bold text-slate-500 uppercase tracking-widest">ROI Artışı</p>
            </div>
            <div>
              <p className="orbitron text-4xl font-black text-glow-blue mb-2">₺4.5k+</p>
              <p className="text-[10px] orbitron font-bold text-slate-500 uppercase tracking-widest">Ortalama Tasarruf</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
