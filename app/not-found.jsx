import Link from 'next/link';

export const metadata = { title: 'الصفحة غير موجودة' };

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 'calc(var(--header-h) + 80px)', minHeight: '70vh' }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="display d2" style={{ margin: '1.1rem 0 1.2rem' }}>
          هذه الصفحة
          <br />
          غير موجودة.
        </h1>
        <p className="lede" style={{ maxWidth: '46ch' }}>
          ربما تغيّر الرابط أو حُذفت الصفحة. يمكنك العودة إلى الرئيسية أو استعراض الخدمات.
        </p>
        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <Link href="/" className="btn btn--solid">الرئيسية <span className="arr">←</span></Link>
          <Link href="/services" className="btn">الخدمات</Link>
        </div>
      </div>
    </section>
  );
}
