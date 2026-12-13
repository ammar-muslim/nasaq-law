import PageHead from '../../components/PageHead';
import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';
import { offices } from '../../lib/firm';

export const metadata = {
  title: 'تواصل',
  description: 'احجز مكالمة عشرين دقيقة، أو أرسل وصفًا قصيرًا لمسألتك. جدة، حي الروضة، شارع الأمير سلطان.',
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        eyebrow="تواصل"
        title={<>مكالمة عشرون دقيقة،<br />وقرار تعرفه بعدها.</>}
        lede="احجز مكالمة أو اكتب وصفًا قصيرًا لما تحتاجه. نرد خلال يوم عمل واحد، ولو كانت المسألة خارج نطاق عملنا نرشدك إلى جهة أنسب."
        meta={[['المكتب', 'جدة · حي الروضة'], ['الوسيلة', 'واتساب أو بريد'], ['المكالمة', '٢٠ دقيقة'], ['الرد', 'خلال يوم عمل']]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap contact-grid">
          <ContactForm />

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">المكتب الرئيسي</span>
              <p style={{ margin: 0, fontWeight: 600, lineHeight: 1.7 }}>{site.address}</p>
              <p className="small" style={{ margin: 0 }}>{site.hours} · {site.hoursNote}</p>
              <div className="rule" style={{ margin: '.4rem 0' }} />
              <div className="kv"><dt>بريد</dt><dd><a href={site.emailHref}>{site.email}</a></dd></div>
              <div className="kv"><dt>واتساب</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">رسالة جاهزة</a></dd></div>
              <div className="kv"><dt>الإحداثيات</dt><dd style={{ fontSize: '.8rem', color: 'var(--fg-45)' }}>{site.coords}</dd></div>
            </div>

            <div className="card map-card">
              <iframe src={site.mapEmbed} title="موقع المكتب على الخريطة" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="map-card__foot">
                <span>حي الروضة · شارع الأمير سلطان</span>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u">افتح في الخرائط <span>←</span></a>
              </div>
            </div>

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">ماذا يحدث بعد الإرسال</span>
              <ol className="small" style={{ margin: '.4rem 0 0', paddingInlineStart: '1.1rem', display: 'grid', gap: '.5rem' }}>
                <li>نقرأ الوصف ونحدد إن كانت المسألة داخل نطاق عملنا.</li>
                <li>نرد بموعد مقترح للمكالمة، أو بجهة أنسب إن لم نكن مناسبين.</li>
                <li>بعد المكالمة تستلم ورقة نطاق وسعر، ولا يبدأ عمل قبل موافقتك عليها.</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="wrap" style={{ marginTop: 'clamp(2rem,5vw,3.4rem)' }}>
          <span className="eyebrow" style={{ marginBottom: '1.2rem', display: 'inline-flex' }}>المكاتب</span>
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
        </div>
      </section>
    </>
  );
}
