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
        meta={[['المكتب', 'جدة · حي الروضة'], ['الوسيلة', 'واتساب أو بريد'], ['المكالمة', '٢٠ دقيقة']]}
        eyebrow="تواصل"
        title={
          <>
            مكالمة عشرون دقيقة،
            <br />
            وقرار تعرفه بعدها.
          </>
        }
        lede="هذه صفحة تواصل داخل نموذج تصميمي. للاستفسار الفعلي استخدم واتساب أو البريد، والرسالة الجاهزة في واتساب تقول إنك تسأل عن النموذج."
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
                <li>نرد بموعد مقترح للمكالمة، أو بجهة أنسب إن لم نكن مناسبين.</li>
                <li>بعد المكالمة تستلم ورقة نطاق وسعر، ولا يبدأ عمل قبل موافقتك عليها.</li>
              </ol>
            </div>

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">ملاحظة</span>
              <p className="small" style={{ margin: 0 }}>
                لا ترسل مستندات حساسة قبل أول مكالمة. نتفق أولًا على طريقة آمنة لتبادل الملفات.
              </p>
              <p className="small" style={{ margin: '0.7rem 0 0', color: 'var(--sand-65)' }}>
                هذا موقع نموذج تصميمي: المواعيد ووعود الرد أعلاه جزء من العرض، والنموذج لا يرسل بيانات ولا
                يصل إلى مكتب حقيقي. للتواصل الفعلي استخدم واتساب أو البريد.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
