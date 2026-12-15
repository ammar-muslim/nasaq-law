import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import Marquee from '../../components/Marquee';
import { site, principles } from '../../lib/site';
import { offices, awards, timeline, whyus } from '../../lib/firm';
import { team } from '../../lib/team';

export const metadata = {
  title: 'المكتب',
  description: 'منهج نَسَق في تقديم الخدمات القانونية: نطاق مكتوب قبل البدء، ومخرجات محددة، وتنظيم واضح لما يحتاجه الملف من مستندات.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/about/' },
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="المكتب"
        title={<>منهج واضح،<br />ونطاق مكتوب.</>}
        lede="نَسَق للمحاماة — منهج يربط فهم الوقائع بالمشورة العملية ونطاق العمل الواضح."
        meta={[[ 'المدينة', 'جدة' ], [ 'المجالات', 'أربعة مسارات' ], [ 'النطاق', 'بحسب التكليف' ]]}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two-col">
          <div className="prose" data-reveal>
            <h2 style={{ marginTop: 0 }}>لماذا هذا المنهج</h2>
            <p>
              تواجه المنشآت الصغيرة مسائل قانونية متكررة: عقد يحتاج إلى مراجعة، أو اتفاق شراكة يحتاج إلى تنظيم، أو إجراء عمل يحتاج إلى توثيق. تحتاج هذه المسائل إلى قراءة دقيقة للوقائع والوثائق، وتحديد الخيارات والالتزامات قبل اتخاذ القرار.
            </p>
            <p>
              يركز منهج العمل على وضوح نطاق التكليف والأتعاب والمخرجات قبل بدء العمل، مع شرح موجز للوثائق والالتزامات.
            </p>
            <h2>كيف نعمل</h2>
            <p>
              تبدأ آلية العمل بفهم المسألة والمستندات المتاحة، ثم تحديد مدى ملاءمة الخدمة وإرسال عرض يوضح النطاق والمخرجات والأتعاب قبل البدء.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }} data-reveal>
            {principles.map((p, i) => (
              <div className="card" key={p.t}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
                  <span className="num-latin" style={{ color: 'var(--lime)', fontSize: '.8rem' }}>{p.n}</span>
                  <div>
                    <h3 className="d3" style={{ margin: '0 0 .5rem' }}>{p.t}</h3>
                    <p className="small" style={{ margin: 0 }}>{p.d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={['نطاق مكتوب', 'سعر معلوم', 'مذكرة شرح', 'تواصل منظم', 'ملف مرتب']} label="مبادئ" lime />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">لماذا نَسَق</span>
              <h2 className="display d2" data-reveal>مبادئ عمل<br />واضحة ومحددة.</h2>
            </div>
          </div>
          <div className="posts posts--2">
            {whyus.map((w, i) => (
              <article className="card" key={w.t} data-reveal style={{ '--i': i }}>
                <h3 className="d3" style={{ margin: '0 0 .6rem' }}>{w.t}</h3>
                <p className="small" style={{ margin: 0 }}>{w.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">مجالات العمل</span>
              <h2 className="display d2" data-reveal>مسارات قانونية<br />تغطي احتياج المنشأة.</h2>
            </div>
            <Link href="/services" className="link-u">استعرض الخدمات <span>←</span></Link>
          </div>
          <div className="offices">
            {team.map((o, i) => (
              <div className="office" key={o.city} data-reveal style={{ '--i': i }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="d3">{o.name}</span>
                  <span className="tag">مجال تخصص</span>
                </div>
                <p className="small" style={{ margin: 0 }}>{o.focus}</p>
                <Link href={`/team/${o.slug}`} className="link-u">تفاصيل المسار <span>←</span></Link>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.4rem', color: 'var(--fg-45)' }}>
            <Link href="/team" className="link-u">استعرض مسارات العمل <span>←</span></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={<>تعرّف على منهج<br />العمل قبل التكليف.</>}
        text="تُحدد آلية التواصل ونطاق التكليف والأتعاب كتابةً قبل بدء العمل."
      />
    </>
  );
}
