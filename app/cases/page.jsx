import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { cases } from '../../lib/cases';

export const metadata = {
  title: 'المسائل القانونية',
  description: 'مجالات قانونية في الشركات والتوريد والعمل، مع توضيح عناصر الفحص والمستندات ذات الصلة.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/cases/' },
};

export default function CasesPage() {
  return (
    <>
      <PageHead
        eyebrow="المسائل القانونية"
        title={<>فهم المسألة،<br />قبل اختيار المسار.</>}
        lede="محاور عملية تساعد على ترتيب الوقائع والمستندات وتحديد الأسئلة التي تسبق اختيار الإجراء المناسب."
        meta={[[ 'المجالات', 'الشركات والتوريد والعمل' ], [ 'المدة', 'بحسب نطاق المسألة' ], [ 'التركيز', 'الوقائع والمستندات' ]]}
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
                <div><dt className="small" style={{ color: 'var(--fg-45)' }}>نطاق المسألة</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{c.size}</dd></div>
                <div><dt className="small" style={{ color: 'var(--fg-45)' }}>المدة</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{c.duration}</dd></div>
                <div><dt className="small" style={{ color: 'var(--fg-45)' }}>محاور المعالجة</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{c.result}</dd></div>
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
                <Link href={`/cases/${c.slug}`} className="link-u">تفاصيل المسألة <span>←</span></Link>
              </div>
            </article>
          ))}

          <p className="small" style={{ maxWidth: '62ch', color: 'var(--fg-45)' }}>
            تُحدد المعالجة بعد مراجعة الوقائع والمستندات والأنظمة ذات الصلة، ولا يمكن استنتاج نتيجة ملف من وصف عام.
          </p>
          <div><Link href="/contact" className="link-u">ناقش مسألتك <span>←</span></Link></div>
        </div>
      </section>

      <CtaBand
        title={<>كل مسألة لها<br />وقائعها ومستنداتها.</>}
        text="ابدأ بوصف ما حدث، ثم نحدد المعلومات اللازمة لفهم المسألة والخيارات المتاحة."
      />
    </>
  );
}
