import './fonts.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Motion from '../components/Motion';
import WhatsAppFab from '../components/WhatsAppFab';
import { site } from '../lib/site';

export const metadata = {
  metadataBase: new URL('https://ammar-muslim.github.io/nasaq-law/'),
  title: {
    default: `${site.full} — ${site.line}`,
    template: `%s — ${site.name}`,
  },
  description: site.intro,
  keywords: ['محاماة', 'جدة', 'تأسيس شركات', 'عقود تجارية', 'علاقات عمل', 'امتثال', 'علامات تجارية'],
  openGraph: {
    title: `${site.full} — ${site.line}`,
    description: site.intro,
    type: 'website',
    locale: 'ar_SA',
    url: 'https://ammar-muslim.github.io/nasaq-law/',
    images: [{ url: 'https://ammar-muslim.github.io/nasaq-law/images/band.jpg', width: 2000, height: 1333, alt: 'مبنى مكتبي حجري بواجهة زجاجية — مقر عمل نَسَق للمحاماة' }],
  },
  twitter: { card: 'summary_large_image', title: `${site.full} — ${site.line}`, description: site.intro, images: ['https://ammar-muslim.github.io/nasaq-law/images/band.jpg'] },
  robots: { index: false, follow: false, nocache: true },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EEF0F4' },
    { media: '(prefers-color-scheme: dark)', color: '#080B12' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'شركة نَسَق للمحاماة',
    alternateName: 'نَسَق',
    url: 'https://ammar-muslim.github.io/nasaq-law/',
    email: 'ammarsbus@gmail.com',
    address: { '@type': 'PostalAddress', addressLocality: 'جدة', addressCountry: 'SA' },
    areaServed: 'SA',
    serviceType: [
      'تأسيس الشركات وهيكلتها',
      'اتفاقيات الشركاء والحوكمة',
      'العقود التجارية',
      'علاقات العمل',
      'الامتثال وحماية البيانات',
      'العلامات التجارية والملكية الفكرية',
      'المطالبات والتحصيل',
      'المنازعات والتقاضي التجاري'
    ]
  };
  return (
    <html lang="ar" dir="rtl" data-theme="light">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <noscript>
          <style>{`[data-reveal],[data-reveal="clip"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          تخطَّ إلى المحتوى
        </a>
        <div className="grain" aria-hidden="true" />
        <div className="progress" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Motion />
      </body>
    </html>
  );
}
