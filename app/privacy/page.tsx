import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Detective Case Gizlilik Politikası / Privacy Policy',
  description:
    'Detective Case mobil uygulamasının gizlilik politikası. Hangi verilerin işlendiği, neden işlendiği ve haklarınız. Privacy policy for the Detective Case app.',
  alternates: { canonical: '/privacy' },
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

export default function PrivacyPolicy() {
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
          Gizlilik Politikası<br />
          <span className="text-[#52525B] text-2xl md:text-3xl">Privacy Policy</span>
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
            Veri sorumlusu: Bucak Yazılım, Bucak, Burdur, Türkiye. İletişim:{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>
          </P>
          <P>
            Detective Case (&quot;Uygulama&quot;) hesap açmanızı istemez. Adınızı, e-posta adresinizi, konumunuzu, rehberinizi,
            fotoğraflarınızı veya mikrofonunuzu kullanmaz. Uygulamada reklam yoktur.
          </P>

          <H2>Hangi veriler işlenir</H2>
          <P>
            1. Cihazınızda kalan oyun verileri. Çözdüğünüz vakalar, ipucu jetonlarınız, ayarlarınız ve parti modu ilerlemesi
            yalnızca cihazınızda saklanır. Bize gönderilmez. Ayarlar &gt; İlerlemeyi sıfırla ile ya da Uygulamayı silerek bu
            verileri silebilirsiniz.
          </P>
          <P>
            2. Satın alma verileri. Uygulama içi satın almalar Apple App Store veya Google Play üzerinden yapılır. Ödeme
            bilgilerinizi biz görmeyiz. Satın almalarınızı doğrulamak ve geri yükleyebilmek için hizmet sağlayıcımız
            RevenueCat, Inc. (ABD) şu verileri işler: rastgele oluşturulmuş anonim bir kullanıcı kimliği, satın
            alma/abonelik kayıtları (ürün, tarih, fiyat, para birimi, mağaza işlem kimliği), cihaz ve uygulama bilgisi
            (işletim sistemi sürümü, uygulama sürümü, ülke/dil) ve IP adresi. RevenueCat gizlilik politikası:{' '}
            <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noreferrer noopener" className="text-[#FACC15] hover:underline">
              https://www.revenuecat.com/privacy
            </a>
          </P>
          <P>
            3. Destek yazışmaları. Bize e-posta gönderirseniz, yalnızca yanıt vermek için e-posta adresinizi ve mesajınızı
            saklarız.
          </P>

          <H2>Neden işlenir (hukuki sebep)</H2>
          <P>
            Satın aldığınız içeriği size sunmak ve geri yüklemek (sözleşmenin ifası), dolandırıcılığı önlemek ve yasal kayıt
            yükümlülükleri (meşru menfaat, hukuki yükümlülük).
          </P>

          <H2>Yurt dışına aktarım</H2>
          <P>
            RevenueCat ve uygulama mağazaları verileri ABD dahil Türkiye dışındaki sunucularda işleyebilir. Aktarım, KVKK md. 9
            ve GDPR kapsamındaki güvencelere (standart sözleşmeler) dayanır.
          </P>

          <H2>Saklama süresi</H2>
          <P>
            Satın alma kayıtları, satın alma geçerli olduğu ve yasal saklama süreleri boyunca tutulur. Destek e-postaları
            talebiniz kapandıktan sonra en fazla 2 yıl tutulur.
          </P>

          <H2>Çocuklar</H2>
          <P>
            Uygulama 13 yaşın altındaki çocuklara yönelik değildir ve bilerek çocuklardan kişisel veri toplamaz.
          </P>

          <H2>Haklarınız</H2>
          <P>
            KVKK md. 11 ve GDPR kapsamında verilerinize erişme, düzeltme, silme, işlemeye itiraz etme ve şikâyet hakkınız
            vardır. Talepleriniz için{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>{' '}
            adresine yazın. Türkiye&apos;de Kişisel Verileri Koruma Kurulu&apos;na başvurabilirsiniz.
          </P>

          <H2>Değişiklikler</H2>
          <P>Bu politikayı güncellersek bu sayfadaki tarihi değiştiririz.</P>
        </section>

        <hr className="border-[#3F3F46]/40 my-16" />

        {/* ── English ────────────────────────────────────────────────────── */}
        <section aria-labelledby="en-baslik">
          <div className="inline-block border border-[#3F3F46] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#FACC15] mb-6">
            English
          </div>

          <P>
            Controller: Bucak Yazılım, Bucak, Burdur, Türkiye. Contact:{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>
          </P>
          <P>
            Detective Case (&quot;the App&quot;) does not require an account. It does not access your name, email, location,
            contacts, photos or microphone. The App shows no ads.
          </P>

          <H2>What we process</H2>
          <P>
            1. Game data that stays on your device. Solved cases, hint tokens, settings and party-mode progress are stored
            only on your device and are never sent to us. Delete them with Settings &gt; Reset progress, or by deleting the App.
          </P>
          <P>
            2. Purchase data. In-app purchases are processed by the Apple App Store or Google Play; we never see your payment
            details. To validate and restore purchases, our provider RevenueCat, Inc. (USA) processes: a random anonymous user
            ID, purchase and subscription records (product, date, price, currency, store transaction ID), device and app
            information (OS version, app version, country/language) and IP address. RevenueCat privacy policy:{' '}
            <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noreferrer noopener" className="text-[#FACC15] hover:underline">
              https://www.revenuecat.com/privacy
            </a>
          </P>
          <P>3. Support emails. If you email us we keep your address and message only to reply.</P>

          <H2>Why (legal basis)</H2>
          <P>
            To deliver and restore what you bought (contract), to prevent fraud and keep required records (legitimate
            interest, legal obligation).
          </P>

          <H2>International transfers</H2>
          <P>
            RevenueCat and the app stores may process data outside your country, including in the USA, under standard
            contractual safeguards.
          </P>

          <H2>Retention</H2>
          <P>
            Purchase records are kept while the purchase is valid and for legally required periods. Support emails are kept up
            to 2 years after the request is closed.
          </P>

          <H2>Children</H2>
          <P>The App is not directed at children under 13 and does not knowingly collect their personal data.</P>

          <H2>Your rights</H2>
          <P>
            You may request access, correction, deletion or object to processing, and complain to your data protection
            authority. Contact{' '}
            <a href="mailto:mehmettaskaya15@gmail.com" className="text-[#FACC15] hover:underline">mehmettaskaya15@gmail.com</a>.
          </P>

          <H2>Changes</H2>
          <P>If we update this policy we change the date above.</P>
        </section>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-[#3F3F46]/40 flex items-center justify-between text-xs font-mono text-[#3F3F46]">
          <span>&copy; {new Date().getFullYear()} Bucak Yazılım</span>
          <Link href="/terms" className="uppercase tracking-widest hover:text-[#FACC15] transition-colors">
            Kullanım Koşulları →
          </Link>
        </div>
      </main>
    </div>
  );
}
