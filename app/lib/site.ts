// Tek yerden yönetilen site verileri: iletişim, işler, hizmetler, SSS.
// Kural: sitede fiyat ve müşteri yorumu yok.

export const PHONE_DISPLAY = '0542 812 30 81';
export const PHONE_TEL = '+905428123081';
export const WA_NUMBER = '905428123081';

/** Önceden doldurulmuş mesajla WhatsApp linki. Mesaj, müşterinin hangi butondan geldiğini de gösterir. */
export function waLink(message?: string) {
  const base = `https://wa.me/${WA_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_DEFAULT = waLink('Merhaba, işletmem için web sitesi yaptırmak istiyorum. Bilgi alabilir miyim?');

export type Shot = { src: string; w: number; h: number; alt: string };

export type Work = {
  slug: string;
  name: string;
  what: string;
  summary: string;
  scope: string[];
  sector: string;
  status: 'Yayında' | 'Geliştiriliyor';
  url?: string;
  images: Shot[];
  layout: 'wide' | 'phones';
};

// Kaynak: tracker → projeler. Portfolyoda yayınlananlar + canlı/aktif olup gizli olmayanlar.
export const works: Work[] = [
  {
    slug: 'uskumenzade',
    name: 'Üskümenzade',
    what: 'E-ticaret sitesi ve yönetim paneli',
    summary: 'Geleneksel tariflerle üretilen ürünler için online mağaza: ürün kataloğu, sepet, sipariş takibi ve markanın kendi yönettiği panel. Türkçe ve İngilizce.',
    scope: ['E-ticaret', 'Yönetim paneli', 'Çok dil'],
    sector: 'Gıda',
    status: 'Yayında',
    url: 'https://uskumenzade.com',
    images: [{ src: '/work/uskumenzade.jpg', w: 1600, h: 860, alt: 'Üskümenzade e-ticaret sitesinin ana sayfası' }],
    layout: 'wide',
  },
  {
    slug: 'bold',
    name: 'Bold Performance Studio',
    what: 'Spor stüdyosu yönetim sistemi ve mobil uygulama',
    summary: 'Birebir ders takibi, kredi ve paket yönetimi, taksitli ödeme planı, QR ile giriş ve check-in, eğitmen hak edişleri, gelir-gider. Yönetim web panelinde; üyeler ve eğitmenler iOS / Android uygulamasında.',
    scope: ['Özel yazılım', 'iOS & Android', 'Web paneli'],
    sector: 'Spor',
    status: 'Yayında',
    url: 'https://boldperformance.com.tr',
    images: [
      { src: '/work/fitpanel-1.jpg', w: 600, h: 1217, alt: 'Bold Performance uygulaması: üye ana ekranı' },
      { src: '/work/fitpanel-2.jpg', w: 600, h: 1217, alt: 'Bold Performance uygulaması: paket ve ödeme planı' },
      { src: '/work/fitpanel-3.jpg', w: 600, h: 1217, alt: 'Bold Performance uygulaması: QR okutma' },
    ],
    layout: 'phones',
  },
  {
    slug: 'alikosar',
    name: 'Diyetisyen Ali Koşar',
    what: 'Danışan getiren tanıtım sitesi',
    summary: 'Antalya’daki diyetisyen için SEO içerik sayfaları, blog ve WhatsApp yönlendirmesi. Google’dan gelen ziyaretçiyi doğrudan randevu talebine çeviren yapı.',
    scope: ['Tanıtım sitesi', 'SEO', 'Blog'],
    sector: 'Sağlık',
    status: 'Yayında',
    url: 'https://diyetisyenalikosar.com',
    images: [{ src: '/work/diyetisyenalikosar.jpg', w: 1600, h: 1000, alt: 'Diyetisyen Ali Koşar web sitesi' }],
    layout: 'wide',
  },
  {
    slug: 'longevity',
    name: 'Long-E Vity',
    what: 'Beslenme ve sağlıklı yaşam uygulaması',
    summary: 'Günlük menü, kalori ve makro takibi, ölçümler, diyetisyene soru ve yapay zekâ destekli ön yanıt. Diyetisyen haftalık menüleri ve danışanlarını web panelinden yönetiyor.',
    scope: ['iOS & Android', 'Yönetim paneli', 'Yapay zekâ'],
    sector: 'Sağlık',
    status: 'Geliştiriliyor',
    images: [
      { src: '/work/longevity-1.jpg', w: 600, h: 1304, alt: 'Long-E Vity uygulaması: günün planı ve kalori özeti' },
      { src: '/work/longevity-2.jpg', w: 600, h: 1304, alt: 'Long-E Vity uygulaması: diyetisyene sor' },
      { src: '/work/longevity-panel.jpg', w: 1400, h: 875, alt: 'Long-E Vity diyetisyen paneli: haftalık menü' },
    ],
    layout: 'phones',
  },
];

export const moreWorks = [
  { name: 'Makeup by Gökçe', what: 'Makyaj sanatçısı portfolyosu', url: 'https://makeupbygocke.com', image: '/work/makeupbygocke.jpg' },
  { name: 'BuyShop', what: 'E-ticaret mobil uygulaması', url: 'https://www.buyshop.com.tr/', image: '/work/buyshop.jpg' },
  { name: 'FutureVerde', what: 'Çok dilli kurumsal site', url: 'https://futureverde.com', image: '/work/futureverde.jpg' },
];

export const services = [
  { name: 'Tanıtım sitesi', desc: 'Esnaf ve küçük işletmeler için. Hizmetler, galeri, konum, WhatsApp ve tek tıkla arama.', time: '3–7 iş günü' },
  { name: 'Kurumsal ve katalog sitesi', desc: 'Fabrika, mermer ve ihracat firmaları için ürün kataloğu, çok dil, teklif formu.', time: 'Kapsama göre' },
  { name: 'E-ticaret', desc: 'Ürün, stok ve sipariş yönetimi, online ödeme, kargo bildirimleri.', time: '2–4 hafta' },
  { name: 'Mobil uygulama', desc: 'iOS ve Android, tek kod tabanı. App Store ve Google Play yayını dahil.', time: '4–12 hafta' },
  { name: 'Özel yazılım ve panel', desc: 'Randevu, üyelik, cari, stok gibi işinize özel takip sistemleri.', time: 'Kapsama göre' },
];

export const sectors = [
  'Mermer ve doğal taş', 'Fabrika ve üretim', 'Oto galeri', 'Mimarlık ve inşaat', 'Restoran ve kafe',
  'Güzellik ve kuaför', 'Doktor ve klinik', 'Otel ve turizm', 'Avukat ve mali müşavir', 'Eğitim ve kurs',
  'Spor salonu', 'Tarım ve kooperatif',
];

export const faqs = [
  {
    q: 'Web sitesi ne kadara mal olur?',
    a: "Sayfa sayısına, dil sayısına ve e-ticaret gibi özelliklere göre değişiyor. Kısa bir görüşmede ihtiyacınızı dinleyip net teklif veriyoruz. WhatsApp'tan yazmanız yeterli.",
  },
  {
    q: 'Ne kadar sürede yayında olur?',
    a: 'Tanıtım siteleri genelde 3–7 iş günü, e-ticaret 2–4 hafta, mobil uygulamalar 4–12 hafta. Takvimi ilk görüşmede birlikte netleştiriyoruz.',
  },
  {
    q: 'Bucak dışındayım, çalışabilir miyiz?',
    a: "Evet. Bucak ve Burdur'da yüz yüze, Antalya, Isparta ve Türkiye'nin geri kalanında WhatsApp ve görüntülü görüşmeyle çalışıyoruz.",
  },
  {
    q: 'Hazır demolardan birini seçersem ne olur?',
    a: 'Seçtiğiniz demoyu kendi logonuz, renkleriniz, fotoğraflarınız ve metinlerinizle işletmenize uyarlıyoruz. İsterseniz sıfırdan tasarım da yapıyoruz.',
  },
  {
    q: 'Mermer, fabrika veya ihracat firması için site yapıyor musunuz?',
    a: 'Evet. Ürün kataloğu, çok dilli ihracat sitesi ve B2B teklif formları hazırlıyoruz.',
  },
];

export const steps = [
  { title: 'Görüşme', desc: 'İşinizi, müşterinizi ve ne istediğinizi konuşuruz. Teklif ve takvim veririz.' },
  { title: 'Tasarım', desc: 'Bir demodan ya da sıfırdan, markanıza uygun ilk tasarımı gösteririz.' },
  { title: 'Düzeltme', desc: 'Metin, renk ve görselleri sizin geri bildiriminizle son haline getiririz.' },
  { title: 'Yayın', desc: 'Site yayına girer, Google’a tanıtılır, WhatsApp ve harita bağlantıları çalışır.' },
];
