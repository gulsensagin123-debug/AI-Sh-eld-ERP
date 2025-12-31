
import React, { useMemo } from 'react';
import { TrendingUp, ShoppingCart, Lightbulb, CheckCircle2 } from 'lucide-react';
import { Product, ExternalFactors, BusinessSummary } from '../types';
import { performLocalAnalysis, getInsightReport, generateAIInsight } from '../services/geminiService';
import { FinanceRecord } from '../types';

interface SalesForecastProps {
  products: Product[];
  factors: ExternalFactors;
  summary: BusinessSummary;
  finance: FinanceRecord[];
}

const SalesForecast: React.FC<SalesForecastProps> = ({ products, factors, summary, finance }) => {
  const [loading, setLoading] = React.useState(true);
  const [insights, setInsights] = React.useState<any>(null);
  const forecast = useMemo(() => performLocalAnalysis(products, factors), [products, factors]);

  // Fallback initial insights based on local calculation
  const localInsights = useMemo(() => getInsightReport(forecast, summary), [forecast, summary]);

  React.useEffect(() => {
    let mounted = true;

    const fetchAI = async () => {
      setLoading(true);
      try {
        const aiResult = await generateAIInsight(products, finance, summary);
        if (mounted && aiResult) {
          setInsights(aiResult);
        } else if (mounted) {
          // Fallback if API returns null
          setInsights(localInsights);
        }
      } catch (err) {
        if (mounted) setInsights(localInsights);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchAI();

    return () => { mounted = false; };
  }, [products, finance, summary, localInsights]);

  // Use AI insights if available, otherwise local
  const activeInsights = insights || localInsights;

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header>
        <h2 className="text-3xl font-bold text-white mb-2">Stratejik Hazırlık Raporu</h2>
        <p className="text-slate-400">AI SHIELD reklam verimlilik artışına dayalı projeksiyonlar.</p>
      </header>

      {/* Insight Bölümü */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-8 rounded-2xl space-y-6 border-l-4 border-sky-500">
          <div className="flex items-center gap-3 text-sky-400">
            <Lightbulb size={24} />
            <h3 className="text-xl font-bold">Yönetici Özeti</h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-lg">
            {loading ? (
              <span className="animate-pulse">Yapay zeka verilerinizi analiz ediyor, lütfen bekleyin...</span>
            ) : (
              activeInsights.yonetici_ozeti
            )}
          </p>
          <div className="space-y-4 pt-4">
            <h4 className="font-bold text-white uppercase text-xs tracking-widest flex items-center gap-2">
              <TrendingUp size={14} className="text-sky-400" /> Önerilen Aksiyonlar
            </h4>
            {activeInsights.aksiyon_onerileri.map((action: string, i: number) => (
              <div key={i} className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                <CheckCircle2 size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-300 text-sm">{action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 rounded-2xl flex flex-col justify-center items-center text-center space-y-4">
          <div className="bg-sky-500/20 p-6 rounded-full text-sky-400 animate-pulse-blue">
            <TrendingUp size={48} />
          </div>
          <div>
            <h4 className="text-4xl font-black text-white">+%30</h4>
            <p className="text-slate-400 font-medium">Beklenen Trafik Artışı</p>
          </div>
          <p className="text-xs text-slate-500 px-6">
            Reklam sahtekarlığı engellendiği için gerçek ziyaretçi kalitesindeki beklenen iyileşme.
          </p>
        </div>
      </div>

      {/* Tahmin Tablosu */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <ShoppingCart className="text-sky-400" size={20} />
          <h3 className="text-lg font-bold text-white">Talep Tahmini & Tedarik Planı</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-white/5 text-slate-400 text-xs uppercase">
            <tr>
              <th className="px-6 py-4">Ürün</th>
              <th className="px-6 py-4">Geçen Ay</th>
              <th className="px-6 py-4">Tahmin (15 Gün)</th>
              <th className="px-6 py-4">Önerilen Sipariş</th>
              <th className="px-6 py-4 text-right">Durum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {forecast.map((f) => (
              <tr key={f.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-white">{f.ad}</td>
                <td className="px-6 py-4 text-slate-400">
                  {products.find(p => p.id === f.id)?.gecen_ay_satis} Adet
                </td>
                <td className="px-6 py-4">
                  <span className="text-sky-400 font-bold">{f.tahmin_satis} Adet</span>
                </td>
                <td className="px-6 py-4">
                  {f.siparis_oneri > 0 ? (
                    <span className="text-orange-400 font-bold underline decoration-orange-400/30">+{f.siparis_oneri} Ünite</span>
                  ) : (
                    <span className="text-slate-500">Gereksiz</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-widest ${f.durum === 'KRİTİK' ? 'bg-sky-500/20 text-sky-400' : 'bg-slate-800 text-slate-500'
                    }`}>
                    {f.durum}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesForecast;
