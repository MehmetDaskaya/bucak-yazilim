'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import projectsData from '../public/projects.json';

interface Project {
  id: string;
  name: string;
  description: string;
  category?: string;
  thumbnail: string | null;
  url: string;
}

export default function Home() {
  const projects: Project[] = projectsData as Project[];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');

  // Extract unique categories dynamically
  const categories = useMemo(() => {
    const cats = new Set<string>();
    projects.forEach(p => {
      if (p.category) cats.add(p.category);
    });
    
    let sortedCats = Array.from(cats).sort();
    if (sortedCats.includes('Diğer')) {
      sortedCats = sortedCats.filter(c => c !== 'Diğer');
      sortedCats.push('Diğer');
    }
    return ['Tümü', ...sortedCats];
  }, [projects]);

  // Filter and search logic
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      // Category filter
      if (selectedCategory !== 'Tümü' && project.category !== selectedCategory) {
        return false;
      }

      // Fuzzy search
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchName = project.name?.toLowerCase().includes(query);
        const matchDesc = project.description?.toLowerCase().includes(query);
        const matchCat = project.category?.toLowerCase().includes(query);

        if (!matchName && !matchDesc && !matchCat) {
          return false;
        }
      }

      return true;
    });
  }, [projects, searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/20">
              B
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Bucak Yazılım</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#" className="hover:text-white transition-colors">Ana Sayfa</a>
            <a href="#projeler" className="hover:text-white transition-colors">Şablonlar</a>
            <a href="#iletisim" className="hover:text-white transition-colors">İletişim</a>
          </div>
          <a href="#iletisim" className="px-5 py-2.5 bg-white text-slate-900 text-sm font-semibold rounded-lg hover:bg-slate-100 transition-colors">
            Bizimle Çalışın
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Yapay Zeka Destekli Web Çözümleri
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight">
            Geleceğin Web Siteleri <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Bugünden Hazır.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-12">
            Bucak Yazılım olarak işletmeniz için en modern, dönüşüm odaklı ve premium tasarımları saniyeler içinde hazırlıyoruz. Aşağıdaki galeriden beğendiğiniz şablonu seçin.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#projeler" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25">
              Şablonları İncele
            </a>
          </div>
        </div>
      </header>

      {/* Live Projects */}
      <section id="canli-projeler" className="py-24 px-6 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Canlı Projeler</h2>
            <p className="text-slate-400">Halihazırda yayında olan ve müşterilerimiz için başarıyla tamamladığımız projelerden bazıları.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              { name: 'Diyetisyen Ali Koşar', url: 'https://diyetisyenalikosar.com', image: '/live/diyetisyenalikosar.jpg' },
              { name: 'Üskümenzade', url: 'https://uskumenzade.com', image: '/live/uskumenzade.png' },
              { name: 'Makeup By Gökçe', url: 'https://makeupbygocke.com', image: '/live/makeupbygocke.jpg' },
              { name: 'Future Verde', url: 'https://futureverde.com', image: '/live/futureverde.jpg' },
              { 
                name: 'BuyShop', 
                url: 'https://www.buyshop.com.tr/', 
                image: '/live/buyshop.jpg',
                apps: {
                  ios: 'https://apps.apple.com/tr/app/buyshop-online-al%C4%B1%C5%9Fveri%C5%9F/id6744582274',
                  android: 'https://play.google.com/store/apps/details?id=com.dascent.BuyShopApp&hl=en'
                }
              }
            ].map((site, idx) => (
              <div key={idx} onClick={() => window.open(site.url, '_blank')} className="group cursor-pointer block bg-slate-800 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all hover:-translate-y-1 shadow-lg shadow-black/20">
                <div className="aspect-[16/9] relative overflow-hidden bg-slate-900">
                  <img
                    src={site.image}
                    alt={site.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }}
                  />
                  <div className="hidden absolute inset-0 flex items-center justify-center text-slate-500 font-medium bg-slate-800">Görsel Yüklenemedi</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{site.name}</h3>
                    <p className="text-slate-400 text-sm mt-1">{site.url.replace('https://', '')}</p>
                    {site.apps && (
                      <div className="flex gap-3 mt-4">
                        <button 
                          onClick={(e) => { e.stopPropagation(); window.open(site.apps!.android, '_blank'); }} 
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 text-green-400 text-xs font-semibold rounded-lg hover:bg-green-500/20 transition-colors border border-green-500/20"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.3414C17.523 15.3414 15.176 16.6384 12.002 16.6384C8.828 16.6384 6.481 15.3414 6.481 15.3414L5.275 17.4334L5.274 17.4354C5.109 17.7214 4.745 17.8224 4.457 17.6584C4.168 17.4944 4.067 17.1304 4.233 16.8424L4.234 16.8414L5.568 14.5294C4.048 13.5684 3.011 12.1154 2.802 10.4284L21.201 10.4284C20.992 12.1154 19.955 13.5684 18.435 14.5294L19.769 16.8424L19.77 16.8434C19.935 17.1314 19.834 17.4954 19.546 17.6594C19.257 17.8234 18.893 17.7224 18.728 17.4364L18.727 17.4344L17.523 15.3414ZM8.736 8.3584C8.736 8.8024 8.375 9.1624 7.929 9.1624C7.483 9.1624 7.121 8.8024 7.121 8.3584C7.121 7.9144 7.483 7.5544 7.929 7.5544C8.375 7.5544 8.736 7.9144 8.736 8.3584ZM16.879 8.3584C16.879 8.8024 16.518 9.1624 16.072 9.1624C15.626 9.1624 15.265 8.8024 15.265 8.3584C15.265 7.9144 15.626 7.5544 16.072 7.5544C16.518 7.5544 16.879 7.9144 16.879 8.3584Z"/></svg>
                          Android
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); window.open(site.apps!.ios, '_blank'); }} 
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg hover:bg-white transition-colors border border-slate-200"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M16.365 14.86c-0.021 3.197 2.609 4.202 2.651 4.221-0.027 0.082-0.422 1.442-1.385 2.852-0.835 1.222-1.706 2.433-3.070 2.454-1.343 0.021-1.776-0.796-3.308-0.796-1.533 0-2.008 0.776-3.329 0.817-1.362 0.043-2.348-1.294-3.189-2.515-1.721-2.492-3.036-7.039-1.272-10.106 0.875-1.521 2.441-2.479 4.148-2.5 1.303-0.021 2.525 0.884 3.308 0.884 0.781 0 2.274-1.077 3.865-0.916 0.658 0.028 2.507 0.264 3.693 2.001-0.093 0.059-2.203 1.288-2.113 3.604zM14.939 5.347c0.725-0.875 1.213-2.091 1.079-3.31-0.999 0.042-2.261 0.669-3.006 1.543-0.662 0.767-1.246 2.006-1.092 3.204 1.115 0.087 2.296-0.564 3.019-1.437z"/></svg>
                          iOS
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="projeler" className="py-24 px-6 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Proje Galerisi</h2>
              <p className="text-slate-400">Farklı sektörler için özel olarak üretilmiş premium şablonlar.</p>
            </div>
            <div className="text-slate-500 text-sm font-medium">
              Toplam {filteredProjects.length} şablon listeleniyor
            </div>
          </div>

          {/* Search and Filter */}
          <div className="mb-12 space-y-6">
            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
              <input
                type="text"
                placeholder="Şablon adı, açıklaması veya kategorisi ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 border border-blue-500'
                      : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700 border border-slate-700/50 hover:border-slate-600'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center py-32 border border-slate-800 rounded-2xl bg-slate-800/50">
              <p className="text-slate-400 text-lg mb-2">Aramanıza uygun şablon bulunamadı.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('Tümü'); }} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">Filtreleri Temizle</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <div key={idx} className="group bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-slate-600 transition-all hover:-translate-y-1">
                  <div className="aspect-video relative overflow-hidden bg-slate-800">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-600 font-medium">Görsel Yok</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      {project.category && (
                        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 backdrop-blur-md text-blue-300 rounded-md border border-blue-500/20">
                          {project.category}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                    <p className="text-slate-400 text-sm line-clamp-2 mb-6">
                      {project.description}
                    </p>
                    <div className="flex gap-3">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 px-4 py-2.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 text-sm font-semibold rounded-lg text-center transition-colors border border-blue-500/20"
                      >
                        Demoyu Gör
                      </a>
                      <a
                        href="https://wa.me/905428123081"
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold rounded-lg text-center transition-colors border border-slate-700"
                      >
                        Bunu İstiyorum
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="iletisim" className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl flex items-center justify-center mx-auto mb-8 text-2xl">
            💬
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Projenizi Başlatalım</h2>
          <p className="text-slate-400 mb-12">Beğendiğiniz şablonu işletmenize özel olarak uyarlayabilir veya yepyeni bir tasarım oluşturabiliriz. Hemen WhatsApp üzerinden iletişime geçin.</p>

          <a href="https://wa.me/905428123081" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-500/25">
            WhatsApp'tan Mesaj Gönder
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-800 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Bucak Yazılım. Tüm hakları saklıdır.</p>
        <p className="mt-2">Bu portfolyo tamamen Yapay Zeka (Antigravity Meta-Agent) tarafından otomatik olarak inşa edilmektedir.</p>
      </footer>
    </div>
  );
}
