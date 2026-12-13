import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import Scrolly from '../../components/Scrolly';
import { steps, principles } from '../../lib/site';
import { stepDetail } from '../../lib/process';

export const metadata = {
  title: 'كيف نعمل',
  description: 'أربع خطوات مكتوبة: مكالمة عشرين دقيقة، ورقة نطاق وسعر، تنفيذ بمراجعة واحدة، ثم تسليم ومتابعة ثلاثين يومًا.',
};

export default function HowWeWorkPage() {
  return (
    <>
      <PageHead
        eyebrow="كيف نعمل"
        title={<>أربع خطوات،<br />وفي كل خطوة ورقة.</>}
        lede="لا عمل يبدأ برسالة «خلينا نبدأ ونشوف». كل خطوة تنتج مستندًا تعرف به أين أنت، وما التالي، وما المطلوب منك بالضبط."
        meta={[['الخطوات', '٤'], ['المكالمة الأولى', '٢٠ دقيقة'], ['التحديث', 'أسبوعي مكتوب']]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <Scrolly steps={steps} eyebrow="الخطوات" />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">التفصيل</span>
          <h2 className="display d2" style={{ margin: '1rem 0 1.6rem' }} data-reveal>ما نطلبه منك،<br />وما تحصل عليه.</h2>

          <div style={{ display: 'grid', gap: 'clamp(1.4rem,3vw,2.2rem)' }}>
            {stepDetail.map((s, i) => (
              <div className="step-detail" key={s.n} data-reveal style={{ '--i': i }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '.7rem' }}>
                    <span className="num-latin" style={{ color: 'var(--lime)', fontSize: '.8rem' }}>{s.n}</span>
                    <h3 className="d3" style={{ margin: 0 }}>{s.title}</h3>
                  </div>
                  <p className="small" style={{ marginTop: '.6rem', color: 'var(--lime)' }}>{s.when}</p>
                </div>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div>
                    <span className="eyebrow eyebrow-ar">ما نطلبه منك</span>
                    <ul className="price-list" style={{ marginTop: '.6rem' }}>
                      {s.needs.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  </div>
                  <div>
                    <span className="eyebrow eyebrow-ar">ما تحصل عليه</span>
                    <ul className="price-list" style={{ marginTop: '.6rem' }}>
                      {s.gets.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">ما لا يتغير</span>
          <div className="factors" style={{ marginTop: '1.2rem' }}>
            {principles.map((p, i) => (
              <div className="factor" key={p.t} data-reveal style={{ '--i': i }}>
                <div className="d4">{p.n} · {p.t}</div>
                <p className="small" style={{ margin: 0 }}>{p.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/pricing" className="link-u">شوف الباقات والأسعار <span>←</span></Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={<>ابدأ من الخطوة<br />الأولى.</>}
        text="عشرون دقيقة، بلا مقابل، تنتهي بقرار واضح: نكمل، أو نرشدك إلى جهة أنسب لمسألتك."
      />
    </>
  );
}
