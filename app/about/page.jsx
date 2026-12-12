import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import Marquee from '../../components/Marquee';
import { principles, steps, segments, site, img } from '../../lib/site';

export const metadata = {
  title: 'كيف نعمل',
  description:
    'منهج العمل: نطاق مكتوب، سعر معلوم، رد في يوم عمل، وتسليم مفهوم. أربع خطوات من المكالمة الأولى إلى المتابعة بعد التسليم.',
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        meta={[['التأسيس', '٢٠٢٥'], ['المدينة', 'جدة'], ['العملاء', 'مؤسسون ومنشآت صغيرة'], ['الرد', 'خلال يوم عمل']]}
        eyebrow="كيف نعمل"
        title={
          <>
            الوضوح ليس
            <br />
            خدمة إضافية.
          </>
        }
        lede="المكتب تأسس في ٢٠٢٥ ليعمل مع المؤسسين وأصحاب المنشآت الصغيرة في جدة. الفكرة بسيطة: أن تعرف قبل البدء ما ستحصل عليه، ومتى، وبكم."
      />

      <section className="section--tight">
        <div className="wrap">
          <div className="band-inline" data-reveal="clip">
            <img src={img('office.jpg')} alt="مدخل مبنى إداري بضوء طبيعي" width="1600" height="900" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="sticky-col">
            <span className="eyebrow">المبدأ</span>
            <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
              نبيع الوضوح،
              <br />
              <span style={{ color: 'var(--sand-45)' }}>لا الطمأنينة.</span>
            </h2>
          </div>
          <div className="prose">
            <p>
              الطمأنينة تُباع بجملة: «لا تقلق، الأمر بسيط». نحن لا نبيعها. نقول لك ما نعرفه، وما لا نعرفه، وما يعتمد على
              أطراف أخرى. وإذا كانت مسألتك لا تحتاج محاميًا، نقول ذلك ونعطيك ما تحتاجه للتقدم بنفسك.
            </p>
            <p>
              هذا ليس تواضعًا، بل طريقة عمل. المنشأة الصغيرة لا تحتمل فاتورة غير متوقعة، ولا مسارًا قانونيًا يستهلك
              أشهرًا بلا نتيجة واضحة. لذلك كل خدمة عندنا تبدأ بورقة نطاق: ما نعمله، وما لا نعمله، والمدة، والسعر، وما
              نحتاجه منك.
            </p>
            <p>
              نعمل بفريق صغير ومحدد التخصص، ونرفض الملفات التي لا تناسب نطاق عملنا ونحوّل صاحبها إلى جهة أنسب. هذا
              يبدو خسارة في البداية، لكنه السبب في أن أغلب عملائنا يأتون بتحويل من عميل سابق.
            </p>
          </div>
        </div>
      </section>

      <Marquee items={['نطاق مكتوب', 'سعر معلوم', 'رد في يوم عمل', 'تسليم مفهوم']} reverse label="مبادئ العمل" />

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">المبادئ الأربعة</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                ما نتعهد به،
                <br />
                وما يمكنك محاسبتنا عليه.
              </h2>
            </div>
          </div>
          <div className="principles">
            {principles.map((p, i) => (
              <article className="card principle" key={p.n} data-glow data-reveal style={{ '--d': `${i * 70}ms` }}>
                <span className="num-latin principle__n">{p.n}</span>
                <h3 className="d4" style={{ margin: '0 0 0.5rem' }}>{p.t}</h3>
                <p className="muted" style={{ margin: 0, lineHeight: 1.85 }}>{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">الخطوات</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                من المكالمة
                <br />
                إلى المتابعة.
              </h2>
            </div>
          </div>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <article className="step-card" key={s.n} data-reveal style={{ '--d': `${i * 60}ms` }}>
                <span className="num-latin step-card__n">{s.n}</span>
                <h3 className="d4" style={{ margin: '0 0 0.6rem' }}>{s.t}</h3>
                <p className="muted" style={{ margin: 0, lineHeight: 1.85 }}>{s.d}</p>
                <span className="tag" style={{ marginTop: '1rem' }}>{s.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="sticky-col">
            <span className="eyebrow">من نعمل معه</span>
            <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
              أربع فئات،
              <br />
              وحدود واضحة.
            </h2>
            <p className="lede" style={{ marginTop: '1.3rem', maxWidth: '30ch' }}>
              نعمل مع من يحتاج قرارًا مكتوبًا يتخذه اليوم، لا مع من يبحث عن رأي عام.
            </p>
          </div>
          <div className="segments-list">
            {segments.map((s) => (
              <div className="segment-row" key={s.t}>
                <h3 className="d4" style={{ margin: '0 0 0.35rem' }}>{s.t}</h3>
                <p className="muted" style={{ margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="rule" style={{ marginBottom: '1.4rem' }} />
          <p className="small" style={{ maxWidth: '80ch', margin: 0 }}>
            {site.full} — {site.address}. المحتوى المنشور على هذا الموقع معلومات عامة عن الأنظمة والإجراءات، ولا يُعد
            استشارة قانونية لحالة بعينها. <Link href="/faq" className="link-u" style={{ borderBottom: 0 }}>اقرأ الأسئلة الشائعة</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
