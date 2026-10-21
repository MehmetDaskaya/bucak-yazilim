import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = 'https://bucakyazilim.com';
const SITE_NAME = 'Bucak Yazılım';
const SITE_DESCRIPTION =
  'Bucak Yazılım — Bucak, Burdur, Antalya ve tüm Türkiye\'ye hizmet veren yapay zeka destekli web tasarım stüdyosu. Mermerciler, fabrikatörler, mimarlar, oto galeriler, restoranlar ve her sektörden işletmeye özel, uygun fiyatlı, hızlı web siteleri ve e-ticaret çözümleri.';

// ─── Next.js 14 Metadata API ─────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // ── Title ──────────────────────────────────────────────────────────────────
  title: {
    default: `${SITE_NAME} | Yapay Zeka Destekli Web Tasarım Stüdyosu`,
    template: `%s | ${SITE_NAME}`,
  },

  // ── Description ────────────────────────────────────────────────────────────
  description: SITE_DESCRIPTION,

  // ── Keywords (entity understanding + long-tail local/industry signals) ────
  keywords: [
    // ── Geo: Bucak ──────────────────────────────────────────────────────────
    'Bucak web sitesi', 'Bucak web tasarım', 'Bucak e-ticaret sitesi',
    'Bucak tanıtım sitesi', 'Bucak yapay zeka', 'Bucak yazılım firması',
    'Bucak ucuz web sitesi', 'Bucak uygun fiyatlı web sitesi',
    'Bucak hızlı web sitesi', 'Bucak kurumsal web sitesi',
    'Bucak mobil uygulama', 'Bucak dijital pazarlama', 'Bucak SEO',
    'Bucak yazılım', 'Bucak dijital ajans',

    // ── Geo: Burdur ─────────────────────────────────────────────────────────
    'Burdur web sitesi', 'Burdur web tasarım', 'Burdur e-ticaret sitesi',
    'Burdur tanıtım sitesi', 'Burdur yapay zeka', 'Burdur yazılım firması',
    'Burdur ucuz web sitesi', 'Burdur uygun fiyatlı web sitesi',
    'Burdur hızlı web sitesi', 'Burdur kurumsal web sitesi',
    'Burdur mobil uygulama', 'Burdur SEO', 'Burdur dijital ajans',

    // ── Geo: Antalya ────────────────────────────────────────────────────────
    'Antalya web sitesi', 'Antalya web tasarım', 'Antalya e-ticaret sitesi',
    'Antalya tanıtım sitesi', 'Antalya yapay zeka web sitesi',
    'Antalya hızlı web sitesi', 'Antalya kurumsal web sitesi',
    'Antalya yazılım firması', 'Antalya mobil uygulama', 'Antalya SEO',
    'Antalya dijital ajans', 'Antalya ucuz web sitesi',

    // ── Geo: Isparta & Bölge ────────────────────────────────────────────────
    'Isparta web sitesi', 'Isparta web tasarım', 'Isparta e-ticaret sitesi',
    'Göller Yöresi web tasarım', 'Akdeniz bölgesi web sitesi',

    // ── Geo: Genel ──────────────────────────────────────────────────────────
    'Türkiye web tasarım', 'Türkiye web sitesi yapımı',
    'Türkiye yapay zeka web sitesi', 'Türkiye ucuz web sitesi',
    'web ajansı Türkiye', 'Türkiye yazılım firması',

    // ── Sektör: Mermer & İnşaat Malzemeleri ─────────────────────────────────
    'mermer firması web sitesi', 'mermer şirketi tanıtım sitesi',
    'taş firması web sitesi', 'granit firması web sitesi',
    'mermerci web tasarım', 'inşaat malzemeleri e-ticaret',

    // ── Sektör: Fabrikalar & Üretim ─────────────────────────────────────────
    'fabrika web sitesi', 'fabrikatör web tasarım', 'üretim firması web sitesi',
    'sanayi firması web sitesi', 'imalat firması tanıtım sitesi',
    'OSB web sitesi', 'makine firması web sitesi',

    // ── Sektör: Mimarlar & Mühendisler ──────────────────────────────────────
    'mimar web sitesi', 'mimarlık ofisi portfolyo', 'mimar portfolyo sitesi',
    'iç mimar web sitesi', 'mühendislik firması web sitesi',

    // ── Sektör: Otomotiv & Galeri ────────────────────────────────────────────
    'araba galerisi web sitesi', 'oto galeri web tasarım',
    'ikinci el araç satış sitesi', 'otomotiv firması web sitesi',
    'araç kiralama web sitesi',

    // ── Sektör: Sağlık ──────────────────────────────────────────────────────
    'doktor web sitesi', 'klinik web tasarım', 'diş kliniği web sitesi',
    'eczane web sitesi', 'hastane web sitesi', 'veteriner web sitesi',
    'diyetisyen web sitesi',

    // ── Sektör: Hukuk & Finans ──────────────────────────────────────────────
    'avukat web sitesi', 'hukuk bürosu web tasarım',
    'muhasebeci web sitesi', 'mali müşavir web sitesi',

    // ── Sektör: Turizm & Konaklama ──────────────────────────────────────────
    'otel web sitesi', 'pansiyon web tasarım', 'butik otel web sitesi',
    'turizm acentesi web sitesi', 'tatil web sitesi',

    // ── Sektör: Yeme-İçme ───────────────────────────────────────────────────
    'restoran web sitesi', 'kafe web tasarım', 'catering web sitesi',

    // ── Sektör: Güzellik & Estetik ──────────────────────────────────────────
    'güzellik salonu web sitesi', 'kuaför web tasarım',
    'estetik merkezi web sitesi', 'makyaj sanatçısı web sitesi',

    // ── Sektör: Emlak & Gayrimenkul ─────────────────────────────────────────
    'emlak firması web sitesi', 'gayrimenkul web tasarım',
    'inşaat firması web sitesi', 'müteahhit web sitesi',

    // ── Sektör: Eğitim ──────────────────────────────────────────────────────
    'okul web sitesi', 'dershane web tasarım', 'özel ders web sitesi',

    // ── Genel Servis ────────────────────────────────────────────────────────
    'web tasarım', 'web sitesi yapımı', 'e-ticaret sitesi',
    'kurumsal web sitesi', 'mobil uygulama geliştirme',
    'yapay zeka web sitesi', 'Next.js web sitesi',
    'premium web tasarım', 'AI destekli web', 'ucuz web sitesi',
    'uygun fiyatlı web sitesi', 'hızlı web sitesi',
  ],

  // ── Authors & Publisher ────────────────────────────────────────────────────
  authors: [{ name: 'Bucak Yazılım', url: SITE_URL }],
  creator: 'Bucak Yazılım',
  publisher: 'Bucak Yazılım',

  // ── Canonical ─────────────────────────────────────────────────────────────
  alternates: {
    canonical: '/',
    languages: {
      'tr-TR': '/',
      'tr': '/',
    },
  },

  // ── OpenGraph ─────────────────────────────────────────────────────────────
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Yapay Zeka Destekli Web Tasarım`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bucak Yazılım — Yapay Zeka Destekli Premium Web Tasarım Stüdyosu',
        type: 'image/png',
      },
    ],
  },

  // ── Twitter / X Cards ─────────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Yapay Zeka Destekli Web Tasarım`,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
    creator: '@bucakyazilim',
    site: '@bucakyazilim',
  },

  // ── Robots / Crawlability ─────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Verification tags ─────────────────────────────────────────────────────
  // verification: {
  //   google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  //   yandex: 'YOUR_YANDEX_CODE',
  // },

  // ── App / PWA metadata ────────────────────────────────────────────────────
  applicationName: SITE_NAME,
  category: 'technology',
  classification: 'Web Tasarım ve Yazılım Hizmetleri',

  // ── Icons ─────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },

  // ── Manifest ──────────────────────────────────────────────────────────────
  manifest: '/manifest.json',
};

