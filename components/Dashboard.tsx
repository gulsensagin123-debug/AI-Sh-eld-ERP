
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { ShieldAlert, TrendingUp, Wallet, CheckCircle2, MessageSquare, LifeBuoy, Zap, ArrowUpRight } from 'lucide-react';
import { BusinessSummary, Product } from '../types';
import TrueFocus from './TrueFocus';
import SpotlightCard from './SpotlightCard';
import ElectricBorder from './ElectricBorder';

interface DashboardProps {
  summary: BusinessSummary;
  products: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ summary, products }) => {
  const chartData = products.map(p => ({
    name: p.ad,
    satis: p.gecen_ay_satis,
    stok: p.mevcut_stok
  }));

  const feedbackData = [
    { name: 'Pozitif', value: 82, color: '#00f2ff' },
    { name: 'Nötr', value: 12, color: '#6366f1' },
    { name: 'Kritik', value: 6, color: '#ff00ff' },
  ];

  const supportData = [
    { day: 'Pzt', tickets: 12, ai_resolved: 10 },
    { day: 'Sal', tickets: 18, ai_resolved: 15 },
    { day: 'Çar', tickets: 15, ai_resolved: 14 },
    { day: 'Per', tickets: 22, ai_resolved: 20 },
    { day: 'Cum', tickets: 19, ai_resolved: 18 },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="orbitron text-4xl font-black text-white mb-2 tracking-tighter uppercase">
            <TrueFocus
              sentence="KONTROL MERKEZİ"
              blurAmount={4}
              borderColor="#00f2ff"
              animationDuration={0.6}
            />
          </div>
          <p className="text-cyan-400/60 font-mono text-sm uppercase tracking-widest font-bold">Terminal_ID: 0x2291 // Veri_Seti: {summary.tarih}</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 glass rounded-xl flex items-center gap-3 border-cyan-500/30">
            <Zap size={16} className="text-cyan-400 animate-pulse" />
            <span className="text-xs orbitron font-bold text-white uppercase">AI_SHIELD L3 AKTİF</span>
          </div>
        </div>
      </header>

      {/* Ana Metrikler */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ElectricBorder color="#00f2ff" style={{ borderRadius: '32px' }}>
          <div className="glass p-6 rounded-[32px] border-cyan-500/20 relative overflow-hidden group hover:border-cyan-500/50 transition-all cursor-pointer h-full">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/5 rounded-full group-hover:bg-cyan-500/10 transition-all"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-cyan-500/10 p-3 rounded-2xl text-cyan-400">
                <Wallet size={24} />
              </div>
              <span className="text-cyan-400/60 text-[10px] orbitron font-bold uppercase tracking-widest">TASARRUF_DATA</span>
            </div>
            <h3 className="text-4xl font-black text-white orbitron tracking-tighter">₺{summary.ai_shield_tasarrufu_TL}</h3>
            <p className="text-[10px] text-glow-lime mt-3 flex items-center gap-1 font-bold">
              <ArrowUpRight size={14} /> ROI VERİMLİLİK: +%30
            </p>
          </div>
        </ElectricBorder>

        <ElectricBorder color="#ff00ff" style={{ borderRadius: '32px' }}>
          <div className="glass p-6 rounded-[32px] border-pink-500/20 hover:border-pink-500/50 transition-all h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-pink-500/10 p-3 rounded-2xl text-pink-500">
                <ShieldAlert size={24} />
              </div>
              <span className="text-pink-500/60 text-[10px] orbitron font-bold uppercase tracking-widest">RİSK_ANALİZ</span>
            </div>
            <h3 className="text-4xl font-black text-white orbitron tracking-tighter">
              {products.filter(p => p.mevcut_stok <= p.kritik_esik).length} KRİTİK
            </h3>
            <p className="text-[10px] text-pink-500/60 mt-3 font-bold uppercase tracking-widest">Acil Müdahale Gerekli</p>
          </div>
        </ElectricBorder>

        <ElectricBorder color="#00f2ff" style={{ borderRadius: '32px' }}>
          <div className="glass p-6 rounded-[32px] border-cyan-400/20 hover:border-cyan-400/50 transition-all h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-cyan-400/10 p-3 rounded-2xl text-cyan-400">
                <MessageSquare size={24} />
              </div>
              <span className="text-cyan-400/60 text-[10px] orbitron font-bold uppercase tracking-widest">FEEDBACK_SENTIMENT</span>
            </div>
            <h3 className="text-4xl font-black text-white orbitron tracking-tighter">%82.4</h3>
            <p className="text-[10px] text-glow-blue mt-3 font-bold uppercase tracking-widest">Pozitif Algı Artışı</p>
          </div>
        </ElectricBorder>

        <ElectricBorder color="#6366f1" style={{ borderRadius: '32px' }}>
          <div className="glass p-6 rounded-[32px] border-indigo-500/20 hover:border-indigo-500/50 transition-all h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-indigo-500/10 p-3 rounded-2xl text-indigo-400">
                <LifeBuoy size={24} />
              </div>
              <span className="text-indigo-500/60 text-[10px] orbitron font-bold uppercase tracking-widest">SUPPORT_CAPACITY</span>
            </div>
            <h3 className="text-4xl font-black text-white orbitron tracking-tighter">%94</h3>
            <p className="text-[10px] text-indigo-400/60 mt-3 font-bold uppercase tracking-widest">AI Çözüm Oranı</p>
          </div>
        </ElectricBorder>
      </div>

      {/* Grafikler Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Stok vs Satış */}
        <div className="glass p-8 rounded-[40px] border-cyan-500/10">
          <h4 className="orbitron text-lg font-bold text-white mb-6 uppercase tracking-tighter">OPERASYONEL <span className="text-glow-blue">DENGE</span></h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #00f2ff', borderRadius: '16px', color: '#fff' }}
                />
                <Bar dataKey="satis" fill="#00f2ff" radius={[8, 8, 0, 0]} name="Satış Hacmi" />
                <Bar dataKey="stok" fill="#6366f1" radius={[8, 8, 0, 0]} name="Stok Durumu" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Destek Analizi */}
        <div className="glass p-8 rounded-[40px] border-indigo-500/10">
          <h4 className="orbitron text-lg font-bold text-white mb-6 uppercase tracking-tighter">DESTEK <span className="text-indigo-400">ANALİTİĞİ</span></h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={supportData}>
                <defs>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00f2ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #6366f1', borderRadius: '16px' }}
                />
                <Area type="monotone" dataKey="tickets" stroke="#6366f1" fill="transparent" strokeWidth={3} name="Toplam Talep" />
                <Area type="monotone" dataKey="ai_resolved" stroke="#00f2ff" fillOpacity={1} fill="url(#colorResolved)" strokeWidth={3} name="AI Çözülen" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Müşteri Geri Bildirim - Pie */}
        <div className="glass p-8 rounded-[40px] border-pink-500/10 flex flex-col items-center">
          <h4 className="orbitron text-lg font-bold text-white mb-6 uppercase tracking-tighter self-start">SENTİMENT <span className="text-pink-500">DAĞILIMI</span></h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={feedbackData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {feedbackData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 mt-4">
            {feedbackData.map(d => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                <span className="text-[10px] orbitron font-bold text-slate-400">{d.name} %{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Öneri Özeti */}
        <SpotlightCard className="p-8" spotlightColor="rgba(0, 242, 255, 0.15)">
          <h4 className="orbitron text-lg font-bold text-white mb-2 uppercase tracking-tighter">SİSTEM <span className="text-glow-blue">RECOM_LOGS</span></h4>
          <div className="space-y-3">
            {[
              "Lojistik maliyetlerinde %12 düşüş potansiyeli tespit edildi.",
              "Müşteri memnuniyeti son 48 saatte %5.2 artış gösterdi.",
              "Destek botu: Yanıt hızı milisaniyelik seviyeye optimize edildi."
            ].map((msg, idx) => (
              <div key={idx} className="flex gap-4 items-center bg-cyan-500/5 p-4 rounded-2xl border border-cyan-500/10 group hover:border-cyan-400 transition-all">
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                <p className="text-xs text-slate-300 font-medium">{msg}</p>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};

export default Dashboard;
