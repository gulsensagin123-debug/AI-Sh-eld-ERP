
import React from 'react';
import { Package, AlertTriangle, Plus, Search } from 'lucide-react';
import { Product } from '../types';

interface InventoryProps {
  products: Product[];
  onAddClick: () => void;
}

const Inventory: React.FC<InventoryProps> = ({ products, onAddClick }) => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Stok Yönetimi</h2>
          <p className="text-slate-400">Toplam {products.length} kayıtlı ürün bulundu.</p>
        </div>
        <button 
          onClick={onAddClick}
          className="bg-sky-500 hover:bg-sky-400 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all electric-glow"
        >
          <Plus size={20} /> Yeni Ürün Ekle
        </button>
      </header>

      <div className="glass p-2 rounded-2xl flex items-center gap-4 px-4">
        <Search className="text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Ürün adı veya SKU ile ara..." 
          className="bg-transparent border-none focus:ring-0 text-white w-full py-3"
        />
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Ürün Adı</th>
                <th className="px-6 py-4">Mevcut Stok</th>
                <th className="px-6 py-4">Kritik Eşik</th>
                <th className="px-6 py-4">Birim Maliyet</th>
                <th className="px-6 py-4 text-right">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((p) => {
                const isCritical = p.mevcut_stok <= p.kritik_esik;
                return (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-800 p-2 rounded-lg text-slate-400 group-hover:text-sky-400 transition-colors">
                          <Package size={18} />
                        </div>
                        <div>
                          <p className="text-white font-medium">{p.ad}</p>
                          <p className="text-xs text-slate-500 uppercase">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-white">{p.mevcut_stok}</td>
                    <td className="px-6 py-4 font-mono text-slate-400">{p.kritik_esik}</td>
                    <td className="px-6 py-4 font-mono text-slate-400">₺{p.birim_maliyet}</td>
                    <td className="px-6 py-4 text-right">
                      {isCritical ? (
                        <div className="inline-flex items-center gap-2 bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full text-xs font-bold animate-pulse-blue border border-sky-500/20">
                          <AlertTriangle size={14} /> KRİTİK SEVİYE
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold">
                          STABİL
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
