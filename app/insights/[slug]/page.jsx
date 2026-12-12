import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '../../../lib/articles';
import Prose from '../../../components/Prose';
import CtaBand from '../../../components/CtaBand';
import { img } from '../../../lib/site';

export function generateStaticParams() {
  return articles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = articles.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const p = articles.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <article>
        <header className="page-head">
          <div className="page-head__bg" aria-hidden="true" />
          <div className="wrap">
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="tag">{p.tag}</span>
              <span className="small num-latin">{p.dateISO}</span>
              <span className="small">{p.read}</span>
            </div>
            <h1 className="display d2" style={{ margin: '1.2rem 0 1.1rem', maxWidth: '26ch' }}>
              {p.title}
            </h1>
            <p className="lede" style={{ maxWidth: '58ch' }}>
              {p.excerpt}
            </p>
          </div>
        </header>

        <div className="wrap">
          <div className="article-cover" data-reveal="clip">
            <img src={img(p.cover)} alt="" width="1600" height="900" decoding="async" fetchPriority="high" />
          </div>
        </div>

        <div className="wrap article-body article-layout">
          <div className="article-main">
            <Prose items={p.body} />
          </div>

          <aside className="article-toc">
            <span className="small" style={{ letterSpacing: '0.14em' }}>المحتوى</span>
            <ol>
              {p.body
                .map((raw, i) => ({ raw, i }))
                .filter(({ raw }) => raw.startsWith('## '))
                .map(({ raw, i }) => (
                  <li key={i}>
                    <a href={`#h-${i}`}>{raw.slice(3)}</a>
                  </li>
                ))}
            </ol>
            <div className="article-toc__foot">
              <span className="small num-latin">{p.dateISO}</span>
              <span className="small">{p.read}</span>
            </div>
          </aside>
          <div className="article-foot">
            <Link href="/insights" className="link-u">
              كل المقالات <span>←</span>
            </Link>
            <p className="small" style={{ margin: 0 }}>
              ما ورد في هذا المقال معلومات عامة عن الأنظمة والإجراءات، ولا يُعد استشارة قانونية لحالة بعينها.
            </p>
          </div>
        </div>
      </article>

      <CtaBand
        eyebrow="هل مسألتك مشابهة؟"
        title={
          <>
            ابدأ بمكالمة،
            <br />
            لا باستشارة طويلة.
          </>
        }
        text="عشرون دقيقة تكفي لنعرف نوع المسألة وما تحتاجه، ونقول لك إن كانت تحتاج عملًا مكتوبًا أم جوابًا سريعًا."
      />
    </>
  );
}
