import Nav from './components/Nav';
import TemplateGallery from './components/TemplateGallery';
import QuoteForm from './components/QuoteForm';
import { Arrow, ArrowUpRight, WhatsAppIcon, Wordmark } from './components/icons';
import {
  PHONE_DISPLAY, PHONE_TEL, WA_DEFAULT, faqs, moreWorks, sectors, services, steps, waLink, works, type Shot,
} from './lib/site';
import projectsData from '../public/projects.json';

const demoCount = Math.floor((projectsData as { thumbnail: string | null }[]).filter((p) => p.thumbnail).length / 10) * 10;

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const panelBg: Record<string, string> = { bold: 'bg-[#0D1117]', longevity: 'bg-[#DDE5E0]' };

/** Görselleri en-boy oranına göre yan yana dizer: hepsi aynı yükseklikte kalır. */
function ShotRow({ shots, className = '' }: { shots: Shot[]; className?: string }) {
  return (
    <div className={`flex items-start gap-3 sm:gap-4 ${className}`}>
      {shots.map((s) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          width={s.w}
          height={s.h}
          loading="lazy"
          style={{ flex: `${s.w / s.h} 1 0%` }}
          className="block h-auto min-w-0"
        />
      ))}
    </div>
  );
}

function Section({ id, label, title, aside, children, className = '' }: {
  id?: string; label: string; title: React.ReactNode; aside?: React.ReactNode; children: React.ReactNode; className?: string;
}) {
  return (
    <section id={id} className={`border-t border-rule py-20 lg:py-28 ${className}`}>
      <div className="wrap">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12">
          <p className="label lg:col-span-3 lg:pt-3">{label}</p>
          <h2 className="h-section lg:col-span-6">{title}</h2>
          {aside && <div className="text-[17px] leading-relaxed text-muted lg:col-span-3 lg:pt-2">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const hero = works.find((w) => w.slug === 'bold')!;

  return (
    <div className="pl-3 sm:pl-6 lg:pl-12">
      <div aria-hidden="true" className="plaid-rail" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav />

      <main>
        {/* ── GİRİŞ ─────────────────────────────────────────────── */}
        <header className="pb-16 pt-14 lg:pb-20 lg:pt-20">
          <div className="wrap">
            <h1 className="max-w-[21ch] text-[2.75rem] font-semibold leading-[0.95] tracking-tightest sm:text-7xl lg:text-[6.2rem]">
              İşletmeler için web siteleri, online mağazalar ve mobil uygulamalar.
            </h1>

            <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
              <p className="max-w-xl text-[19px] leading-relaxed lg:col-span-6">
                Bucak’ta bir yazılım stüdyosuyuz. Esnaftan fabrikaya, ne yaptığınızı düzgünce anlatan ve müşteriyi size ulaştıran
                siteler kuruyoruz. Arada aracı yok: işi yapan kişiyle doğrudan konuşursunuz.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end lg:self-end">
                <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-ink">
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp’tan yazın
                </a>
                <a href="#isler" className="btn-line">
                  İşlerimize bakın <Arrow />
                </a>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 border-t border-ink lg:grid-cols-4">
              {[
                ['Merkez', 'Bucak, Burdur'],
                ['Çalıştığımız yerler', 'Burdur, Antalya, Isparta ve uzaktan tüm Türkiye'],
                ['Tanıtım sitesi', '3–7 iş günü'],
                ['Telefon', PHONE_DISPLAY],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-rule py-4 pr-4 lg:border-b-0">
                  <dt className="label">{k}</dt>
                  <dd className="mt-1 text-[16px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {/* Açılış görsel şeridi: gerçek işler */}
        <div className="wrap pb-20 lg:pb-28">
          <div className="grid gap-4 lg:grid-cols-12">
            <a href="https://uskumenzade.com" target="_blank" rel="noopener" className="group block lg:col-span-8">
              <img src="/work/uskumenzade.jpg" alt="Üskümenzade e-ticaret sitesi" width={1600} height={860} className="aspect-[16/10] w-full border border-rule object-cover object-top" />
              <p className="label mt-3 flex justify-between"><span>Üskümenzade — e-ticaret</span><span className="group-hover:text-ink">uskumenzade.com ↗</span></p>
            </a>
            <div className="lg:col-span-4">
              <div className={`${panelBg.bold} flex aspect-[16/10] items-end justify-center overflow-hidden px-8 pt-8 lg:aspect-auto lg:h-[calc(100%-2rem)]`}>
                <img src={hero.images[0].src} alt={hero.images[0].alt} width={600} height={1217} className="w-[62%] max-w-[260px] lg:w-[78%]" />
              </div>
              <p className="label mt-3">Bold Performance — iOS & Android uygulama</p>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="plaid-band" />
        {/* ── İŞLER ─────────────────────────────────────────────── */}
        <Section
          id="isler"
          label="İşler"
          title="Yaptığımız işler."
          aside={<>Hepsi gerçek işletmeler için yapıldı; çoğu şu an yayında. Linklere tıklayıp kendiniz bakabilirsiniz.</>}
        >
          <ol className="divide-y divide-rule border-y border-rule">
            {works.map((w, i) => (
              <li key={w.slug} className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{w.name}</h3>
                  <p className="mt-2 text-[17px]">{w.what}</p>
                  <p className="mt-5 max-w-md leading-relaxed text-muted">{w.summary}</p>
                  <dl className="mt-6 grid grid-cols-[7rem_1fr] gap-y-2 border-t border-rule pt-4 text-[15px]">
                    <dt className="label pt-0.5">Sektör</dt><dd>{w.sector}</dd>
                    <dt className="label pt-0.5">Kapsam</dt><dd>{w.scope.join(', ')}</dd>
                    <dt className="label pt-0.5">Durum</dt>
                    <dd className="flex items-center gap-2">
                      <span className={`h-2 w-2 ${w.status === 'Yayında' ? 'bg-wa' : 'bg-[#C8901A]'}`} aria-hidden="true" />
                      {w.status}
                    </dd>
                  </dl>
                  {w.url && (
                    <a href={w.url} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium link">
                      {w.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="lg:col-span-8">
                  {w.layout === 'wide' ? (
                    <a href={w.url} target="_blank" rel="noopener" className="block border border-rule">
                      <img src={w.images[0].src} alt={w.images[0].alt} width={w.images[0].w} height={w.images[0].h} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                    </a>
                  ) : (
                    <div className={`${panelBg[w.slug] ?? 'bg-white'} p-5 sm:p-8`}>
                      <ShotRow shots={w.images} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* Diğer işler */}
          <div className="mt-16">
            <p className="label mb-6">Diğer işler</p>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
              {moreWorks.map((m) => (
                <li key={m.name}>
                  <a href={m.url} target="_blank" rel="noopener" className="group block">
                    <img src={m.image} alt={`${m.name} web sitesi`} width={1280} height={720} loading="lazy" className="aspect-[16/10] w-full border border-rule object-cover object-top" />
                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">{m.name}</h3>
                      <ArrowUpRight className="h-4 w-4 flex-none text-muted group-hover:text-ink" />
                    </div>
                    <p className="text-[15px] text-muted">{m.what}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kendi ürünümüz */}
          <div className="mt-16 grid items-center gap-6 border-t border-rule pt-10 sm:grid-cols-[auto_1fr_auto]">
            <img src="/detective-case-icon.png" alt="Detective Case uygulama simgesi" width={72} height={72} loading="lazy" className="h-[72px] w-[72px] rounded-[16px]" />
            <div>
              <p className="label">Kendi ürünümüz · Yakında App Store ve Google Play’de</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">Detective Case</h3>
              <p className="mt-1 max-w-2xl text-muted">Delilleri inceleyip katili bulduğunuz bir dedektiflik oyunu. Türkçe ve İngilizce vakalar, abonelik sistemi.</p>
            </div>
            <a href={waLink('Merhaba, mobil uygulama yaptırmak istiyorum. Bilgi alabilir miyim?')} target="_blank" rel="noopener noreferrer" className="btn-line !py-3">
              Uygulama yaptırmak istiyorum
            </a>
          </div>
        </Section>

        {/* ── HİZMETLER ─────────────────────────────────────────── */}
        <Section id="hizmetler" label="Hizmetler" title="Ne yapıyoruz." aside={<>Teklif ve takvim ilk görüşmede netleşir. Süreler genel aralıklardır.</>}>
          <ul className="border-t border-ink">
            {services.map((s) => (
              <li key={s.name} className="grid gap-2 border-b border-rule py-6 lg:grid-cols-12 lg:gap-10">
                <h3 className="text-2xl font-semibold tracking-tight lg:col-span-4">{s.name}</h3>
                <p className="text-[17px] leading-relaxed text-muted lg:col-span-6">{s.desc}</p>
                <p className="font-mono text-[13px] lg:col-span-2 lg:pt-1.5 lg:text-right">{s.time}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <p className="label lg:col-span-3 lg:pt-2">Çalıştığımız sektörler</p>
            <p className="text-2xl leading-snug tracking-tight sm:text-[2rem] lg:col-span-9">
              {sectors.map((s, i) => (
                <span key={s}>
                  <a
                    href={waLink(`Merhaba, ${s} alanında çalışıyorum. Web sitesi için bilgi alabilir miyim?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline hover:decoration-1 hover:underline-offset-[6px]"
                  >
                    {s}
                  </a>
                  {i < sectors.length - 1 && <span className="text-muted/50"> / </span>}
                </span>
              ))}
              <span className="text-muted"> ve diğerleri.</span>
            </p>
          </div>
        </Section>

        {/* ── SÜREÇ ─────────────────────────────────────────────── */}
        <Section label="Süreç" title="Nasıl ilerliyoruz.">
          <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-ink py-6 sm:pr-8">
                <p className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Section>

        <div aria-hidden="true" className="plaid-band" />
        {/* ── DEMOLAR ───────────────────────────────────────────── */}
        <Section
          id="demolar"
          label="Hazır demolar"
          title={<>{demoCount}+ hazır tasarım.</>}
          aside={<>Beğendiğinizi seçin; logonuz, fotoğraflarınız ve metinlerinizle işletmenize uyarlayalım. En hızlı yol bu.</>}
        >
          <TemplateGallery />
        </Section>

        {/* ── SSS ───────────────────────────────────────────────── */}
        <Section id="sss" label="SSS" title="Sık sorulanlar.">
          <div className="grid lg:grid-cols-12">
            <div className="border-t border-ink lg:col-span-9 lg:col-start-4">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-xl font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="font-mono text-lg text-muted group-open:hidden">+</span>
                    <span className="hidden font-mono text-lg text-muted group-open:inline">−</span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-[17px] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        {/* ── TEKLİF ────────────────────────────────────────────── */}
        <Section id="iletisim" label="İletişim" title="Projenizi anlatın." aside={<>Formu doldurun, mesaj WhatsApp’ta hazır açılsın. Ya da doğrudan arayın.</>}>
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-9 lg:col-start-4">
              <QuoteForm />
            </div>
          </div>
        </Section>
      </main>

      <div aria-hidden="true" className="plaid-band" />
      {/* ── ALT BİLGİ ─────────────────────────────────────────────── */}
      <footer className="bg-ink pb-28 pt-16 text-paper lg:pb-12">
        <div className="wrap">
          <p className="label !text-paper/60">Arayın ya da yazın</p>
          <a href={`tel:${PHONE_TEL}`} className="mt-3 block text-[13vw] font-semibold leading-none tracking-tightest hover:underline hover:decoration-2 hover:underline-offset-8 lg:text-[9rem]">
            {PHONE_DISPLAY}
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn bg-paper text-ink hover:bg-white">
              <WhatsAppIcon className="h-[18px] w-[18px] text-wa" /> WhatsApp’tan yazın
            </a>
          </div>

          <div className="mt-20 grid gap-8 border-t border-paper/20 pt-8 text-[15px] text-paper/70 sm:grid-cols-3">
            <div>
              <Wordmark size="lg" />
              <p className="mt-3">Bucak, Burdur</p>
            </div>
            <ul className="space-y-1.5">
              <li><a href="#isler" className="hover:text-paper">İşler</a></li>
              <li><a href="#hizmetler" className="hover:text-paper">Hizmetler</a></li>
              <li><a href="#demolar" className="hover:text-paper">Demolar</a></li>
            </ul>
            <ul className="space-y-1.5">
              <li><a href="/privacy" className="hover:text-paper">Gizlilik Politikası</a></li>
              <li><a href="/terms" className="hover:text-paper">Kullanım Koşulları</a></li>
              <li>© {new Date().getFullYear()} Bucak Yazılım</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Mobil: sabit alt çubuk */}
      <div className="fixed bottom-0 left-3 right-0 z-40 grid sm:left-6 grid-cols-2 border-t border-ink bg-paper lg:hidden">
        <a href={`tel:${PHONE_TEL}`} className="py-4 text-center text-[15px] font-medium">Ara</a>
        <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-ink py-4 text-[15px] font-medium text-paper">
          <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
