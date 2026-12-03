'use client';

import { useState } from 'react';
import { Wordmark } from './icons';
import { PHONE_DISPLAY, PHONE_TEL, WA_DEFAULT } from '../lib/site';

const links = [
  { href: '#isler', label: 'İşler' },
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#demolar', label: 'Demolar' },
  { href: '#sss', label: 'SSS' },
  { href: '#iletisim', label: 'İletişim' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Ana navigasyon" className="sticky top-0 z-50 bg-ink text-paper">
      <div className="wrap flex h-20 items-center justify-between">
        <a href="/" aria-label="Bucak Yazılım ana sayfa">
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-8 text-[15px] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-paper/80 hover:text-paper hover:underline hover:underline-offset-[6px]">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 md:flex">
          <a href={`tel:${PHONE_TEL}`} className="font-mono text-[13px] text-paper/60 hover:text-paper">{PHONE_DISPLAY}</a>
          <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="bg-paper px-4 py-2 text-[14px] font-medium text-ink hover:bg-white">
            WhatsApp’tan yazın
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobil-menu"
          className="font-mono text-[13px] uppercase tracking-[0.08em] md:hidden"
        >
          {open ? 'Kapat' : 'Menü'}
        </button>
      </div>

      {open && (
        <ul id="mobil-menu" className="wrap border-t border-paper/15 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href} className="border-b border-paper/15">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4 text-2xl font-semibold tracking-tight">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
