import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { cases } from '../../lib/cases';

export const metadata = {
  title: 'ملفات',
  description:
    'ثلاثة ملفات موثقة بلا أسماء: نوع النزاع، وحجمه، ومدته، والنتيجة. عمل حقيقي من مكاتب الشركات والعقود وعلاقات العمل.',
};

export default function CasesPage() {
  return (
    <>
      <PageHead
        meta={[
          ['الملفات', '٣ ملفات'],
          ['المدة', '٤ – ٧ أسابيع'],
          ['البيانات', 'بلا أسماء عملاء'],
        ]}
        eyebrow="ملفات"
        title={
          <>
            ما حدث فعلًا،
            <br />
            بلا أسماء.
          </>
        }
        lede="لا ننشر أسماء عملاء ولا أرقام قضايا. ننشر ما يهم من يقرأ: نوع المسألة، وحجمها، وكم أخذت من وقت، وكيف انتهت."
      />

      <section style={{ paddingBottom: 'clamp(48px, 7vw, 90px)' }}>
        <div className="wrap">
          <div className="case-list">
            {cases.map((c, i) => (
              <article className="case-item" key={c.slug} data-reveal>
                <div className="case-item__head">
                  <span className="num-latin case-item__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="d3" style={{ margin: '0 0 0.5rem' }}>
                      {c.title}
                    </h2>
                    <p className="case-item__sector">{c.sector}</p>
                  </div>
                </div>

                <dl className="case-item__facts">
                  <div>
                    <dt>الحجم</dt>
                    <dd>{c.size}</dd>
                  </div>
                  <div>
                    <dt>المدة</dt>
                    <dd>{c.duration}</dd>
                  </div>
                  <div>
                    <dt>النتيجة</dt>
                    <dd>{c.result}</dd>
                  </div>
                </dl>

                <p className="case-item__sum">{c.summary}</p>

                <div className="case-item__body">
                  {c.body.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>

                <div className="case-item__did">
                  <span className="eyebrow eyebrow-ar">ما عملناه</span>
                  <ul className="case-item__list">
                    {c.did.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <p className="small" style={{ marginTop: '2rem', maxWidth: '60ch', color: 'var(--sand-45)' }}>
            الملفات معروضة بموافقة أصحابها وبإخفاء ما يمكن أن يعرّف بهم. الأرقام كما وردت في مستندات كل
            ملف، ولم تُعدّل للعرض.
          </p>

          <div style={{ marginTop: '1.4rem' }}>
            <Link href="/contact" className="link-u">
              ناقش مسألة مشابهة <span>←</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            ملفك ليس
            <br />
            نسخة من غيره.
          </>
        }
        text="في المكالمة الأولى نسمع تفاصيل مسألتك، ونقول لك بصراحة إن كان لدينا ما يفيدك أو أن الأفضل لك جهة أخرى."
      />
    </>
  );
}
