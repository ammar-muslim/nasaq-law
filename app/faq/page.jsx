import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { faqs } from '../../lib/faqs';

export const metadata = {
  title: 'أسئلة شائعة',
  description: 'أسئلة تُسأل في أول مكالمة: المدة، واللائحة، والمستحقات، والأتعاب، والسرية.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/faq/' },
};

export default function FaqPage() {
  return (
    <>
      <PageHead
        eyebrow="أسئلة شائعة"
        title={<>أسئلة تُسأل<br />في أول مكالمة.</>}
        lede="إجابات مختصرة عن المدة، واللائحة، والمستحقات، والأتعاب. لو لم يكن سؤالك هنا، اكتبه في المكالمة الأولى."
        meta={[['الأسئلة', '١٠'], ['المدة', '٢ دقائق قراءة'], ['التحديث', 'مستمر']]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap">
          <div className="acc" data-reveal>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<i aria-hidden="true">+</i></summary>
                <div className="acc__body"><div><p>{f.a}</p></div></div>
              </details>
            ))}
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link href="/contact" className="link-u">سؤالك مش هنا؟ اكتبه لنا <span>←</span></Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={<>الجواب الكامل<br />في المكالمة.</>}
        text="عشرون دقيقة بلا مقابل، ثم ورقة نطاق وسعر مكتوبة إن كانت المسألة داخل نطاق عملنا."
      />
    </>
  );
}
