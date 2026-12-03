'use client';

import { useMemo, useState } from 'react';
import projectsData from '../../public/projects.json';
import { waLink } from '../lib/site';
import { ArrowUpRight } from './icons';

interface Project {
  id: string;
  name: string;
  description: string;
  category?: string;
  thumbnail: string | null;
  url: string;
}

const PAGE = 8;

// Önizlemesi olmayan demolar listelenmiyor.
const projects = (projectsData as Project[]).filter((p) => p.thumbnail);

function brandOf(name: string) {
  const [brand, ...rest] = name.split('|');
  return { brand: brand.trim(), tagline: rest.join('|').trim() };
}

export default function TemplateGallery() {
  const [cat, setCat] = useState('Tümü');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean) as string[]);
    const sorted = Array.from(set).filter((c) => c !== 'Diğer').sort((a, b) => a.localeCompare(b, 'tr'));
    if (set.has('Diğer')) sorted.push('Diğer');
    return ['Tümü', ...sorted];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    return projects.filter((p) => {
      if (cat !== 'Tümü' && p.category !== cat) return false;
      if (!q) return true;
      return [p.name, p.description, p.category].some((s) => s?.toLocaleLowerCase('tr').includes(q));
    });
  }, [cat, query]);

  const visible = filtered.slice(0, limit);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-rule py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-5 flex gap-5 overflow-x-auto px-5 text-[15px] sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Demo kategorileri">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => { setCat(c); setLimit(PAGE); }}
              className={`whitespace-nowrap ${cat === c ? 'font-semibold underline decoration-2 underline-offset-[6px]' : 'text-muted hover:text-ink'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="block w-full lg:w-64">
          <span className="sr-only">Demo ara</span>
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }}
            placeholder="Ara: kuaför, otel, avukat…"
            className="w-full border-0 border-b border-ink/30 bg-transparent px-0 py-1.5 text-[15px] placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-0"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="py-20">
          <p className="text-2xl font-semibold tracking-tight">Bu aramaya uyan demo yok.</p>
          <p className="mt-2 text-muted">Sektörünüze özel sıfırdan tasarlayabiliriz.</p>
          <a href={waLink(`Merhaba, "${query || cat}" için bir web sitesi istiyorum.`)} target="_blank" rel="noopener noreferrer" className="btn-ink mt-6">
            Özel tasarım isteyin
          </a>
        </div>
      ) : (
        <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => {
            const { brand, tagline } = brandOf(p.name);
            return (
              <li key={p.id} className="group">
                <a href={p.url} target="_blank" rel="noopener" className="block overflow-hidden border border-rule bg-white" aria-label={`${brand} demosunu aç`}>
                  <img
                    src={p.thumbnail!}
                    alt={`${brand} web sitesi demosu`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <p className="label mt-3">{p.category}</p>
                <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-tight">{brand}</h3>
                {tagline && <p className="mt-0.5 line-clamp-1 text-sm text-muted">{tagline}</p>}
                <div className="mt-3 flex gap-5 text-[14px]">
                  <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 link">
                    Demoyu aç <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={waLink(`Merhaba, "${brand}" demosu (${p.id}) gibi bir site istiyorum. Bilgi alabilir miyim?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link font-medium"
                  >
                    Bunu istiyorum
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-12 flex flex-col items-start gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[13px] text-muted">{Math.min(limit, filtered.length)} / {filtered.length} demo</p>
        {filtered.length > limit && (
          <button onClick={() => setLimit((l) => l + PAGE * 2)} className="btn-line !py-3">
            Daha fazla göster
          </button>
        )}
      </div>
    </div>
  );
}
