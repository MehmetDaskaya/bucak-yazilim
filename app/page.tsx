'use client';

import React, { useState, useMemo } from 'react';
import Script from 'next/script';
import projectsData from '../public/projects.json';

// ─── Schemas ─────────────────────────────────────────────────────────────────
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "Bucak'ta web sitesi yaptırabilir miyim?", acceptedAnswer: { '@type': 'Answer', text: "Evet, Bucak Yazılım Bucak merkezli bir web tasarım firmasıdır. Mermercilerden fabrikalara, marketlerden kuaförlere Bucak'taki her sektördeki işletmeye uygun fiyatlı ve hızlı web siteleri yapıyoruz." } },
    { '@type': 'Question', name: "Burdur'da uygun fiyatlı web sitesi nerede yaptırılır?", acceptedAnswer: { '@type': 'Answer', text: "Bucak Yazılım olarak Burdur il genelinde tüm işletmelere uygun fiyatlı web sitesi çözümleri sunuyoruz. Kurumsal tanıtım siteleri 5.000 TL'den, e-ticaret siteleri 10.000 TL'den başlamaktadır." } },
    { '@type': 'Question', name: "Antalya'da web sitesi veya e-ticaret sitesi yaptırabilir miyim?", acceptedAnswer: { '@type': 'Answer', text: "Evet, Bucak Yazılım Antalya ve çevresindeki tüm işletmelere uzaktan profesyonel web sitesi ve e-ticaret çözümleri sunmaktadır." } },
    { '@type': 'Question', name: 'Mermer veya taş firması için web sitesi yapıyor musunuz?', acceptedAnswer: { '@type': 'Answer', text: "Evet, Bucak ve Burdur bölgesindeki mermer ve doğal taş firmalarına özel ürün kataloğu, B2B e-ticaret ve ihracat siteleri hazırlıyoruz." } },
    { '@type': 'Question', name: 'Araba galerisi için web sitesi yapıyor musunuz?', acceptedAnswer: { '@type': 'Answer', text: "Evet, araç listeleme, filtreleme ve WhatsApp satış entegrasyonu olan galeri siteleri yapıyoruz." } },
    { '@type': 'Question', name: 'Web sitesi ne kadar sürede hazır olur?', acceptedAnswer: { '@type': 'Answer', text: 'Basit tanıtım siteleri 3-7 iş günü, e-ticaret siteleri 2-4 hafta, mobil uygulamalar 4-12 hafta sürmektedir.' } },
    { '@type': 'Question', name: 'Ucuz veya uygun fiyatlı web sitesi yapıyor musunuz?', acceptedAnswer: { '@type': 'Answer', text: "Evet, küçük işletmeler ve esnaflar için bütçe dostu paketler sunuyoruz. Bucak ve Burdur'daki yerel işletmelere özel indirimli paketlerimiz mevcuttur." } },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Web Tasarım ve Yazılım Geliştirme',
  provider: { '@type': 'Organization', name: 'Bucak Yazılım', url: 'https://bucakyazilim.com' },
  areaServed: [
    { '@type': 'City', name: 'Bucak' }, { '@type': 'City', name: 'Burdur' },
    { '@type': 'City', name: 'Antalya' }, { '@type': 'City', name: 'Isparta' },
    { '@type': 'Country', name: 'TR' },
  ],
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface Project {
  id: string;
  name: string;
  description: string;
  category?: string;
  thumbnail: string | null;
  url: string;
}

// ─── Design tokens (site-110 language adapted for web agency) ─────────────────
// bg: #0A0A0A / #18181B / #27272A
// accent: #FACC15 (yellow) — distinctive & premium
// muted: #52525B / #A1A1AA
// border: #3F3F46

