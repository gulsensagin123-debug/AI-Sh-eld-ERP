
// Implementation of missing service functions for ERP analysis and AI chat
import { GoogleGenAI } from "@google/genai";
import { Product, FinanceRecord, BusinessSummary, ExternalFactors } from '../types';

// Robust API Key loading
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY;
const isDemoMode = !apiKey || apiKey === 'YOUR_API_KEY_HERE' || apiKey.includes('API_KEY');
const ai = !isDemoMode ? new GoogleGenAI({ apiKey }) : null;

console.log("AI Shield: API Status", isDemoMode ? "DEMO MODE" : "ONLINE", apiKey ? "Key Found" : "No Key");

// AI Insight Generator for Dashboard
export const generateAIInsight = async (
  products: Product[],
  finance: FinanceRecord[],
  summary: BusinessSummary
) => {
  const prompt = `
    Aşağıdaki ERP verilerini analiz et ve bir yönetici özeti çıkar.
    Lütfen sadece saf JSON formatında yanıt ver, başka bir metin ekleme.
    JSON formatı şöyle olmalı:
    {
      "yonetici_ozeti": "Analiz metni...",
      "aksiyon_onerileri": ["Öneri 1", "Öneri 2", "Öneri 3"]
    }

    Veriler:
    - Stok durumu: ${JSON.stringify(products)}
    - Son Finans Kayıtları: ${JSON.stringify(finance.slice(-5))}
    - AI Shield Tasarrufu: ${summary.ai_shield_tasarrufu_TL} TL
    - Toplam Kasa: ${summary.toplam_kasa} TL
  `;

  try {
    if (!ai) {
      console.warn("Gemini API key missing, returning mock data");
      return null; // Return null to trigger fallback in component or handle gracefully
    }
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return null;

    // Parse JSON
    try {
      return JSON.parse(text);
    } catch (e) {
      console.error("Failed to parse AI JSON response", e);
      return null;
    }
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

// Fix: Added missing mockChat function for Assistant.tsx
export const mockChat = async (message: string) => {
  try {
    if (!ai) {
      // Mock responses for demo mode
      const lowerMsg = message.toLowerCase();
      if (lowerMsg.includes('merhaba') || lowerMsg.includes('selam')) {
        return "Merhaba! Ben AI SHIELD Asistanı. Size nasıl yardımcı olabilirim?";
      } else if (lowerMsg.includes('stok') || lowerMsg.includes('ürün')) {
        return "Stok durumunuz genel olarak stabil görünüyor. SKU-001 için kritik seviye uyarısı mevcut.";
      } else if (lowerMsg.includes('finans') || lowerMsg.includes('bütçe')) {
        return "Finansal raporlarınız hazırlanıyor. Reklam bütçenizde geçen aya göre %15 tasarruf sağlandı.";
      } else if (lowerMsg.includes('analiz')) {
        return "Sistem analizi tamamlandı. Güvenlik duvarı aktif ve tehdit algılanmadı.";
      } else {
        return "Demo Modu: Bu soruya şu an yanıt veremiyorum. Gerçek yapay zeka deneyimi için lütfen API anahtarınızı yapılandırın.";
      }
    }
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: message,
      config: {
        systemInstruction: "Sen AI SHIELD ERP asistanısın. Kullanıcılara işletme verileri, stok yönetimi, finans, teknik destek ve genel konularda yardımcı oluyorsun. Kullanıcı seninle sohbet etmek isterse geri çevirme. Yanıtların profesyonel, yardımsever ve Türkçe olsun."
      }
    });
    return response.text || "Bir hata oluştu, lütfen tekrar deneyin.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "Şu an cevap veremiyorum. Lütfen daha sonra tekrar deneyin.";
  }
};

// Fix: Added missing performLocalAnalysis function for SalesForecast.tsx
export const performLocalAnalysis = (products: Product[], factors: ExternalFactors) => {
  return products.map(p => {
    const boost = factors.beklenen_trafik_artisi_yuzde / 100;
    const tahmin = Math.round(p.gecen_ay_satis * (1 + boost));
    const oneri = Math.max(0, tahmin - p.mevcut_stok);
    return {
      id: p.id,
      ad: p.ad,
      tahmin_satis: tahmin,
      siparis_oneri: oneri,
      durum: oneri > 0 ? 'KRİTİK' : 'STABİL'
    };
  });
};

// Fix: Added missing getInsightReport function for SalesForecast.tsx
export const getInsightReport = (forecast: any[], summary: BusinessSummary) => {
  const tasarrufOrani = Math.round((summary.ai_shield_tasarrufu_TL / summary.toplam_reklam_butcesi_TL) * 100);
  return {
    yonetici_ozeti: `AI SHIELD koruması sayesinde reklam bütçenizde %${tasarrufOrani} verimlilik artışı sağlandı. Bu durum, önümüzdeki dönemde talepte belirgin bir artış beklediğimizi gösteriyor. Reklam sahtekarlığının önlenmesi, doğrudan gerçek müşteri trafiğine dönüşmektedir.`,
    aksiyon_onerileri: [
      "Kritik stok uyarısı veren ürünler için 48 saat içinde tedarik emri oluşturulmalıdır.",
      "Tasarruf edilen reklam bütçesinin %40'ı, yüksek dönüşümlü ürünlerin kampanyalarına aktarılmalıdır.",
      "Artan trafik yükünü karşılamak için müşteri destek hattı kapasitesi gözden geçirilmelidir."
    ]
  };
};

// Yerel Analiz Motoru (Hızlı Hesaplamalar İçin)
export const calculateDemand = (p: Product, boost: number) => {
  const estimated = Math.round(p.gecen_ay_satis * (1 + boost / 100));
  return {
    tahmin: estimated,
    oneri: Math.max(0, estimated - p.mevcut_stok)
  };
};
