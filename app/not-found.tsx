import { WA_DEFAULT } from './lib/site';
import { WhatsAppIcon, Wordmark } from './components/icons';

// Demo sitelerin olmayan alt sayfaları da buraya düşüyor; o yüzden metin "ön izleme" diyor.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <div className="bg-ink"><div className="wrap flex h-20 items-center">
        <a href="/" aria-label="Bucak Yazılım ana sayfa"><Wordmark /></a>
      </div></div>
      <div className="wrap flex flex-1 flex-col justify-center py-20">
        <p className="label">Ön izleme</p>
        <h1 className="mt-4 max-w-[18ch] text-5xl font-semibold leading-[0.98] tracking-tightest sm:text-7xl">
          Bu sayfa demoda yok.
        </h1>
        <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-muted">
          Demolar yalnızca ana sayfayı ve birkaç örnek sayfayı içerir. Tasarımı beğendiyseniz diğer sayfaları işletmenize özel olarak hazırlıyoruz.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-ink">
            <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp’tan yazın
          </a>
          <a href="/#demolar" className="btn-line">Demolara dön</a>
        </div>
      </div>
    </main>
  );
}
