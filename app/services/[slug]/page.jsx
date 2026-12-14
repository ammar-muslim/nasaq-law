import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '../../../lib/services';
import { site } from '../../../lib/site';
import CtaBand from '../../../components/CtaBand';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  const url = `https://ammar-muslim.github.io/nasaq-law/services/${slug}/`;
  return {
    title: s.title,
    description: s.excerpt,
    alternates: { canonical: url },
    openGraph: { title: `${s.title} — ${site.name}`, description: s.excerpt, url, type: 'website' },
    twitter: { card: 'summary', title: `${s.title} — ${site.name}`, description: s.excerpt },
  };
}

function Body({ lines = [] }) {
  const blocks = [];
  let list = [];
  const flushList = () => {
    if (list.length) {
      blocks.push({ type: 'list', items: [...list] });
      list = [];
    }
  };
  for (const line of lines) {
    if (line.startsWith('- ')) {
      list.push(line.slice(2));
      continue;
    }
    flushList();
    if (line.startsWith('## ')) blocks.push({ type: 'heading', text: line.slice(3) });
    else if (line.trim()) blocks.push({ type: 'paragraph', text: line });
  }
  flushList();
  return (
    <div className="prose service-prose">
      {blocks.map((block, index) => {
        if (block.type === 'heading') return <h2 key={index}>{block.text}</h2>;
        if (block.type === 'list') return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const idx = services.findIndex((x) => x.slug === slug);
  const others = services.filter((x) => x.slug !== slug);
  const related = [...others.filter((x) => x.group === s.group), ...others.filter((x) => x.group !== s.group)].slice(0, 3);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <header className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="wrap page-head__grid">
          <div>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="eyebrow">{s.en}</span>
              <span className="tag">{s.group}</span>
            </div>
            <h1 className="display d2" style={{ margin: '1.1rem 0 1.2rem', maxWidth: '22ch' }} data-reveal>{s.title}</h1>
            <p className="lede" data-reveal>{s.lead}</p>
          </div>
          <dl className="page-head__facts" data-reveal>
            <div className="page-head__fact"><dt>المدة</dt><dd>{s.days}</dd></div>
            <div className="page-head__fact"><dt>المخرجات</dt><dd>{s.deliver}</dd></div>
            <div className="page-head__fact"><dt>السعر</dt><dd>يحدد بعد المكالمة</dd></div>
          </dl>
        </div>
      </header>

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap detail-grid">
          <div data-reveal><Body lines={s.body} /></div>

          <aside className="detail-aside" data-reveal>
            <div className="card">
              <span className="eyebrow eyebrow-ar">ماذا يشمل النطاق</span>
              <ul style={{ listStyle: 'none', margin: '.9rem 0 0', padding: 0, display: 'grid', gap: '.55rem' }}>
                {s.items.map((it) => (
                  <li key={it} style={{ display: 'flex', gap: '.5rem', fontSize: '.88rem', color: 'var(--fg-70)' }}>
                    <span style={{ width: 6, height: 6, background: 'var(--lime)', borderRadius: 1, flex: 'none', marginTop: '.62em' }} />
                    {it}
                  </li>
                ))}
              </ul>
              <div className="rule" style={{ margin: '1.1rem 0' }} />
              <div className="kv"><dt>التسليم</dt><dd>{s.days}</dd></div>
              <div className="kv"><dt>السعر</dt><dd>يحدد بعد المكالمة</dd></div>
              <div style={{ display: 'grid', gap: '.5rem', marginTop: '1rem' }}>
                <Link href="/contact" className="btn btn--solid" style={{ justifyContent: 'center' }}>اطلب هذه الخدمة <span className="arr">←</span></Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn" style={{ justifyContent: 'center' }}>اسأل على واتساب</a>
              </div>
            </div>

            <div className="card">
              <span className="eyebrow eyebrow-ar">متى تحتاجها</span>
              <p className="small" style={{ marginTop: '.8rem' }}>{Array.isArray(s.when) ? s.when.join(' · ') : s.when}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">مجالات قريبة</span>
              <h2 className="display d2" data-reveal>قد تحتاج<br />واحدة من هذه.</h2>
            </div>
          </div>
          <div className="posts">
            {related.map((r, i) => (
              <Link href={`/services/${r.slug}`} className="card" key={r.slug} data-reveal style={{ '--i': i }}>
                <span className="tag">{r.group}</span>
                <h3 className="d3" style={{ margin: '.7rem 0 .6rem' }}>{r.title}</h3>
                <p className="small" style={{ margin: 0 }}>{r.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '.78rem', color: 'var(--fg-45)' }}>
                  <span>{r.days}</span>
                  <span>التفاصيل ←</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.6rem' }}>
            المجال التالي في القائمة: <Link href={`/services/${next.slug}`} className="link-u">{next.title} <span>←</span></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={<>نطاق مكتوب<br />قبل أي عمل.</>}
        text="مكالمة عشرون دقيقة تحدد إن كانت المسألة داخل نطاق عملنا، ثم تستلم ورقة نطاق وسعر قبل البدء."
      />
    </>
  );
}
