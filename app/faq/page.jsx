import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { faqs } from '../../lib/faqs';

export const metadata = {
  title: 'أسئلة شائعة',
  description: 'إجابات عن المدة، واللوائح، والمستحقات، والعلامات التجارية، والمطالبات، والأتعاب.',
};

export default function FaqPage() {
  return (
    <>
      <PageHead
        meta={[['الأسئلة', '١٠'], ['المدة', 'حسب النطاق'], ['الأتعاب', 'محددة مقدمًا']]}
        eyebrow="أسئلة شائعة"
        title={
          <>
            عشرة أسئلة
            <br />
            تُسأل في أول مكالمة.
          </>
        }
        lede="الإجابات هنا عامة ومختصرة. الملف الخاص بك يحتاج قراءة مستنداته، لأن التفاصيل هي التي تحدد الفرق."
      />

      <section style={{ paddingBottom: 'clamp(56px, 8vw, 100px)' }}>
        <div className="wrap" style={{ maxWidth: '980px' }}>
          <div className="faq">
            {faqs.map((f, i) => (
              <details className="faq__item" key={f.q} open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <div className="faq__a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