export default function Home() {
  const projects: Project[] = projectsData as Project[];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    projects.forEach(p => { if (p.category) cats.add(p.category); });
    let sortedCats = Array.from(cats).sort();
    if (sortedCats.includes('Diğer')) {
      sortedCats = sortedCats.filter(c => c !== 'Diğer');
      sortedCats.push('Diğer');
    }
    return ['Tümü', ...sortedCats];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      if (selectedCategory !== 'Tümü' && project.category !== selectedCategory) return false;
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        if (!project.name?.toLowerCase().includes(query) &&
            !project.description?.toLowerCase().includes(query) &&
            !project.category?.toLowerCase().includes(query)) return false;
      }
      return true;
    });
  }, [projects, searchQuery, selectedCategory]);

  const liveProjects = [
    { name: 'Diyetisyen Ali Koşar', url: 'https://diyetisyenalikosar.com', image: '/live/diyetisyenalikosar.jpg', tag: 'Sağlık' },
    { name: 'Üskümenzade', url: 'https://uskumenzade.com', image: '/live/uskumenzade.png', tag: 'E-Ticaret' },
    { name: 'Makeup By Gökçe', url: 'https://makeupbygocke.com', image: '/live/makeupbygocke.jpg', tag: 'Güzellik' },
    { name: 'Future Verde', url: 'https://futureverde.com', image: '/live/futureverde.jpg', tag: 'Sürdürülebilirlik' },
    { name: 'BuyShop', url: 'https://www.buyshop.com.tr/', image: '/live/buyshop.jpg', tag: 'Alışveriş' },
  ];

  const services = [
    { num: '01', title: 'Kurumsal Web Sitesi', desc: 'Markanıza özel, Google\'da üst sıra hedefleyen, dönüşüm odaklı Next.js web siteleri. 3-7 iş günü teslimat.', kw: 'Bucak / Burdur / Antalya' },
    { num: '02', title: 'E-Ticaret Sitesi', desc: 'Ödeme entegrasyonu, stok yönetimi ve mobil uyumlu alışveriş deneyimi. Shopify veya özel Next.js çözümler.', kw: 'Tüm Türkiye' },
    { num: '03', title: 'Mobil Uygulama', desc: 'iOS ve Android için React Native ile tek kod tabanından iki platforma. App Store ve Google Play yayın desteği.', kw: 'iOS + Android' },
    { num: '04', title: 'AI Entegrasyonu', desc: 'GPT, Claude veya Gemini API ile akıllı chatbot, otomatik içerik üretimi ve iş süreçleri otomasyonu.', kw: 'Yapay Zeka Desteği' },
  ];

  const sectors = [
    { icon: '🏗️', title: 'Mermerciler', desc: 'Ürün kataloğu, B2B e-ticaret, ihracat odaklı çok dilli siteler.' },
    { icon: '🏭', title: 'Fabrikalar', desc: 'Kurumsal tanıtım, ürün kataloğu, uluslararası siteleri.' },
    { icon: '🏛️', title: 'Mimarlar', desc: 'Proje portföyü, görsel galeri, premium portfolyo siteleri.' },
    { icon: '🚗', title: 'Oto Galeriler', desc: 'Araç listeleme, filtreleme, WhatsApp satış entegrasyonu.' },
    { icon: '🍽️', title: 'Restoranlar', desc: 'Online menü, rezervasyon formu, Google Haritalar entegrasyonu.' },
    { icon: '💆', title: 'Güzellik & Kuaför', desc: 'Randevu sistemi, hizmet galerisi, online rezervasyon.' },
    { icon: '🏥', title: 'Doktorlar & Klinikler', desc: 'Hasta randevu, doktor profili, hizmet sayfaları.' },
    { icon: '🏨', title: 'Otel & Turizm', desc: 'Online rezervasyon, oda tanıtımı, çok dil desteği.' },
    { icon: '⚖️', title: 'Avukatlar', desc: 'Hukuk bürosu için profesyonel kurumsal web siteleri.' },
    { icon: '🏠', title: 'Emlak & İnşaat', desc: 'Proje tanıtımı, daire listeleme, iletişim formları.' },
    { icon: '🎓', title: 'Eğitim', desc: 'Okul, kurs ve dershane için kurumsal siteler.' },
    { icon: '🌾', title: 'Tarım & Üretim', desc: 'Çiftlik, kooperatif için ürün tanıtım ve satış siteleri.' },
  ];

  const faqs = [
    { q: "Bucak'ta web sitesi yaptırabilir miyim?", a: "Evet! Bucak Yazılım Bucak'ın tam kalbindedir. Mermercilerden fabrikalara, marketlerden kuaförlere Bucak'taki her sektördeki işletmeye uygun fiyatlı ve hızlı web siteleri yapıyoruz." },
    { q: "Burdur'da uygun fiyatlı web sitesi nerede yaptırılır?", a: "Bucak Yazılım'da. Burdur il genelinde kurumsal tanıtım siteleri 5.000 TL'den, e-ticaret siteleri 10.000 TL'den başlıyor. Ücretsiz teklif için WhatsApp'tan yazın." },
    { q: "Mermer veya taş firması için web sitesi yapıyor musunuz?", a: "Evet. Bucak ve Burdur'daki mermer, granit ve doğal taş firmalarına özel ürün kataloğu, B2B e-ticaret ve çok dilli ihracat siteleri yapıyoruz." },
    { q: "Oto galeri veya araba galerisi için web sitesi yapıyor musunuz?", a: "Evet. Araç listeleme, marka/model/fiyat filtresi ve WhatsApp satış entegrasyonu olan galeri siteleri yapıyoruz." },
    { q: "Antalya'da web sitesi yapıyor musunuz?", a: "Evet, Antalya'nın turizm, otel, restoran ve ticaret işletmelerine uzaktan profesyonel web sitesi ve e-ticaret çözümleri sunuyoruz." },
    { q: 'Web sitesi ne kadar sürede hazır olur?', a: 'Tanıtım ve kurumsal web siteleri 3-7 iş günü, e-ticaret siteleri 2-4 hafta, mobil uygulamalar 4-12 hafta. Yapay zeka araçları sayesinde rakiplerimizden çok daha hızlı teslim ediyoruz.' },
    { q: 'Ucuz veya uygun fiyatlı web sitesi yapıyor musunuz?', a: "Evet. Küçük işletmeler ve esnaflar için bütçe dostu paketler sunuyoruz. Bucak ve Burdur'daki yerel işletmelere özel indirimli paketlerimiz var." },
    { q: 'Yapay zeka destekli web sitesi ne demek?', a: 'ChatGPT, Claude veya Gemini gibi AI modelleri entegre edilerek akıllı chatbot, otomatik içerik üretimi ve otomasyon özellikleri içeren modern web uygulamalarıdır. Bu teknolojiyi aktif kullanıyoruz.' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FFFFFF] selection:bg-[#FACC15] selection:text-[#0A0A0A]">
      {/* JSON-LD Schemas */}
      <Script id="schema-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} strategy="beforeInteractive" />
      <Script id="schema-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} strategy="beforeInteractive" />

      {/* ── NAVBAR ───────────────────────────────────────────────────────────── */}
      <nav role="navigation" aria-label="Ana navigasyon" className="fixed w-full z-50 bg-[#0A0A0A]/90 backdrop-blur-lg border-b border-[#3F3F46]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="/" aria-label="Bucak Yazılım Ana Sayfa" className="flex items-center gap-3 group">
              <div className="w-10 h-10 border-2 border-[#FACC15] flex items-center justify-center relative overflow-hidden">
                <span className="text-xl font-black text-[#FFFFFF] z-10 group-hover:text-[#FACC15] transition-colors">B</span>
                <div className="absolute inset-0 bg-[#FACC15] transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" aria-hidden="true" />
              </div>
              <div className="flex flex-col uppercase tracking-[0.15em]">
                <span className="text-lg font-black text-[#FFFFFF] leading-none">Bucak <span className="text-[#FACC15]">Yazılım</span></span>
                <span className="text-[9px] text-[#52525B] font-bold mt-0.5 tracking-[0.25em]">Web Tasarım Stüdyosu</span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10 text-xs tracking-widest uppercase font-semibold text-[#52525B]">
              {[
                { href: '/', label: 'Ana Sayfa' },
                { href: '#sektorler', label: 'Sektörler' },
                { href: '#projeler', label: 'Şablonlar' },
                { href: '#sss', label: 'SSS' },
              ].map(({ href, label }) => (
                <a key={href} href={href} className="hover:text-[#FFFFFF] transition-colors relative group">
                  {label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#FACC15] group-hover:w-full transition-all duration-300" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-6">
              <a href="tel:+905428123081" className="text-xs text-[#A1A1AA] font-mono hover:text-[#FACC15] transition-colors">
                +90 542 812 30 81
              </a>
              <a
                href="https://wa.me/905428123081"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp ile teklif al"
                className="bg-[#FACC15] text-[#0A0A0A] px-6 py-2.5 text-xs font-black uppercase tracking-wider hover:bg-[#FFFFFF] transition-colors duration-300"
              >
                Teklif Al
              </a>
            </div>

            {/* Mobile CTA */}
            <a href="https://wa.me/905428123081" target="_blank" rel="noreferrer noopener" className="md:hidden bg-[#FACC15] text-[#0A0A0A] px-4 py-2 text-xs font-black uppercase tracking-wider">
              Teklif Al
            </a>
          </div>
        </div>
      </nav>

      {/* ── YAKINDA / COMING SOON — DETECTIVE CASE ───────────────────────────── */}
      <section
        id="yakinda"
        aria-labelledby="yakinda-baslik"
        className="pt-28 pb-10 bg-[#0A0A0A] border-b border-[#3F3F46]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden border border-[#FACC15]/40 bg-gradient-to-br from-[#18181B] to-[#0A0A0A] p-8 md:p-12">
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-[#FACC15]/10 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* App icon */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-[22%] overflow-hidden border border-[#3F3F46] shadow-[0_0_40px_rgba(250,204,21,0.15)]">
                  <img
                    src="/detective-case-icon.png"
                    alt="Detective Case mobil oyun uygulaması simgesi"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1 text-center md:text-left">
                <span className="inline-flex items-center gap-2 text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4">
                  <span className="w-2 h-2 bg-[#FACC15] rounded-full animate-pulse" aria-hidden="true" />
                  Yakında
                </span>
                <h2 id="yakinda-baslik" className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
                  Detective <span className="text-[#FACC15]">Case</span>
                </h2>
                <p className="text-[#A1A1AA] font-light leading-relaxed max-w-xl mb-2 mx-auto md:mx-0">
                  Kendi geliştirdiğimiz dedektiflik oyunu. Delilleri UV ışığı, parmak izi tozu ve büyüteçle incele,
                  ipuçlarını birleştir ve katili kendin bul.
                </p>
                <p className="text-[#52525B] text-sm font-mono uppercase tracking-widest">
                  Çok yakında App Store&apos;da
                </p>
              </div>

              {/* Badge */}
              <div className="flex-shrink-0 hidden lg:block">
                <span className="border border-[#3F3F46] text-[#52525B] text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2">
                  iOS &amp; Android
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <header role="banner" className="min-h-screen bg-[#0A0A0A] flex items-center relative overflow-hidden border-b border-[#3F3F46]/30">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true"
          style={{ backgroundImage: 'linear-gradient(#FACC15 1px, transparent 1px), linear-gradient(90deg, #FACC15 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* Glow */}
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#FACC15]/5 rounded-full blur-[150px] pointer-events-none" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div className="border-l-4 border-[#FACC15] pl-8 py-2">
              <span className="block text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-6">
                01 // Bucak, Burdur, Antalya & Türkiye
              </span>
              <h1 className="text-5xl md:text-7xl font-black text-[#FFFFFF] mb-8 leading-[1.05] uppercase tracking-tighter">
                Her İşletmeye<br />
                <span className="text-[#FACC15]">Web Sitesi</span>
              </h1>
              <p className="text-lg text-[#52525B] mb-10 max-w-xl font-light leading-relaxed">
                <strong className="text-[#A1A1AA] font-normal">Mermercilerden fabrikalara, mimarlardan oto galerilere</strong> — Bucak Yazılım olarak her sektörden işletmeye uygun fiyatlı, hızlı ve modern web siteleri yapıyoruz.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/905428123081"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="WhatsApp'tan fiyat teklifi al"
                  className="group bg-[#FACC15] text-[#0A0A0A] px-10 py-5 text-xs font-black uppercase tracking-widest hover:bg-[#FFFFFF] transition-colors duration-300 text-center flex items-center justify-center gap-3"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Ücretsiz Teklif Al
                </a>
                <a href="#projeler" className="border border-[#3F3F46] text-[#FFFFFF] px-10 py-5 text-xs font-bold uppercase tracking-widest hover:border-[#FACC15] hover:text-[#FACC15] transition-colors group flex items-center justify-center gap-4">
                  Şablonları Gör
                  <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
              </div>
            </div>

            {/* Right: Stats */}
            <div className="grid grid-cols-2 gap-1">
              {[
                { num: '169+', label: 'Hazır Şablon', sub: 'Farklı sektörler için' },
                { num: '5', label: 'Canlı Proje', sub: 'Aktif müşteri siteleri' },
                { num: '3-7', label: 'İş Günü', sub: 'Kurumsal site teslimatı' },
                { num: '3+', label: 'Yıl Deneyim', sub: 'Web tasarım & yazılım' },
              ].map((stat, i) => (
                <div key={i} className="bg-[#18181B] border border-[#3F3F46]/40 p-8 group hover:bg-[#FACC15] hover:border-[#FACC15] transition-all duration-500 cursor-default">
                  <span className="block text-4xl font-black text-[#FACC15] group-hover:text-[#0A0A0A] transition-colors mb-2 leading-none">{stat.num}</span>
                  <span className="block text-sm font-bold uppercase tracking-wider text-[#FFFFFF] group-hover:text-[#0A0A0A] transition-colors mb-1">{stat.label}</span>
                  <span className="block text-xs text-[#52525B] group-hover:text-[#0A0A0A]/60 transition-colors font-light">{stat.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── LIVE PROJECTS ────────────────────────────────────────────────────── */}
      <section id="canli-projeler" aria-labelledby="canli-baslik" className="py-32 bg-[#18181B] border-b border-[#3F3F46]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4 block">02 // Referanslar</span>
              <h2 id="canli-baslik" className="text-4xl md:text-5xl font-black uppercase tracking-tight">Canlı Projeler</h2>
            </div>
            <p className="text-[#52525B] max-w-sm font-light text-sm leading-relaxed">Halihazırda yayında olan ve müşterilerimiz için başarıyla tamamladığımız projelerden bazıları.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {liveProjects.map((site, idx) => (
              <article
                key={idx}
                onClick={() => window.open(site.url, '_blank')}
                className="group cursor-pointer bg-[#0A0A0A] border border-[#3F3F46]/40 overflow-hidden hover:border-[#FACC15] transition-all duration-500"
                aria-label={`${site.name} - canlı proje`}
              >
                <div className="aspect-video relative overflow-hidden bg-[#27272A]">
                  <img
                    src={site.image}
                    alt={`${site.name} web sitesi`}
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" aria-hidden="true" />
                  <span className="absolute top-4 left-4 bg-[#FACC15] text-[#0A0A0A] text-[10px] font-black uppercase tracking-widest px-2 py-1">{site.tag}</span>
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#FFFFFF] group-hover:text-[#FACC15] transition-colors uppercase tracking-tight">{site.name}</h3>
                    <p className="text-[#52525B] text-xs font-mono mt-1">{site.url.replace('https://', '')}</p>
                  </div>
                  <svg className="w-5 h-5 text-[#3F3F46] group-hover:text-[#FACC15] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────────── */}
      <section id="hizmetler" aria-labelledby="hizmetler-baslik" className="py-32 bg-[#0A0A0A] border-b border-[#3F3F46]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4 block">03 // Ne Yapıyoruz</span>
              <h2 id="hizmetler-baslik" className="text-4xl md:text-5xl font-black uppercase tracking-tight">Hizmetlerimiz</h2>
            </div>
            <a href="https://wa.me/905428123081" target="_blank" rel="noreferrer noopener" className="text-xs text-[#52525B] font-bold uppercase tracking-widest hover:text-[#FACC15] transition-colors border-b border-[#3F3F46] pb-1">
              Fiyat Teklifi Al →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
            {services.map((service) => (
              <div key={service.num} className="bg-[#18181B] p-10 group hover:bg-[#FACC15] transition-colors duration-500 cursor-default border border-[#3F3F46]/30 hover:border-[#FACC15]">
                <span className="block text-[#FACC15] group-hover:text-[#0A0A0A] font-mono text-xs tracking-[0.3em] uppercase mb-6 transition-colors">{service.num}</span>
                <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-[#0A0A0A] transition-colors">{service.title}</h3>
                <p className="text-[#52525B] font-light leading-relaxed text-sm group-hover:text-[#0A0A0A]/70 transition-colors mb-6">{service.desc}</p>
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#3F3F46] group-hover:text-[#0A0A0A]/50 transition-colors">{service.kw}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEKTÖRLER ────────────────────────────────────────────────────────── */}
      <section id="sektorler" aria-labelledby="sektorler-baslik" className="py-32 bg-[#18181B] border-b border-[#3F3F46]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4 block">04 // Hangi Sektördesiniz</span>
            <h2 id="sektorler-baslik" className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">Sektörünüze Özel</h2>
            <p className="text-[#52525B] font-light max-w-2xl leading-relaxed">
              Her sektörün ihtiyacı farklıdır. Mermercilerden oto galerilere, mimarlardan restoranlara — işinize özel dijital çözümler üretiyoruz.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
            {sectors.map((sector, i) => (
              <article
                key={i}
                className="bg-[#0A0A0A] border border-[#3F3F46]/30 p-6 group hover:bg-[#FACC15] hover:border-[#FACC15] transition-all duration-500 cursor-default"
                aria-label={`${sector.title} web sitesi`}
              >
                <div className="text-2xl mb-4 group-hover:scale-110 transition-transform inline-block" aria-hidden="true">{sector.icon}</div>
                <h3 className="text-sm font-black uppercase tracking-tight mb-3 group-hover:text-[#0A0A0A] transition-colors">{sector.title}</h3>
                <p className="text-[#52525B] text-xs leading-relaxed font-light group-hover:text-[#0A0A0A]/70 transition-colors">{sector.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="https://wa.me/905428123081"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-4 border border-[#FACC15] text-[#FACC15] px-10 py-5 text-xs font-black uppercase tracking-widest hover:bg-[#FACC15] hover:text-[#0A0A0A] transition-all duration-300 group"
            >
              Sektörünüze Özel Fiyat Alın
              <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── GALLERY ──────────────────────────────────────────────────────────── */}
      <section id="projeler" aria-labelledby="galeri-baslik" className="py-32 bg-[#0A0A0A] border-b border-[#3F3F46]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4 block">05 // Şablonlar</span>
              <h2 id="galeri-baslik" className="text-4xl md:text-5xl font-black uppercase tracking-tight">Proje Galerisi</h2>
            </div>
            <p className="text-[#52525B] text-sm font-mono">{filteredProjects.length} şablon listeleniyor</p>
          </div>

          {/* Search */}
          <div className="mb-10 space-y-6">
            <div className="relative max-w-xl">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#52525B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input
                type="text"
                placeholder="Şablon ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#18181B] border border-[#3F3F46] pl-12 pr-4 py-4 text-[#FFFFFF] text-sm focus:outline-none focus:border-[#FACC15] transition-colors font-mono placeholder:text-[#52525B]"
                aria-label="Şablon arama"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#FACC15] text-[#0A0A0A] border-[#FACC15]'
                      : 'bg-transparent text-[#52525B] border-[#3F3F46] hover:text-[#FFFFFF] hover:border-[#52525B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center py-32 border border-[#3F3F46] bg-[#18181B]">
              <p className="text-[#52525B] text-sm mb-4 uppercase tracking-widest font-mono">Aramanıza uygun şablon bulunamadı.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('Tümü'); }} className="text-[#FACC15] text-xs font-bold uppercase tracking-widest hover:text-[#FFFFFF] transition-colors">
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              {filteredProjects.map((project, idx) => (
                <article key={idx} className="group bg-[#18181B] border border-[#3F3F46]/40 overflow-hidden hover:border-[#FACC15] transition-all duration-500">
                  <div className="aspect-video relative overflow-hidden bg-[#27272A]">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={`${project.name} web sitesi şablonu`}
                        className="w-full h-full object-cover object-top grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#3F3F46] font-mono text-xs uppercase tracking-widest">Önizleme Yok</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent opacity-70" aria-hidden="true" />
                    {project.category && (
                      <span className="absolute top-4 left-4 bg-[#FACC15] text-[#0A0A0A] text-[10px] font-black uppercase tracking-widest px-2 py-0.5">
                        {project.category}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-base font-black uppercase tracking-tight text-[#FFFFFF] mb-2 group-hover:text-[#FACC15] transition-colors">{project.name}</h3>
                    <p className="text-[#52525B] text-xs font-light leading-relaxed line-clamp-2 mb-6">{project.description}</p>
                    <div className="flex gap-2">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 border border-[#3F3F46] text-[#A1A1AA] text-xs font-bold uppercase tracking-wider text-center hover:border-[#FACC15] hover:text-[#FACC15] transition-colors"
                      >
                        Demoyu Gör
                      </a>
                      <a
                        href="https://wa.me/905428123081"
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 bg-[#FACC15] text-[#0A0A0A] text-xs font-black uppercase tracking-wider text-center hover:bg-[#FFFFFF] transition-colors"
                      >
                        Bunu İstiyorum
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── BÖLGELER ─────────────────────────────────────────────────────────── */}
      <section id="bolgeler" aria-labelledby="bolgeler-baslik" className="py-32 bg-[#18181B] border-b border-[#3F3F46]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4 block">06 // Hizmet Bölgeleri</span>
            <h2 id="bolgeler-baslik" className="text-4xl md:text-5xl font-black uppercase tracking-tight">Nereye Hizmet Veriyoruz</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {[
              { city: 'Bucak', region: 'Burdur — Merkez', flag: '📍', badge: 'Yerel', desc: "Bucak'ta web sitesi, e-ticaret ve mobil uygulama. Ucuz ve hızlı.", tags: ['Ucuz web sitesi', 'Tanıtım sitesi', 'E-ticaret'] },
              { city: 'Burdur', region: 'İl Merkezi', flag: '🏙️', badge: 'Bölge', desc: "Burdur'un mermer, tarım ve turizm sektörlerine özel dijital çözümler.", tags: ['Uygun fiyatlı', 'Hızlı teslimat', 'SEO dostu'] },
              { city: 'Antalya', region: 'Turizm Merkezi', flag: '🌊', badge: 'Yakın', desc: "Otel, restoran ve ticaret işletmelerine hızlı ve premium web siteleri.", tags: ['Otel sitesi', 'Restoran sitesi', 'Çok dil'] },
              { city: 'Isparta', region: 'Bölge', flag: '🌹', badge: 'Bölge', desc: "Gül, tarım, eğitim ve ticaret işletmelerine web tasarım hizmetleri.", tags: ['Kurumsal site', 'Tanıtım', 'E-ticaret'] },
              { city: 'Türkiye Geneli', region: 'Uzaktan Hizmet', flag: '🇹🇷', badge: 'Tüm TR', desc: "İstanbul, Ankara, İzmir dahil tüm Türkiye'ye uzaktan hizmet.", tags: ['İstanbul', 'Ankara', 'İzmir'] },
              { city: 'Uluslararası', region: 'Global', flag: '🌍', badge: 'Export', desc: "Yurt dışına açılmak isteyen Türk firmaları için çok dilli siteler.", tags: ['TR/EN/DE', 'İhracat sitesi'] },
            ].map((loc, i) => (
              <article key={i} className="bg-[#0A0A0A] border border-[#3F3F46]/40 p-6 hover:border-[#FACC15] transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" aria-hidden="true">{loc.flag}</span>
                    <div>
                      <h3 className="text-white font-black text-lg uppercase tracking-tight leading-none group-hover:text-[#FACC15] transition-colors">{loc.city}</h3>
                      <p className="text-[#52525B] text-xs font-mono mt-0.5">{loc.region}</p>
                    </div>
                  </div>
                  <span className="border border-[#3F3F46] text-[#52525B] text-[10px] font-black uppercase tracking-widest px-2 py-0.5">{loc.badge}</span>
                </div>
                <p className="text-[#A1A1AA] text-sm font-light leading-relaxed mb-4">{loc.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {loc.tags.map((tag, j) => (
                    <span key={j} className="px-2 py-0.5 border border-[#3F3F46]/50 text-[#52525B] text-[10px] font-mono uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SSS / FAQ ────────────────────────────────────────────────────────── */}
      <section id="sss" aria-labelledby="sss-baslik" className="py-32 bg-[#0A0A0A] border-b border-[#3F3F46]/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4 block">07 // SSS</span>
            <h2 id="sss-baslik" className="text-4xl md:text-5xl font-black uppercase tracking-tight">Sıkça Sorulan Sorular</h2>
          </div>

          <div className="space-y-1">
            {faqs.map((item, i) => (
              <div key={i} className={`border transition-colors ${openFaq === i ? 'border-[#FACC15] bg-[#18181B]' : 'border-[#3F3F46]/40 bg-[#18181B]'}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left group"
                  aria-expanded={openFaq === i}
                >
                  <span className="text-[#FFFFFF] font-bold text-sm uppercase tracking-tight group-hover:text-[#FACC15] transition-colors">{item.q}</span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 ml-4 text-[#52525B] transition-all ${openFaq === i ? 'rotate-45 text-[#FACC15]' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 border-t border-[#3F3F46]/30 pt-4">
                    <p className="text-[#A1A1AA] text-sm font-light leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────────── */}
      <section id="iletisim" aria-labelledby="iletisim-baslik" className="py-32 bg-[#18181B] border-b border-[#3F3F46]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-8 block">08 // İletişim</span>
          <h2 id="iletisim-baslik" className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-8">
            Projenizi<br />Başlatalım
          </h2>
          <p className="text-[#52525B] font-light text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Beğendiğiniz şablonu işletmenize özel olarak uyarlayabiliriz veya yepyeni bir tasarım oluşturabiliriz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/905428123081"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp'tan mesaj gönder"
              className="group inline-flex items-center justify-center gap-3 bg-[#FACC15] text-[#0A0A0A] px-12 py-6 text-sm font-black uppercase tracking-widest hover:bg-[#FFFFFF] transition-colors duration-300"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp&apos;tan Mesaj Gönder
            </a>
            <a
              href="tel:+905428123081"
              className="inline-flex items-center justify-center border border-[#3F3F46] text-[#FFFFFF] px-12 py-6 text-sm font-mono uppercase tracking-widest hover:border-[#FACC15] hover:text-[#FACC15] transition-colors"
            >
              +90 542 812 30 81
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer role="contentinfo" className="bg-[#0A0A0A] pt-20 pb-10 border-t border-[#3F3F46]/30" itemScope itemType="https://schema.org/Organization">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 border-2 border-[#FACC15] flex items-center justify-center">
                  <span className="text-sm font-black text-[#FACC15]">B</span>
                </div>
                <span className="text-lg font-black uppercase tracking-[0.15em] text-[#FFFFFF]" itemProp="name">
                  Bucak <span className="text-[#FACC15]">Yazılım</span>
                </span>
              </div>
              <p className="text-[#52525B] text-sm font-light leading-relaxed max-w-sm mb-6">
                Bucak, Burdur, Antalya ve tüm Türkiye'deki işletmelere yapay zeka destekli, uygun fiyatlı ve hızlı web siteleri.
              </p>
              <address className="not-italic text-[#52525B] text-xs font-mono" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <span itemProp="addressLocality">Bucak</span>, <span itemProp="addressRegion">Burdur</span>, <span itemProp="addressCountry">Türkiye</span>
              </address>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-[#FFFFFF] font-black uppercase tracking-widest text-xs mb-6 font-mono">Keşfet</h4>
              <ul className="space-y-4 text-sm text-[#52525B]">
                {[['/', 'Ana Sayfa'], ['#hizmetler', 'Hizmetler'], ['#sektorler', 'Sektörler'], ['#projeler', 'Şablonlar'], ['#sss', 'SSS']].map(([href, label]) => (
                  <li key={href}><a href={href} className="hover:text-[#FACC15] transition-colors uppercase tracking-wider text-xs font-bold">{label}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[#FFFFFF] font-black uppercase tracking-widest text-xs mb-6 font-mono">İletişim</h4>
              <ul className="space-y-4 text-sm text-[#52525B] font-mono">
                <li><a href="tel:+905428123081" itemProp="telephone" className="hover:text-[#FFFFFF] transition-colors">+90 542 812 30 81</a></li>
                <li><a href="https://wa.me/905428123081" target="_blank" rel="noreferrer" className="hover:text-[#FACC15] transition-colors">WhatsApp</a></li>
                <li><a href="/privacy" className="hover:text-[#FACC15] transition-colors uppercase tracking-wider text-[10px] font-bold">Gizlilik Politikası</a></li>
                <li><a href="/terms" className="hover:text-[#FACC15] transition-colors uppercase tracking-wider text-[10px] font-bold">Kullanım Koşulları</a></li>
                <li><a href="/llms.txt" className="hover:text-[#FACC15] transition-colors text-[10px]">llms.txt</a></li>
                <li><a href="/sitemap.xml" className="hover:text-[#FACC15] transition-colors text-[10px]">Sitemap</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#3F3F46]/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[#3F3F46]">
            <p>&copy; {new Date().getFullYear()} Bucak Yazılım. Tüm hakları saklıdır.</p>
            <div className="flex items-center gap-4 uppercase tracking-widest">
              <a href="/privacy" className="hover:text-[#FACC15] transition-colors">Gizlilik</a>
              <span aria-hidden="true">·</span>
              <a href="/terms" className="hover:text-[#FACC15] transition-colors">Koşullar</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/905428123081"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="WhatsApp ile iletişime geç"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white w-14 h-14 shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform z-50 flex items-center justify-center border border-white/20"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.031 0C5.385 0 .012 5.372.012 12.017c0 2.128.555 4.198 1.611 6.02L0 24l6.113-1.603c1.761.966 3.766 1.474 5.918 1.474 6.645 0 12.016-5.372 12.016-12.017S18.676 0 12.031 0zm-.018 21.849c-1.802 0-3.564-.486-5.111-1.405l-.367-.217-3.799.996.996-3.704-.239-.38C2.518 15.42 2.01 13.738 2.01 12.017c0-5.525 4.5-10.024 10.023-10.024 5.523 0 10.023 4.5 10.023 10.024 0 5.524-4.5 10.024-10.023 10.024zm5.513-7.531c-.302-.151-1.791-.885-2.068-.987-.277-.101-.48-.151-.681.151-.202.302-.78 1.011-.955 1.214-.176.202-.353.227-.655.076-1.411-.708-2.585-1.545-3.541-2.923-.205-.296.066-.372.336-.913.084-.168.042-.315-.034-.467-.076-.152-.681-1.644-.933-2.253-.244-.59-.492-.51-.681-.519-.176-.008-.378-.01-.58-.01a1.109 1.109 0 00-.806.378c-.277.302-1.058 1.033-1.058 2.519s1.084 2.923 1.235 3.125c.151.202 2.126 3.245 5.15 4.55.72.311 1.282.497 1.722.637.724.23 1.383.197 1.899.119.58-.088 1.791-.732 2.043-1.439.252-.707.252-1.312.176-1.439-.075-.126-.277-.202-.579-.353z"/></svg>
      </a>
    </div>
  );
}
