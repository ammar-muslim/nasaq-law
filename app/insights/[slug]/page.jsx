import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '../../../lib/articles';
import { site } from '../../../lib/site';
import CtaBand from '../../../components/CtaBand';

export function generateStaticParams() {
  return articles.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ar = articles.find((x) => x.slug === slug);
  if (!ar) return {};
  const url = `https://ammar-muslim.github.io/nasaq-law/insights/${slug}/`;
  return {
    title: ar.title,
    description: ar.excerpt,
    alternates: { canonical: url },
    openGraph: { title: `${ar.title} — ${site.name}`, description: ar.excerpt, url, type: 'article' },
    twitter: { card: 'summary_large_image', title: `${ar.title} — ${site.name}`, description: ar.excerpt },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const ar = articles.find((x) => x.slug === slug);
  if (!ar) notFound();
  const others = articles.filter((x) => x.slug !== slug);

  return (
    <>
      <article>
        <header className="page-head">
          <div className="page-head__bg" aria-hidden="true" />
          <div className="wrap" style={{ position: 'relative' }}>
            <span className="eyebrow">{ar.tag}</span>
            <h1 className="display d2" style={{ margin: '1.1rem 0 1.2rem', maxWidth: '26ch' }} data-reveal>{ar.title}</h1>
            <p className="lede" data-reveal>{ar.excerpt}</p>
            <div className="post-card__meta" style={{ marginTop: '1.2rem' }}>
              <span>{ar.date}</span><span>·</span><span>{ar.read}</span><span>·</span><span>{site.name}</span>
            </div>
          </div>
        </header>

        <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
          <div className="wrap detail-grid detail-grid--post">
            <div className="prose" data-reveal>
              {ar.body.map((l, i) => (l.startsWith('## ') ? <h2 key={i}>{l.slice(3)}</h2> : <p key={i}>{l}</p>))}
            </div>

            <aside className="detail-aside" data-reveal>
              <div className="card">
                <span className="eyebrow eyebrow-ar">مقالات أخرى</span>
                <div style={{ display: 'grid', gap: '.8rem', marginTop: '.9rem' }}>
                  {others.map((o) => (
                    <Link key={o.slug} href={`/insights/${o.slug}`} style={{ display: 'grid', gap: '.2rem' }}>
                      <span style={{ fontSize: '.92rem', fontWeight: 600 }}>{o.title}</span>
                      <span style={{ fontSize: '.75rem', color: 'var(--fg-45)' }}>{o.read}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="card">
                <span className="eyebrow eyebrow-ar">مسألة مشابهة؟</span>
                <p className="small" style={{ marginTop: '.7rem' }}>مكالمة عشرون دقيقة، وقرار مكتوب بعدها.</p>
                <Link href="/contact" className="btn btn--solid" style={{ justifyContent: 'center', marginTop: '.9rem' }}>احجز مكالمة <span className="arr">←</span></Link>
              </div>
            </aside>
          </div>
        </section>
      </article>

      <CtaBand
        title={<>المقال يشرح.<br />الملف يحتاج قرارًا.</>}
        text="لو كان في مقالك سؤال يخص ملفك، اكتبه في المكالمة الأولى. نجيب بصراحة حتى لو كان الجواب «لا تحتاج محاميًا»."
      />
    </>
  );
}
