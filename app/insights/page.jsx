import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { articles } from '../../lib/articles';
import { img } from '../../lib/site';

export const metadata = {
  title: 'مقالات',
  description: 'مقالات عن العقود، والتأسيس، وعلاقات العمل: ما نراه فعليًا في ملفات المنشآت الصغيرة.',
};

export default function InsightsPage() {
  return (
    <>
      <PageHead
        meta={[['المقالات', '٣'], ['المواضيع', 'عقود · تأسيس · عمل'], ['المصدر', 'من ملفاتنا']]}
        eyebrow="مقالات"
        title={
          <>
            ما نكتبه،
            <br />
            وما نراه في الملفات.
          </>
        }
        lede="ثلاثة مقالات مكتوبة من أسئلة متكررة في المكالمات الأولى، لا من قوالب تسويقية."
      />

      <section style={{ paddingBottom: 'clamp(56px, 8vw, 100px)' }}>
        <div className="wrap">
          <div className="articles-grid">
            {articles.map((p, i) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="article-card" data-reveal style={{ '--d': `${i * 70}ms` }}>
                <div className="article-card__media">
                  <img src={img(p.cover)} alt="" width="900" height="600" loading="lazy" />
                </div>
                <div className="article-card__body">
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="tag">{p.tag}</span>
                    <span className="small num-latin">{p.dateISO}</span>
                  </div>
                  <h2 className="d4" style={{ margin: '0.9rem 0 0.5rem' }}>
                    {p.title}
                  </h2>
                  <p className="muted" style={{ margin: 0, lineHeight: 1.85 }}>
                    {p.excerpt}
                  </p>
                  <span className="small" style={{ marginTop: '1rem', display: 'block' }}>
                    {p.read}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
