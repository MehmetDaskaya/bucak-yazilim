'use client';

import { FormEvent } from 'react';
import { sectors, waLink } from '../lib/site';
import { Arrow } from './icons';

const needs = ['Tanıtım sitesi', 'Kurumsal site', 'E-ticaret', 'Mobil uygulama', 'Özel yazılım', 'Emin değilim'];

export default function QuoteForm() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      'Merhaba, teklif almak istiyorum.',
      `İşletme: ${f.get('isletme') || '-'}`,
      `Sektör: ${f.get('sektor') || '-'}`,
      `İhtiyaç: ${f.get('ihtiyac') || '-'}`,
      f.get('not') ? `Not: ${f.get('not')}` : '',
    ].filter(Boolean);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  }

  const field = 'w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-[17px] placeholder:text-muted/60 focus:border-ink focus:outline-none focus:ring-0';

  return (
    <form onSubmit={submit} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label">İşletme adı</span>
          <input name="isletme" required autoComplete="organization" placeholder="Bucak Mermer" className={field} />
        </label>
        <label className="block">
          <span className="label">Sektör</span>
          <select name="sektor" required defaultValue="" className={field}>
            <option value="" disabled>Seçin</option>
            {sectors.map((s) => <option key={s}>{s}</option>)}
            <option>Diğer</option>
          </select>
        </label>
      </div>

      <fieldset>
        <legend className="label mb-3">Ne lazım?</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {needs.map((n, i) => (
            <label key={n} className="flex cursor-pointer items-center gap-2 text-[16px]">
              <input type="radio" name="ihtiyac" value={n} defaultChecked={i === 0} className="h-4 w-4 accent-ink" />
              {n}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="label">Kısaca anlatın (isteğe bağlı)</span>
        <textarea name="not" rows={2} placeholder="Ne satıyorsunuz, ne zaman yayında olsun?" className={`${field} resize-none`} />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-ink">
          WhatsApp’ta mesajı hazırla <Arrow />
        </button>
        <p className="text-sm text-muted">Bilgiler sadece WhatsApp mesajınıza eklenir, bir yere kaydedilmez.</p>
      </div>
    </form>
  );
}
