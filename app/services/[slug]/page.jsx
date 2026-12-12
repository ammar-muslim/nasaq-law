import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '../../../lib/services';
import Prose from '../../../components/Prose';
import CtaBand from '../../../components/CtaBand';
import { site } from '../../../lib/site';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.title, description: s.excerpt };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const idx = services.findIndex((x) => x.slug === slug);
  const next = services[(idx + 1) % services.length];
  const related = services.filter((x) => x.slug !== slug && x.group === s.group).slice(0, 3);
  const fill = services.filter((x) => x.slug !== slug && x.group !== s.group).slice(0, 3 - related.length);
  const alsoSee = [...related, ...fill];

  return (
    <>
      <header className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="wrap">
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="eyebrow">{s.en}</span>
            <span className="tag">{s.group}</span>
          </div>
          <h1 className="display d2" style={{ margin: '1.1rem 0 1.2rem', maxWidth: '22ch' }}>
            {s.title}
          </h1>
          <p className="lede" style={{ maxWidth: '52ch' }}>
            {s.lead}
          </p>
        </div>
      </header>

      <section style={{ paddingBottom: 'clamp(56px, 8vw, 100px)' }}>
        <div className="wrap detail-grid">
          <Prose items={s.body} />

          <aside className="detail-aside">
            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">ماذا يشمله النطاق</span>
              <ul className="checklist">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>

            <div className="card aside-card">
              <dl style={{ margin: 0 }}>
                <div className="kv">
                  <dt>المخرجات</dt>
                  <dd style={{ textAlign: 'left' }}>{s.deliver}</dd>
                </div>
                <div className="kv">
                  <dt>مدة التسليم</dt>
                  <dd>{s.days}</dd>
                </div>
                <div className="kv">
                  <dt>السعر</dt>
                  <dd>يُحدد بعد المكالمة</dd>
                </div>
              </dl>
              <Link href="/contact" className="btn btn--solid" style={{ justifyContent: 'center' }}>
                اطلب هذه الخدمة <span className="arr">←</span>
              </Link>
              <a href={site.whatsapp} className="btn" style={{ justifyContent: 'center' }} target="_blank" rel="noopener noreferrer">
                اسأل على واتساب
              </a>
            </div>

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">خدمات قريبة من هذه</span>
              <ul className="aside-links">
                {alsoSee.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/services/${r.slug}`}>
                      <span>{r.title}</span>
                      <span className="aside-links__days">{r.days}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">متى تحتاجها</span>
              <ul className="checklist checklist--dash">
                {s.when.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="rule" style={{ marginBottom: '1.6rem' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/services" className="link-u">
              كل الخدمات <span>←</span>
            </Link>
            <Link href={`/services/${next.slug}`} className="link-u">
              الخدمة التالية: {next.title} <span>←</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            نطاق وسعر
            <br />
            قبل أي عمل.
          </>
        }
        text="أرسل وصفًا قصيرًا لمسألتك، ونرد بورقة نطاق تحدد ما نعمله، والمدة، والسعر، وما نحتاجه منك."
      />
    </>
  );
}
