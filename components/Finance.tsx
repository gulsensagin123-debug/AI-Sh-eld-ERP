
import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus, Landmark } from 'lucide-react';
import { FinanceRecord } from '../types';

interface FinanceProps {
  records: FinanceRecord[];
  totalCash: number;
}

const Finance: React.FC<FinanceProps> = ({ records, totalCash }) => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Finans & Muhasebe</h2>
          <p className="text-slate-400">Kurumsal nakit akışı ve AI Shield tasarruf entegrasyonu.</p>
        </div>
        <div className="glass px-6 py-3 rounded-2xl border-sky-500/30 flex items-center gap-4">
          <Landmark className="text-sky-400" />
          <div>
            <p className="text-[10px] text-slate-500 uppercase font-black">Toplam Kasa</p>
            <p className="text-2xl font-bold text-white">₺{totalCash.toLocaleString()}</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl border-green-500/20">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-green-500/20 p-3 rounded-xl text-green-400">
              <ArrowUpRight size={24} />
            </div>
          </div>
          <p className="text-slate-400 text-sm">Aylık Toplam Gelir</p>
          <h3 className="text-2xl font-bold text-white">₺42,500</h3>
        </div>

        <div className="glass p-6 rounded-2xl border-red-500/20">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-red-500/20 p-3 rounded-xl text-red-400">
              <ArrowDownLeft size={24} />
            </div>
          </div>
          <p className="text-slate-400 text-sm">Aylık Toplam Gider</p>
          <h3 className="text-2xl font-bold text-white">₺18,200</h3>
        </div>

        <div className="glass p-6 rounded-2xl border-sky-500/20 bg-sky-500/5">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-sky-500/20 p-3 rounded-xl text-sky-400">
              <Wallet size={24} />
            </div>
            <span className="bg-sky-400 text-slate-950 text-[10px] font-black px-2 py-1 rounded">AI SHIELD</span>
          </div>
          <p className="text-slate-400 text-sm">Reklam Tasarruf Payı</p>
          <h3 className="text-2xl font-bold text-white">₺4,500</h3>
          <p className="text-[10px] text-sky-400 mt-2">Bütçeye otomatik işlendi</p>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="font-bold text-white">Son İşlemler</h3>
          <button className="text-xs text-sky-400 hover:underline">Tümünü Gör</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Tarih</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Açıklama</th>
                <th className="px-6 py-4 text-right">Miktar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {records.map(record => (
                <tr key={record.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-slate-400 text-sm">{record.tarih}</td>
                  <td className="px-6 py-4">
                    <span className="bg-white/5 px-3 py-1 rounded-full text-xs text-slate-300 border border-white/5">
                      {record.kategori}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-white text-sm">{record.aciklama}</td>
                  <td className={`px-6 py-4 text-right font-mono font-bold ${
                    record.tip === 'GELİR' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {record.tip === 'GELİR' ? '+' : '-'}₺{record.miktar.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finance;
