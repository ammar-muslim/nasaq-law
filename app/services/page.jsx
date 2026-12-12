import Link from 'next/link';
import { services } from '../../lib/services';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';

export const metadata = {
  title: 'الخدمات',
  description:
    'ثماني خدمات محددة النطاق للمؤسسين والمنشآت الصغيرة: التأسيس، اتفاقيات الشركاء، العقود، علاقات العمل، الامتثال، العلامات التجارية، المطالبات، والمنازعات.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        meta={[['عدد الخدمات', '٨'], ['النطاق', 'مكتوب قبل البدء'], ['السعر', 'محدد مقدّمًا']]}
        eyebrow="الخدمات"
        title={
          <>
            ثماني خدمات،
            <br />
            كل واحدة بنطاق مكتوب.
          </>
        }
        lede="لكل خدمة مدة تسليم ومخرجات تعرفها قبل البدء، وما لا يشمله النطاق مكتوب أيضًا. الأسعار تُحدد بعد المكالمة الأولى لأن تقديرها قبل معرفة النطاق تخمين."
      />

      <section className="section--tight" style={{ paddingBottom: 'clamp(56px, 8vw, 100px)' }}>
        <div className="wrap">
          <div className="svc-index">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="svc-row" data-reveal>
                <span className="svc-row__n num-latin">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="d3" style={{ margin: '0 0 0.55rem' }}>
                    {s.title}
                  </h2>
                  <p className="muted" style={{ margin: 0, maxWidth: '62ch' }}>
                    {s.excerpt}
                  </p>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.9rem' }}>
                    <span className="tag">{s.group}</span>
                    <span className="tag">{s.days}</span>
                  </div>
                </div>
                <span className="svc-row__go" aria-hidden="true">
                  ↖
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
