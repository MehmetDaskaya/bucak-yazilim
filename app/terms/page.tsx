import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Detective Case Kullanım Koşulları / Terms of Use',
  description:
    'Detective Case mobil uygulamasının kullanım koşulları. Lisans, uygulama içi satın almalar, abonelik ve iadeler. Terms of Use for the Detective Case app.',
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
};

// Reusable building blocks ─────────────────────────────────────────────────
function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#FFFFFF] mt-12 mb-4">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[#A1A1AA] text-sm md:text-base font-light leading-relaxed mb-4">{children}</p>;
}

function LI({ children }: { children: React.ReactNode }) {
  return <li className="text-[#A1A1AA] text-sm md:text-base font-light leading-relaxed mb-2">{children}</li>;
}

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FFFFFF] selection:bg-[#FACC15] selection:text-[#0A0A0A]">
      {/* Header */}
      <header className="border-b border-[#3F3F46]/40 bg-[#0A0A0A]/90 backdrop-blur-lg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" aria-label="Bucak Yazılım Ana Sayfa" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border-2 border-[#FACC15] flex items-center justify-center">
              <span className="text-xl font-black text-[#FFFFFF] group-hover:text-[#FACC15] transition-colors">B</span>
            </div>
            <span className="text-lg font-black uppercase tracking-[0.15em]">
              Bucak <span className="text-[#FACC15]">Yazılım</span>
            </span>
          </Link>
          <Link href="/" className="text-xs text-[#52525B] font-bold uppercase tracking-widest hover:text-[#FACC15] transition-colors">
            ← Ana Sayfa
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <span className="block text-[#FACC15] text-xs font-mono tracking-[0.3em] uppercase mb-4">Detective Case</span>
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
          Kullanım Koşulları<br />
          <span className="text-[#52525B] text-2xl md:text-3xl">Terms of Use</span>
        </h1>
        <p className="text-[#52525B] text-xs font-mono uppercase tracking-widest mb-12">
          Son güncelleme / Last updated: 21 Ekim 2026 / October 21, 2026
        </p>

        {/* ── Türkçe ─────────────────────────────────────────────────────── */}
        <section aria-labelledby="tr-baslik">
          <div className="inline-block border border-[#3F3F46] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#FACC15] mb-6">
            Türkçe
          </div>

          <P>
            Bu koşullar Detective Case uygulamasını (&quot;Uygulama&quot;) kullanımınızı düzenler. Uygulamayı indirerek bu
            koşulları kabul etmiş olursunuz. Sağlayıcı: Bucak Yazılım, Bucak, Burdur, Türkiye,{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>.
          </P>

          <H2>1. Lisans</H2>
          <P>
            Size Uygulamayı kişisel ve ticari olmayan amaçla kullanmanız için devredilemez, münhasır olmayan bir lisans
            veriyoruz. Apple cihazlarında Apple&apos;ın standart Son Kullanıcı Lisans Sözleşmesi (
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer noopener" className="text-[#FACC15] hover:underline">
              https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
            </a>
            ) de geçerlidir.
          </P>

          <H2>2. İçerik</H2>
          <P>
            Vakalar ve karakterler kurgudur. Gerçek kişi veya olaylarla benzerlik tesadüfidir. Uygulama cinayet, şiddet ve
            alkol temalı kurgu içerir.
          </P>

          <H2>3. Uygulama içi satın almalar</H2>
          <ul className="list-disc pl-5 mb-4">
            <LI>Tek vaka, vaka paketleri ve başlangıç paketi tek seferlik satın almalardır; içerik kalıcı olarak açılır.</LI>
            <LI>İpucu jetonları tüketilebilir ürünlerdir; kullanıldıktan sonra geri yüklenemez ve iade edilmez (mağaza kuralları saklıdır).</LI>
            <LI>Haftalık ücretsiz vaka yalnızca o hafta boyunca açıktır.</LI>
          </ul>

          <H2>4. Dedektif Pass aboneliği</H2>
          <ul className="list-disc pl-5 mb-4">
            <LI>Aylık ve yıllık abonelik seçenekleri vardır. Ayrıca tek seferlik &quot;ömür boyu&quot; seçeneği otomatik yenilenmez ve tüm vakaları kalıcı olarak açar. Fiyat, satın alma ekranında yerel para biriminizle gösterilir.</LI>
            <LI>Ödeme, onayınızla App Store veya Google Play hesabınızdan alınır.</LI>
            <LI>Abonelik, mevcut dönem bitmeden en az 24 saat önce iptal edilmezse otomatik olarak yenilenir ve yenileme ücreti dönem bitmeden önceki 24 saat içinde tahsil edilir.</LI>
            <LI>Aboneliği cihazınızın hesap ayarlarından (App Store: Ayarlar &gt; Apple Kimliği &gt; Abonelikler; Google Play: Play Store &gt; Ödemeler ve abonelikler) yönetebilir ve iptal edebilirsiniz.</LI>
            <LI>Ücretsiz deneme sunulursa, kullanılmayan deneme süresi abonelik satın alındığında sona erer.</LI>
          </ul>

          <H2>5. İadeler</H2>
          <P>
            İadeler Apple veya Google&apos;ın politikalarına göre ilgili mağaza üzerinden yapılır. Tüketici olarak 6502 sayılı
            Kanun&apos;dan doğan haklarınız saklıdır; ancak anında ifa edilen dijital içerikte cayma hakkı, Mesafeli
            Sözleşmeler Yönetmeliği md. 15 uyarınca onayınızla sona erer.
          </P>

          <H2>6. Geri yükleme</H2>
          <P>
            Satın almalarınızı aynı mağaza hesabıyla Ayarlar veya satın alma ekranındaki &quot;Satın almaları geri yükle&quot;
            düğmesiyle geri alabilirsiniz.
          </P>

          <H2>7. Sorumluluk</H2>
          <P>
            Uygulama &quot;olduğu gibi&quot; sunulur. Yasanın izin verdiği ölçüde dolaylı zararlardan sorumlu değiliz.
          </P>

          <H2>8. Değişiklikler</H2>
          <P>Bu koşulları güncelleyebiliriz; güncel sürüm bu sayfada yayımlanır.</P>

          <H2>9. Uygulanacak hukuk</H2>
          <P>
            Türkiye Cumhuriyeti hukuku uygulanır. Tüketici olarak ikamet ettiğiniz yerin zorunlu hükümleri saklıdır.
          </P>

          <P>
            İletişim:{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>
          </P>
        </section>

        <hr className="border-[#3F3F46]/40 my-16" />

        {/* ── English ────────────────────────────────────────────────────── */}
        <section aria-labelledby="en-baslik">
          <div className="inline-block border border-[#3F3F46] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#FACC15] mb-6">
            English
          </div>

          <P>
            These terms govern your use of the Detective Case app (&quot;the App&quot;). By downloading the App you accept them.
            Provider: Bucak Yazılım, Bucak, Burdur, Türkiye,{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>.
          </P>

          <H2>1. License</H2>
          <P>
            We grant you a personal, non-commercial, non-transferable, non-exclusive license to use the App. On Apple devices
            Apple&apos;s Standard EULA (
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer noopener" className="text-[#FACC15] hover:underline">
              https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
            </a>
            ) also applies.
          </P>

          <H2>2. Content</H2>
          <P>
            Cases and characters are fiction. Any resemblance to real people or events is coincidental. The App contains
            fictional murder, violence and alcohol themes.
          </P>

          <H2>3. In-app purchases</H2>
          <ul className="list-disc pl-5 mb-4">
            <LI>Single cases, case packs and the starter bundle are one-time purchases that unlock content permanently.</LI>
            <LI>Hint tokens are consumable; once used they cannot be restored or refunded (subject to store rules).</LI>
            <LI>The weekly free case is available only during that week.</LI>
          </ul>

          <H2>4. Detective Pass subscription</H2>
          <ul className="list-disc pl-5 mb-4">
            <LI>Monthly and annual subscriptions are offered. A one-time &quot;lifetime&quot; option does not renew and unlocks every case permanently. The price is shown in your local currency on the purchase screen.</LI>
            <LI>Payment is charged to your App Store or Google Play account at confirmation.</LI>
            <LI>The subscription renews automatically unless cancelled at least 24 hours before the end of the current period; renewal is charged within 24 hours before the period ends.</LI>
            <LI>Manage or cancel in your device&apos;s account settings (App Store: Settings &gt; Apple ID &gt; Subscriptions; Google Play: Play Store &gt; Payments &amp; subscriptions).</LI>
            <LI>If a free trial is offered, any unused trial is forfeited when you purchase a subscription.</LI>
          </ul>

          <H2>5. Refunds</H2>
          <P>Refunds are handled by Apple or Google under their policies. Mandatory consumer rights remain unaffected.</P>

          <H2>6. Restore</H2>
          <P>Restore purchases with the same store account via &quot;Restore purchases&quot; in Settings or on the purchase screen.</P>

          <H2>7. Liability</H2>
          <P>The App is provided &quot;as is&quot;. To the extent permitted by law we are not liable for indirect damages.</P>

          <H2>8. Changes</H2>
          <P>We may update these terms; the current version is published on this page.</P>

          <H2>9. Governing law</H2>
          <P>Laws of the Republic of Türkiye, without prejudice to mandatory consumer law of your country of residence.</P>

          <P>
            Contact:{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>
          </P>
        </section>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-[#3F3F46]/40 flex items-center justify-between text-xs font-mono text-[#3F3F46]">
          <span>&copy; {new Date().getFullYear()} Bucak Yazılım</span>
          <Link href="/privacy" className="uppercase tracking-widest hover:text-[#FACC15] transition-colors">
            Gizlilik Politikası →
          </Link>
        </div>
      </main>
    </div>
  );
}
