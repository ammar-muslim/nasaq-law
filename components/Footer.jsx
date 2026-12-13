import Link from 'next/link';
import { site, nav } from '../lib/site';
import { services } from '../lib/services';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="d4" style={{ marginBottom: '.7rem' }}>{site.full}</div>
            <p className="small" style={{ maxWidth: '34ch' }}>
              {site.line}. نعمل من {site.city} مع المؤسسين وأصحاب المنشآت الصغيرة في المملكة.
            </p>
            <p className="small" style={{ marginTop: '.8rem' }}>
              <a href={site.emailHref} className="link-u">{site.email}</a>
            </p>
          </div>

          <div>
            <div className="eyebrow eyebrow-ar" style={{ marginBottom: '.9rem' }}>الصفحات</div>
            <div className="footer-links">
              {nav.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}
              <Link href="/careers">وظائف</Link>
              <Link href="/privacy">سياسة الخصوصية</Link>
            </div>
          </div>

          <div>
            <div className="eyebrow eyebrow-ar" style={{ marginBottom: '.9rem' }}>مجالات العمل</div>
            <div className="footer-links">
              {services.slice(0, 5).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow eyebrow-ar" style={{ marginBottom: '.9rem' }}>المكتب</div>
            <div className="footer-links">
              <span>{site.address}</span>
              <span>{site.hours}</span>
              <span>{site.hoursNote}</span>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">الخريطة</a>
            </div>
          </div>
        </div>

        <div className="footer-mark" aria-hidden="true">{site.name}</div>

        <div className="footer-bottom">
          <span>© ٢٠٢٦ {site.full} — جميع الحقوق محفوظة.</span>
          <span>المحتوى المنشور معلومات عامة عن الأنظمة والإجراءات، ولا يُعد استشارة قانونية لحالة بعينها.</span>
        </div>
      </div>
    </footer>
  );
}
