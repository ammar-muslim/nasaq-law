import Link from 'next/link';
import { site } from '../lib/site';

export const metadata = { title: 'الصفحة غير موجودة' };

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 'calc(var(--header-h) + clamp(3rem,10vw,7rem))', minHeight: '78vh' }}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap" style={{ position: 'relative' }}>
        <span className="eyebrow">خطأ ٤٠٤</span>
        <h1 className="display d1" style={{ margin: '1rem 0 1.2rem' }}>
          الصفحة
          <br />
          غير موجودة<span className="accent">.</span>
        </h1>
        <p className="lede" style={{ maxWidth: '44ch' }}>
          الرابط قديم أو مكتوب خطأ. من هنا تصل إلى ما تبحث عنه: المجالات، أو الملفات، أو صفحة التواصل.
        </p>
        <div className="hero__cta">
          <Link href="/" className="btn btn--solid">الرئيسية <span className="arr">←</span></Link>
          <Link href="/services" className="btn">المجالات</Link>
          <Link href="/contact" className="btn">تواصل</Link>
        </div>
        <p className="small" style={{ marginTop: '2rem', color: 'var(--fg-45)' }}>
          أو راسلنا مباشرة: <a href={site.emailHref} className="link-u">{site.email}</a>
        </p>
      </div>
    </section>
  );
}
