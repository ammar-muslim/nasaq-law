import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { articles } from '../../lib/articles';

export const metadata = {
  title: 'مقالات',
  description: 'مقالات من عملنا اليومي: العقود، وعلاقات العمل، وحماية البيانات، وقرارات التأسيس.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/insights/' },
};

export default function InsightsPage() {
  return (
    <>
      <PageHead
        eyebrow="مقالات"
        title={<>ما نكتبه،<br />وما نراه في الملفات.</>}
        lede="لا ننشر ملخصات أنظمة. نكتب عن الأسئلة التي تتكرر في الملفات، وعن القرار الذي كان يمكن اتخاذه قبل المشكلة."
        meta={[['المقالات', '٣'], ['المدة', '٦ – ٩ دقائق'], ['التحديث', 'شهري']]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gap: '1rem' }}>
            {articles.map((ar, i) => (
              <Link href={`/insights/${ar.slug}`} className="card" key={ar.slug} data-reveal style={{ '--i': i, display: 'grid', gap: '.7rem' }}>
                <span className="post-card__meta"><span>{ar.tag}</span><span>·</span><span>{ar.date}</span><span>·</span><span>{ar.read}</span></span>
                <h2 className="d3" style={{ margin: 0 }}>{ar.title}</h2>
                <p className="small" style={{ margin: 0, maxWidth: '70ch' }}>{ar.excerpt}</p>
                <span className="link-u" style={{ alignSelf: 'start', marginTop: '.3rem' }}>اقرأ المقال <span>←</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>سؤال من مقال<br />يستحق مكالمة.</>}
        text="لو كان في مقال سؤال يشبه ملفك، اكتبه في المكالمة الأولى وسنجيب عليه بصراحة، حتى لو كان الجواب «لا تحتاج محاميًا»."
      />
    </>
  );
}
