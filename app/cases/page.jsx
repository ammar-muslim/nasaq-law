import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { cases } from '../../lib/cases';

export const metadata = {
  title: 'الملفات',
  description: 'أمثلة توضيحية تشرح طريقة فحص المسائل القانونية والأسئلة التي تسبق اختيار المسار المناسب.',
};

export default function CasesPage() {
  return (
    <>
      <PageHead
        eyebrow="الملفات"
        title={<>قراءة المسألة،<br />قبل اختيار المسار.</>}
        lede="السيناريوهات التالية لأغراض العرض والتوضيح فقط. لا تمثل قضايا حقيقية أو نتائج حققها المكتب."
        meta={[[ 'النوع', 'سيناريوهات توضيحية' ], [ 'المدة', 'تختلف بحسب الوقائع' ], [ 'الغرض', 'شرح منهج الفحص' ]]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(1.6rem,4vw,3rem)' }}>
          {cases.map((c, i) => (
            <article key={c.slug} className="card" data-reveal style={{ '--i': i, padding: 'clamp(1.3rem,3vw,2.2rem)' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <span className="num-latin" style={{ color: 'var(--lime)', fontSize: '.8rem', paddingTop: '.4rem' }}>0{i + 1}</span>
                <div style={{ flex: '1 1 260px' }}>
                  <h2 className="d3" style={{ margin: '0 0 .4rem' }}>{c.title}</h2>
                  <p className="small" style={{ margin: 0, color: 'var(--lime)' }}>{c.sector}</p>
                </div>
              </div>

              <dl className="case-facts">
                <div><dt className="small" style={{ color: 'var(--fg-45)' }}>الحجم</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{c.size}</dd></div>
                <div><dt className="small" style={{ color: 'var(--fg-45)' }}>المدة</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{c.duration}</dd></div>
                <div><dt className="small" style={{ color: 'var(--fg-45)' }}>النتيجة</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{c.result}</dd></div>
              </dl>

              <p style={{ margin: '1.4rem 0 0', fontSize: '1.02rem', lineHeight: 1.9, color: 'var(--fg)' }}>{c.summary}</p>

              <div className="prose" style={{ marginTop: '1rem' }}>
                {c.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>

              <div style={{ marginTop: '1rem' }}>
                <span className="eyebrow eyebrow-ar">ما قد يشمله الفحص</span>
                <ul style={{ listStyle: 'none', margin: '.8rem 0 0', padding: 0, display: 'grid', gap: '.5rem' }}>
                  {c.did.map((d) => (
                    <li key={d} style={{ display: 'flex', gap: '.5rem', fontSize: '.9rem', color: 'var(--fg-70)' }}>
                      <span style={{ width: 6, height: 6, background: 'var(--lime)', borderRadius: 1, flex: 'none', marginTop: '.6em' }} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ marginTop: '1.3rem' }}>
                <Link href={`/cases/${c.slug}`} className="link-u">الملف كامل بالسرد <span>←</span></Link>
              </div>
            </article>
          ))}

          <p className="small" style={{ maxWidth: '62ch', color: 'var(--fg-45)' }}>
            تختلف كل مسألة بحسب الوقائع والمستندات والأنظمة ذات الصلة. يبدأ التقييم من الملف الفعلي قبل تحديد الخيارات أو الخطوات المناسبة.
          </p>

          <div>
            <Link href="/contact" className="link-u">ناقش مسألة مشابهة <span>←</span></Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={<>ملفك ليس<br />نسخة من غيره.</>}
        text="في المكالمة الأولى نسمع تفاصيل مسألتك، ونقول بصراحة إن كان لدينا ما يفيدك أو أن الأفضل لك جهة أخرى."
      />
    </>
  );
}
