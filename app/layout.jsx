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
  },
  robots: { index: false, follow: false, nocache: true },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4F2EA' },
    { media: '(prefers-color-scheme: dark)', color: '#0B100D' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" data-theme="light">
      <body>
        <noscript>
          <style>{`[data-reveal],[data-reveal="clip"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          تخطَّ إلى المحتوى
        </a>
        <div className="grain" aria-hidden="true" />
        <div className="progress" aria-hidden="true" />
        <Header />
        <div className="nasaq-demo-ribbon" role="note">نموذج عرض تجريبي · تُعتمد بيانات المكتب والفريق والعناوين والنتائج قبل الاستخدام التجاري.</div>
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Motion />
      </body>
    </html>
  );
}
