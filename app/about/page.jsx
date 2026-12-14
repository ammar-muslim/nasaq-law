import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import Marquee from '../../components/Marquee';
import { site, stats, principles, quotes } from '../../lib/site';
import { offices, awards, timeline, whyus } from '../../lib/firm';
import { team } from '../../lib/team';

export const metadata = {
  title: 'المكتب',
  description: 'نموذج تعريفي لمكتب محاماة؛ تُستكمل بيانات الفريق والمقر والاعتمادات بعد التحقق.',
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="المكتب"
        title={<>منهج واضح،<br />ونطاق مكتوب.</>}
        lede="نموذج تعريفي لمكتب محاماة يوضح طريقة عرض الخدمات وآلية العمل. تُستكمل البيانات التعريفية بعد اعتمادها من المكتب."
        meta={[['المدينة', 'جدة'], ['العنوان', 'قيد الاعتماد'], ['الفريق', 'بيانات قيد الاستكمال'], ['المجالات', 'حسب نطاق المكتب']]}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two-col">
          <div className="prose" data-reveal>
            <h2 style={{ marginTop: 0 }}>لماذا بدأ المكتب</h2>
            <p>
              تواجه المنشآت الصغيرة مسائل قانونية متكررة: عقد يحتاج إلى مراجعة، أو اتفاق شراكة يحتاج إلى تنظيم، أو إجراء عمل يحتاج إلى توثيق. يوضح هذا النموذج كيف يمكن عرض هذه الاحتياجات ضمن خدمات قانونية مفهومة.
            </p>
            <p>
              يركز التصور المقترح للمكتب على وضوح نطاق التكليف والأتعاب والمخرجات قبل بدء العمل، مع شرح موجز للوثائق والالتزامات.
            </p>
            <h2>كيف نعمل</h2>
            <p>
              تبدأ آلية العمل المقترحة بفهم المسألة والمستندات المتاحة، ثم تحديد مدى ملاءمة الخدمة وإرسال عرض يوضح النطاق والمخرجات والأتعاب قبل البدء.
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

      <Marquee items={['نطاق مكتوب', 'سعر معلوم', 'مذكرة شرح', 'رد خلال يوم عمل', 'ملف مرتب']} label="مبادئ" lime />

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
              <span className="eyebrow">العنوان</span>
              <h2 className="display d2" data-reveal>بيانات المكتب،<br />وفريق العمل.</h2>
            </div>
            <Link href="/contact" className="link-u">احجز زيارة <span>←</span></Link>
          </div>
          <div className="offices">
            {offices.map((o, i) => (
              <div className="office" key={o.city} data-reveal style={{ '--i': i }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="d3">{o.city}</span>
                  <span className="tag">{o.tag}</span>
                </div>
                <p className="small" style={{ margin: 0 }}>{o.address}</p>
                <p className="small" style={{ margin: 0, color: 'var(--fg-45)' }}>{o.hours}</p>
                <p className="small" style={{ margin: 0, color: 'var(--fg-45)' }}>{o.note}</p>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.4rem', color: 'var(--fg-45)' }}>
            الفريق: {team.map((p) => p.name).join(' · ')} — <Link href="/team" className="link-u">البروفايلات <span>←</span></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={<>تعرّف على منهج<br />العمل قبل التكليف.</>}
        text="تُحدد آلية التواصل ونطاق التكليف والأتعاب بعد اعتماد بيانات المكتب."
      />
    </>
  );
}
