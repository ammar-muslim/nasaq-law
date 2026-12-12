import Link from 'next/link';
import { site, nav } from '../lib/site';
import { services } from '../lib/services';

export default function Footer() {
  const year = '٢٠٢٦';
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="d4" style={{ marginBottom: '0.7rem' }}>{site.full}</div>
            <p className="small" style={{ maxWidth: '34ch', lineHeight: 1.9 }}>
              {site.line}. نعمل من {site.city} مع المؤسسين وأصحاب المنشآت الصغيرة في المملكة.
            </p>
          </div>

          <div>
            <div className="eyebrow eyebrow-ar" style={{ marginBottom: '0.9rem' }}>الموقع</div>
            <div className="footer-links">
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow eyebrow-ar" style={{ marginBottom: '0.9rem' }}>خدمات</div>
            <div className="footer-links">
              {services.slice(0, 5).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow eyebrow-ar" style={{ marginBottom: '0.9rem' }}>التواصل</div>
            <div className="footer-links">
              <a href={site.phoneHref} dir="ltr" style={{ display: 'inline-block' }}>{site.phone}</a>
              <a href={site.emailHref}>{site.email}</a>
              <span style={{ color: 'var(--sand-65)' }}>{site.address}</span>
              <span style={{ color: 'var(--sand-65)' }}>{site.hours}</span>
            </div>
          </div>
        </div>

        <div className="footer-mark" aria-hidden="true">{site.name}</div>

        <div className="footer-bottom">
          <span>
            © {year} {site.full} — نموذج تصميمي. الأسماء والأرقام والبريد المعروضة هنا للعرض فقط وليست
            بيانات مكتب قائم.
          </span>
          <span>
            المحتوى المنشور معلومات عامة عن الأنظمة والإجراءات، ولا يُعد استشارة قانونية لحالة بعينها.
          </span>
        </div>
      </div>
    </footer>
  );
}
