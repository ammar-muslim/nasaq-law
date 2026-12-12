import './fonts.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Motion from '../components/Motion';
import WhatsAppFab from '../components/WhatsAppFab';
import { site } from '../lib/site';

export const metadata = {
  metadataBase: new URL('https://ammar-muslim.github.io'),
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
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#14110F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <noscript>
          <style>{`[data-reveal],[data-reveal="clip"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          تخطَّ إلى المحتوى
        </a>
        <div className="grain" aria-hidden="true" />
        <div className="demo-bar" role="note">
          <span className="demo-bar__dot" aria-hidden="true" />
          <span>نموذج تصميمي — أسماء وبيانات افتراضية</span>
        </div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Motion />
      </body>
    </html>
  );
}
