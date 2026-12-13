import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import Marquee from '../../components/Marquee';
import { site, stats, principles, quotes } from '../../lib/site';
import { offices, awards, timeline, whyus } from '../../lib/firm';
import { team } from '../../lib/team';

export const metadata = {
  title: 'المكتب',
  description: 'شركة نَسَق للمحاماة: كيف نعمل، تاريخ المكتب، أرقامه، مكاتبه، واعتماداته.',
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="المكتب"
        title={<>مكتب صغير،<br />بنطاق مكتوب.</>}
        lede="نَسَق مكتب محاماة في جدة. نعمل مع المؤسسين وأصحاب المنشآت الصغيرة، ونقول «لا» للملفات التي لا نعرف كيف ننهيها."
        meta={[['المقر', 'جدة'], ['المكاتب', 'جدة · الرياض · الخبر'], ['الفريق', '٤ مستشارين'], ['المجالات', '٨']]}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two-col">
          <div className="prose" data-reveal>
            <h2 style={{ marginTop: 0 }}>لماذا بدأ المكتب</h2>
            <p>
              بدأ نَسَق من ملاحظة متكررة: المنشآت الصغيرة تصل إلى المحامي في اللحظة التي صار فيها الخيار مكلفًا. عقد
              وُقّع بلا مراجعة، أو شريك دخل بلا اتفاق، أو موظف أُنهي عمله بلا ورقة. في كل حالة كان القرار الرخيص
              قبل سنة يكفي لتجنّب الملف كله.
            </p>
            <p>
              لذلك بنينا المكتب حول فكرة واحدة: أن يعرف العميل ما سيحدث قبل أن يدفع. نطاق مكتوب، وسعر معلوم، ومخرجات
              محددة، ومذكرة قصيرة تشرح ما وقّعته. لا شيء من هذا جديد في القانون، لكنه غير شائع في طريقة تقديمه.
            </p>
            <h2>كيف نعمل</h2>
            <p>
              المكالمة الأولى بلا مقابل. نسمع المسألة، ونطرح أسئلة محددة، ثم نقول بصراحة إن كنا مناسبين أم لا. بعدها
              ترسل ورقة نطاق وسعر من صفحة واحدة، ولا يبدأ العمل قبل موافقتك الكتابية عليها.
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

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">أرقام المكتب</span>
              <h2 className="display d2" data-reveal>ما يمكن<br />عدّه.</h2>
            </div>
          </div>
          <div className="figures" data-reveal>
            {stats.map((s) => (
              <div className="figure" key={s.t}>
                <div className="figure__n"><span data-count={s.n}>٠</span><em>{s.suffix}</em></div>
                <div className="figure__t">{s.t}</div>
                <div className="figure__d">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">التاريخ</span>
              <h2 className="display d2" data-reveal>خمس محطات،<br />بلا أرقام.</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '0' }}>
            {timeline.map((t, i) => (
              <div key={t.y} style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', gap: 'clamp(1rem,3vw,2.4rem)', paddingBlock: '1.3rem', borderTop: '1px solid var(--line)' }} data-reveal style={{ '--i': i }}>
                <span className="num-latin" style={{ color: 'var(--lime)', fontSize: '1.1rem' }}>{t.y}</span>
                <div>
                  <h3 className="d3" style={{ margin: '0 0 .4rem' }}>{t.t}</h3>
                  <p className="small" style={{ margin: 0 }}>{t.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">لماذا نَسَق</span>
              <h2 className="display d2" data-reveal>أربعة أسباب<br />يمكن التحقق منها.</h2>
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
              <span className="eyebrow">آراء مجهولة</span>
              <h2 className="display d2" data-reveal>ما يقوله<br />من عمل معنا.</h2>
            </div>
          </div>
          <div className="posts">
            {quotes.map((q, i) => (
              <figure className="card" key={`${q.who}-${i}`} data-reveal style={{ '--i': i, margin: 0 }}>
                <blockquote style={{ margin: 0, fontSize: '.98rem', lineHeight: 1.9 }}>{q.q}</blockquote>
                <figcaption className="small" style={{ marginTop: '1rem', color: 'var(--lime)' }}>{q.who} · {q.org}</figcaption>
              </figure>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.2rem', maxWidth: '62ch', color: 'var(--fg-45)' }}>
            الآراء منشورة بلا أسماء، بموافقة أصحابها، كما وصلتنا.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">اعتمادات وتصنيفات</span>
              <h2 className="display d2" data-reveal>تقدير من<br />خارج المكتب.</h2>
            </div>
          </div>
          <div className="awards">
            {awards.map((aw, i) => (
              <div className="award" key={aw.t} data-reveal style={{ '--i': i }}>
                <span className="award__y">{aw.y}</span>
                <span className="award__t">{aw.t}</span>
                <span className="award__b">{aw.b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">المكاتب</span>
              <h2 className="display d2" data-reveal>ثلاثة عناوين،<br />وفريق واحد.</h2>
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
        title={<>تعرف على المكتب<br />في عشرين دقيقة.</>}
        text="مكالمة بلا مقابل، ثم ورقة نطاق وسعر إن كانت المسألة داخل نطاق عملنا. لا يبدأ عمل قبل موافقتك."
      />
    </>
  );
}
