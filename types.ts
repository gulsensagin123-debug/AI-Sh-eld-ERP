
export interface Product {
  id: string;
  ad: string;
  mevcut_stok: number;
  kritik_esik: number;
  gecen_ay_satis: number;
  birim_maliyet: number;
  satis_fiyati: number;
}

export interface FinanceRecord {
  id: string;
  tarih: string;
  miktar: number;
  tip: 'GELİR' | 'GİDER';
  kategori: string;
  aciklama: string;
}

export interface BusinessSummary {
  tarih: string;
  ai_shield_tasarrufu_TL: number;
  toplam_reklam_butcesi_TL: number;
  toplam_kasa: number;
}

export interface ExternalFactors {
  beklenen_trafik_artisi_yuzde: number;
  pazar_trendi: 'Yukarı' | 'Aşağı' | 'Sabit';
}

export enum AppSection {
  DASHBOARD = 'DASHBOARD',
  INVENTORY = 'INVENTORY',
  FINANCE = 'FINANCE',
  FORECAST = 'FORECAST',
  ASSISTANT = 'ASSISTANT',
  SUPPORT = 'SUPPORT',
  ABOUT = 'ABOUT',
  SETTINGS = 'SETTINGS'
}
