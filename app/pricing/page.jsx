import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import Marquee from '../../components/Marquee';
import { packages, priceFactors, priceFaqs } from '../../lib/pricing';

export const metadata = {
  title: 'الأسعار',
  description: 'أسعار خدمات نَسَق القانونية: كيف تُحدد الأتعاب والمدد بحسب نطاق كل تكليف، وما يشمله العرض وما لا يشمله قبل البدء.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/pricing/' },
};

export default function PricingPage() {
  return (
    <>
      <PageHead
        eyebrow="الأسعار"
        title={<>نطاق واضح،<br />قبل أن تبدأ.</>}
        lede="تُعرض الخدمات بحسب طبيعة الاحتياج. تُحدد الأتعاب والمدة والمخرجات بعد مراجعة المسألة، وتُرسل في عرض مكتوب قبل أي التزام."
        meta={[[ 'الخدمات', '٤ أنواع' ], [ 'المدة', 'تُحدد بحسب النطاق' ], [ 'الأتعاب', 'عرض مكتوب' ]]}
      />

      <section style={{ paddingBottom: 'clamp(2rem,4vw,3rem)' }}>
        <div className="wrap">
          <div className="price-grid">
            {packages.map((p, i) => (
              <article className={`price-card${i === 1 ? ' price-card--hero' : ''}`} key={p.slug} data-reveal style={{ '--i': i }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem' }}>
                  <span className="price-card__n">{p.n}</span>
                  <span className="eyebrow">{p.en}</span>
                </div>

                <h2 className="d3" style={{ margin: 0 }}>{p.title}</h2>
                <p className="small" style={{ margin: 0 }}>{p.bestFor}</p>

                <div>
                  <div className="price-card__price">{p.price}</div>
                  <div className="price-card__note">{p.priceNote}</div>
                </div>

                <dl className="price-meta">
                  <div><dt className="small" style={{ color: 'var(--fg-45)' }}>التسليم</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{p.delivery}</dd></div>
                  <div><dt className="small" style={{ color: 'var(--fg-45)' }}>المراجعات</dt><dd className="small" style={{ margin: '.3rem 0 0', color: 'var(--fg)' }}>{p.revisions}</dd></div>
                </dl>

                <div>
                  <span className="eyebrow eyebrow-ar">ما تشمله</span>
                  <ul className="price-list" style={{ marginTop: '.7rem' }}>
                    {p.includes.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>

                <div>
                  <span className="eyebrow eyebrow-ar">ما لا تشمله</span>
                  <ul className="price-list price-list--no" style={{ marginTop: '.7rem' }}>
                    {p.excludes.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>

                <Link href="/contact" className="btn btn--solid" style={{ justifySelf: 'start', marginTop: '.4rem' }}>
                  استفسر عن هذه الخدمة <span className="arr">←</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={['سعر مكتوب قبل البدء', 'نطاق محدد', 'مخرجات معلومة', 'بلا فاتورة مفاجئة']} label="مبادئ التسعير" lime />

      <section className="section" style={{ paddingTop: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap">
          <span className="eyebrow">ما الذي يحدد السعر</span>
          <h2 className="display d2" style={{ margin: '1rem 0 1.6rem' }} data-reveal>ستة أشياء فقط،<br />وكلها تُقال لك مقدمًا.</h2>
          <div className="factors">
            {priceFactors.map((f, i) => (
              <div className="factor" key={f.t} data-reveal style={{ '--i': i }}>
                <div className="d4">{f.t}</div>
                <p className="small" style={{ margin: 0 }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">أسئلة عن السعر</span>
          <div className="acc" data-reveal style={{ marginTop: '1.2rem' }}>
            {priceFaqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<i aria-hidden="true">+</i></summary>
                <div className="acc__body"><div><p>{f.a}</p></div></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>السعر يتحدد<br />بعد فهم النطاق.</>}
        text="تُراجع المسألة أولًا، ثم يُرسل عرض مكتوب يوضح النطاق والمخرجات والأتعاب والمدة قبل البدء."
      />
    </>
  );
}
