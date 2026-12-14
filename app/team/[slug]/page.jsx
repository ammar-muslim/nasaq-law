import Link from 'next/link';
import { notFound } from 'next/navigation';
import { team } from '../../../lib/team';
import { site } from '../../../lib/site';
import CtaBand from '../../../components/CtaBand';

export function generateStaticParams() {
  return team.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = team.find((x) => x.slug === slug);
  if (!p) return {};
  const title = p.name;
  const description = `${p.focus} — نموذج تعريفي تجريبي، تُضاف بيانات المحامي بعد اعتمادها.`;
  const url = `https://ammar-muslim.github.io/nasaq-law/team/${slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} — ${site.name}`, description, url, type: 'profile' },
    twitter: { card: 'summary', title: `${title} — ${site.name}`, description },
  };
}

export default async function PersonPage({ params }) {
  const { slug } = await params;
  const p = team.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = team.filter((x) => x.slug !== slug);

  return (
    <>
      <header className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="wrap page-head__grid">
          <div>
            <span className="eyebrow">مسار مهني — نموذج تجريبي</span>
            <h1 className="display d2" style={{ margin: '1.1rem 0 1.2rem' }} data-reveal>{p.name}</h1>
            <p className="lede" data-reveal>{p.focus}</p>
          </div>
          <dl className="page-head__facts" data-reveal>
            <div className="page-head__fact"><dt>الخبرة</dt><dd>{p.years}</dd></div>
            <div className="page-head__fact"><dt>اللغات</dt><dd>{p.langs}</dd></div>
            <div className="page-head__fact"><dt>المجال</dt><dd>{p.focus.split('،')[0]}</dd></div>
          </dl>
        </div>
      </header>

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap detail-grid detail-grid--team">
          <div className="prose" data-reveal>
            <p>{p.bio}</p>
            <h2>ما يتولاه في الملفات</h2>
            <p>{p.detail}</p>
            <h2>قبل نَسَق</h2>
            <p>{p.prior}</p>
          </div>

          <aside className="detail-aside" data-reveal>
            <div className="card">
              <span className="eyebrow eyebrow-ar">تواصل مباشر</span>
              <p className="small" style={{ marginTop: '.8rem' }}>المكالمة الأولى مع من سيتولى الملف، لا مع موظف استقبال.</p>
              <div style={{ display: 'grid', gap: '.5rem', marginTop: '.9rem' }}>
                <Link href="/contact" className="btn btn--solid" style={{ justifyContent: 'center' }}>احجز مكالمة <span className="arr">←</span></Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn" style={{ justifyContent: 'center' }}>واتساب</a>
              </div>
            </div>

            <div className="card">
              <span className="eyebrow eyebrow-ar">بقية الفريق</span>
              <div style={{ display: 'grid', gap: '.6rem', marginTop: '.8rem' }}>
                {others.map((o) => (
                  <Link key={o.slug} href={`/team/${o.slug}`} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', fontSize: '.88rem' }}>
                    <span>{o.name}</span>
                    <span style={{ color: 'var(--fg-45)', fontSize: '.76rem' }}>{o.focus.split('،')[0]}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={<>ابدأ من مسألة<br />واحدة واضحة.</>}
        text="عشرون دقيقة تكفي لنعرف إن كنا مناسبين للمسألة، وما الخطوة التالية إن لم نكن."
      />
    </>
  );
}
