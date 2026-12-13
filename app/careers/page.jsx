import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { jobs } from '../../lib/firm';
import { site } from '../../lib/site';

export const metadata = {
  title: 'وظائف',
  description: 'وظائف مفتوحة في نَسَق: محامٍ مشارك للعقود التجارية، مستشار امتثال وحماية بيانات، ومساعد قانوني (تدريب).',
};

export default function CareersPage() {
  return (
    <>
      <PageHead
        eyebrow="وظائف"
        title={<>نبحث عن<br />من يكتب بوضوح.</>}
        lede="لا نبحث عن أكثر سيرة ذاتية. نبحث عن شخص يستطيع أن يشرح مسألة معقدة في صفحة واحدة يفهمها غير القانوني."
        meta={[['الوظائف', '٣'], ['المقر', 'جدة'], ['التقديم', site.email]]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap">
          {jobs.map((j, i) => (
            <div className="job" key={j.t} data-reveal style={{ '--i': i }}>
              <div>
                <h2 className="d3" style={{ margin: '0 0 .4rem' }}>{j.t}</h2>
                <p className="small" style={{ margin: 0, maxWidth: '62ch' }}>{j.d}</p>
                <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap', marginTop: '.7rem' }}>
                  <span className="tag">{j.place}</span>
                  <span className="tag">{j.type}</span>
                  <span className="tag">{j.y}</span>
                </div>
              </div>
              <a href={`${site.emailHref}?subject=${encodeURIComponent('تقديم على: ' + j.t)}`} className="btn btn--sm">أرسل سيرتك <span className="arr">←</span></a>
            </div>
          ))}

          <div className="card" style={{ marginTop: '2rem', maxWidth: '70ch' }} data-reveal>
            <span className="eyebrow eyebrow-ar">كيف نختار</span>
            <ol className="small" style={{ margin: '.9rem 0 0', paddingInlineStart: '1.1rem', display: 'grid', gap: '.5rem' }}>
              <li>نقرأ سيرتك ورسالتك القصيرة، ونرد على الجميع خلال أسبوع.</li>
              <li>مكالمة ٢٠ دقيقة: ما عملت عليه، وكيف تكتب.</li>
              <li>مهمة كتابية مدفوعة: صفحة واحدة تشرح بندًا تعاقديًا لغير مختص.</li>
              <li>لقاء مع شريك، ثم عرض مكتوب بالنطاق والراتب.</li>
            </ol>
          </div>
        </div>
      </section>

      <CtaBand
        title={<>لا تجد وظيفة<br />تناسبك؟</>}
        text="أرسل سيرتك على البريد مع سطرين عمّا تريد أن تعمله بعد سنتين. نقرأ كل رسالة."
      />
    </>
  );
}
