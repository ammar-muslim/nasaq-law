import PageHead from '../../components/PageHead';
import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';

export const metadata = {
  title: 'تواصل',
  description: 'احجز مكالمة عشرين دقيقة، أو أرسل وصفًا قصيرًا لمسألتك. جدة، حي الروضة.',
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        meta={[['المكتب', 'جدة · حي الروضة'], ['الرد', 'خلال يوم عمل'], ['المكالمة', '٢٠ دقيقة']]}
        eyebrow="تواصل"
        title={
          <>
            مكالمة عشرون دقيقة،
            <br />
            وقرار تعرفه بعدها.
          </>
        }
        lede="أرسل وصفًا قصيرًا لمسألتك، أو استخدم واتساب. نرد في يوم عمل، ونقول بصراحة إن كانت المسألة داخل نطاق عملنا أم لا."
      />

      <section style={{ paddingBottom: 'clamp(56px, 8vw, 100px)' }}>
        <div className="wrap contact-grid">
          <ContactForm />

          <div style={{ display: 'grid', gap: '1.1rem' }}>
            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">المكتب</span>
              <p style={{ margin: 0, fontWeight: 700 }}>{site.address}</p>
              <p className="muted" style={{ margin: 0 }}>{site.hours}</p>
              <div className="rule" style={{ margin: '0.4rem 0' }} />
              <dl style={{ margin: 0 }}>
                <div className="kv">
                  <dt>هاتف</dt>
                  <dd>
                    <a href={site.phoneHref} className="link-u" style={{ borderBottom: 0 }} dir="ltr">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div className="kv">
                  <dt>بريد</dt>
                  <dd>
                    <a href={site.emailHref} className="link-u" style={{ borderBottom: 0 }}>
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div className="kv">
                  <dt>واتساب</dt>
                  <dd>
                    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="link-u" style={{ borderBottom: 0 }}>
                      رسالة جاهزة
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">ماذا يحدث بعد الإرسال</span>
              <ol className="steps-mini">
                <li>نقرأ الوصف ونحدد إن كانت المسألة داخل نطاق عملنا.</li>
                <li>نرد في يوم عمل بموعد مقترح للمكالمة، أو بجهة أنسب إن لم نكن مناسبين.</li>
                <li>بعد المكالمة تستلم ورقة نطاق وسعر، ولا يبدأ عمل قبل موافقتك عليها.</li>
              </ol>
            </div>

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">ملاحظة</span>
              <p className="small" style={{ margin: 0 }}>
                لا ترسل مستندات حساسة قبل أول مكالمة. نتفق أولًا على طريقة آمنة لتبادل الملفات.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
