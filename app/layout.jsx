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
  robots: { index: false, follow: false, nocache: true },
};

export const viewport = {
  themeColor: '#14110F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Readex+Pro:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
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
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Motion />
      </body>
    </html>
  );
}
