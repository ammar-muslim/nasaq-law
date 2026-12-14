import Link from 'next/link';
import PageHead from '../../../components/PageHead';
import CtaBand from '../../../components/CtaBand';
import { cases, caseBySlug } from '../../../lib/cases';
import { site } from '../../../lib/site';

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) return { title: 'مسألة قانونية' };
  const url = `https://ammar-muslim.github.io/nasaq-law/cases/${slug}/`;
  return {
    title: c.title,
    description: c.summary,
    alternates: { canonical: url },
    openGraph: { title: `${c.title} — ${site.name}`, description: c.summary, url, type: 'article' },
    twitter: { card: 'summary', title: `${c.title} — ${site.name}`, description: c.summary },
  };
}

export default async function CasePage({ params }) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  const i = cases.findIndex((x) => x.slug === slug);
  const prev = cases[i - 1];
  const next = cases[i + 1];

  if (!c) {
    return (
      <section className="section">
        <div className="wrap">
          <h1 className="display d2">المسألة غير موجودة.</h1>
          <p className="lede">ربما تغيّر الرابط. <Link href="/cases" className="link-u">ارجع إلى المسائل القانونية</Link>.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHead
        eyebrow={`مسألة ${String(i + 1).padStart(2, '0')} · ${c.sector}`}
        title={c.title}
        lede={c.summary}
        meta={[[ 'المجال', c.sector ], [ 'المدة', c.duration ], [ 'محاور الفحص', c.size ]]}
      />

      <section style={{ paddingBottom: 'clamp(2rem,4vw,3rem)' }}>
        <div className="wrap">
          <div className="prose" data-reveal style={{ maxWidth: '72ch' }}>
            {c.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="step-detail" data-reveal>
            <div>
              <span className="eyebrow eyebrow-ar">ما قد يشمله الفحص</span>
              <ul className="price-list" style={{ marginTop: '.8rem' }}>
                {c.did.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
            <div>
              <span className="eyebrow eyebrow-ar">اعتبارات مهمة</span>
              <ul className="price-list price-list--no" style={{ marginTop: '.8rem' }}>
                {c.limits.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </div>

          <div className="case-nav" style={{ marginTop: 'clamp(1.6rem,4vw,2.6rem)' }}>
            {prev ? (
              <Link href={`/cases/${prev.slug}`} className="link-u">← المسألة السابقة: {prev.title}</Link>
            ) : <Link href="/cases" className="link-u">← كل المسائل</Link>}
            {next ? (
              <Link href={`/cases/${next.slug}`} className="link-u">المسألة التالية: {next.title} ←</Link>
            ) : <Link href="/cases" className="link-u">كل المسائل ←</Link>}
          </div>
          <p className="small" style={{ marginTop: '1.6rem', maxWidth: '62ch', color: 'var(--fg-45)' }}>
            تُحدد المعالجة والخيارات بعد مراجعة المستندات والوقائع والأنظمة ذات الصلة.
          </p>
        </div>
      </section>

      <CtaBand
        title={<>هل تواجه مسألة<br />تحتاج إلى فحص؟</>}
        text="ابدأ بوصف الوقائع المتاحة، ثم نحدد المعلومات اللازمة قبل الاتفاق على نطاق العمل."
      />
    </>
  );
}
