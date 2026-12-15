import PageHead from '../../components/PageHead';
import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';
import { team } from '../../lib/team';

export const metadata = {
  title: 'تواصل',
  description: 'تواصل مع نَسَق بشأن تأسيس الشركات أو العقود أو المنازعات أو الامتثال، ويُحدد لك نطاق التكليف والخطوة التالية قبل البدء.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/contact/' },
  openGraph: { title: 'تواصل — نَسَق', description: 'تواصل مع نَسَق بشأن تأسيس الشركات أو العقود أو المنازعات أو الامتثال، ويُحدد لك نطاق التكليف والخطوة التالية قبل البدء.', url: 'https://ammar-muslim.github.io/nasaq-law/contact/', type: 'website' },
  twitter: { card: 'summary', title: 'تواصل — نَسَق', description: 'تواصل مع نَسَق بشأن تأسيس الشركات أو العقود أو المنازعات أو الامتثال، ويُحدد لك نطاق التكليف والخطوة التالية قبل البدء.' },
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        eyebrow="تواصل"
        title={<>ابدأ بوصف المسألة،<br />ونحدد الخطوة التالية.</>}
        lede="اكتب وصفًا أوليًا للمسألة، ثم راجع الرسالة وأرسلها عبر واتساب يدويًا."
        meta={[[ 'المدينة', 'جدة' ], [ 'الوسيلة', 'واتساب أو بريد' ], [ 'المواعيد', 'بتنسيق مسبق' ]]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap contact-grid">
          <ContactForm />

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">المدينة</span>
              <p style={{ margin: 0, fontWeight: 600, lineHeight: 1.7 }}>{site.address}</p>
              <p className="small" style={{ margin: 0 }}>{site.hours} · {site.hoursNote}</p>
              <div className="rule" style={{ margin: '.4rem 0' }} />
              <div className="kv"><dt>بريد</dt><dd><a href={site.emailHref}>{site.email}</a></dd></div>
              <div className="kv"><dt>واتساب</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">رسالة جاهزة</a></dd></div>
            </div>

            {site.mapEmbed ? <div className="card map-card">
              <iframe src={site.mapEmbed} title="موقع المكتب على الخريطة" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="map-card__foot">
                <span>جدة، المملكة العربية السعودية</span>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u">افتح في الخرائط <span>←</span></a>
              </div>
            </div> : null}

            <div className="card aside-card">
              <span className="eyebrow eyebrow-ar">ماذا يحدث بعد الإرسال</span>
              <ol className="small" style={{ margin: '.4rem 0 0', paddingInlineStart: '1.1rem', display: 'grid', gap: '.5rem' }}>
                <li>يُفتح واتساب برسالة مُعدة من البيانات التي أدخلتها.</li>
                <li>راجع نص الرسالة وأرسله بنفسك؛ لن تُرسل البيانات تلقائيًا.</li>
                <li>بعد استلام الرسالة، تُراجع المعلومات الأولية وتُحدد الخطوة التالية بحسب طبيعة المسألة.</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="wrap" style={{ marginTop: 'clamp(2rem,5vw,3.4rem)' }}>
          <span className="eyebrow" style={{ marginBottom: '1.2rem', display: 'inline-flex' }}>مجالات العمل</span>
          <div className="offices">
            {team.map((o, i) => (
              <div className="office" key={o.city} data-reveal style={{ '--i': i }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="d3">{o.name}</span>
                  <span className="tag">مجال تخصص</span>
                </div>
                <p className="small" style={{ margin: 0 }}>{o.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