// ─── Viewport export (Next.js 14 best practice) ───────────────────────────────
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
    { media: '(prefers-color-scheme: light)', color: '#1e40af' },
  ],
  colorScheme: 'dark light',
};

// ─── JSON-LD Structured Data ──────────────────────────────────────────────────
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: 'Bucak Yazılım',
  alternateName: ['Bucak Yazilim', 'BucakYazilim'],
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/og-image.png`,
    width: 1200,
    height: 630,
  },
  image: `${SITE_URL}/og-image.png`,
  description:
    'Türkiye\'nin yapay zeka destekli web tasarım stüdyosu. İşletmeler için modern, hızlı ve dönüşüm odaklı web siteleri ve mobil uygulamalar geliştiriyoruz.',
  foundingDate: '2024',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bucak',
    addressRegion: 'Burdur',
    addressCountry: 'TR',
    postalCode: '15300',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 37.4597,
    longitude: 30.5966,
  },
  areaServed: [
    { '@type': 'Country', name: 'Türkiye' },
    { '@type': 'City', name: 'Bucak' },
    { '@type': 'City', name: 'Burdur' },
    { '@type': 'City', name: 'İstanbul' },
    { '@type': 'City', name: 'Ankara' },
    { '@type': 'City', name: 'İzmir' },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+90-542-812-3081',
      contactType: 'customer service',
      availableLanguage: ['Turkish', 'English'],
      contactOption: 'TollFree',
    },
  ],
  sameAs: [
    'https://wa.me/905428123081',
    // 'https://instagram.com/bucakyazilim',
    // 'https://linkedin.com/company/bucakyazilim',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Tasarım ve Yazılım Hizmetleri',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Kurumsal Web Sitesi Tasarımı',
          description: 'İşletmenize özel, modern ve SEO dostu kurumsal web sitesi',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'E-Ticaret Web Sitesi',
          description: 'WooCommerce ve Next.js tabanlı dönüşüm odaklı e-ticaret siteleri',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Mobil Uygulama Geliştirme',
          description: 'iOS ve Android için React Native mobil uygulama geliştirme',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Destekli Web Çözümleri',
          description: 'Yapay zeka entegrasyonlu, akıllı web uygulamaları',
        },
      },
    ],
  },
};

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Bucak Yazılım',
  description: SITE_DESCRIPTION,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'tr-TR',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
  dateModified: new Date().toISOString().split('T')[0],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ana Sayfa',
      item: SITE_URL,
    },
  ],
};

// ─── Layout Component ─────────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" dir="ltr" className={inter.variable}>
      <head>
        {/* DNS Prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//wa.me" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Structured Data — Organization */}
        <Script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          strategy="beforeInteractive"
        />

        {/* Structured Data — WebSite */}
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
          strategy="beforeInteractive"
        />

        {/* Structured Data — Breadcrumb */}
        <Script
          id="schema-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          strategy="beforeInteractive"
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}