import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { services } from '../../lib/services';

export const metadata = {
  title: 'المجالات',
  description: 'مجالات نَسَق القانونية: تأسيس الشركات، اتفاقيات الشركاء، العقود التجارية، علاقات العمل، الامتثال، العلامات التجارية، المطالبات، والمنازعات.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/services/' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        eyebrow="المجالات"
        title={<>ثماني مجالات،<br />كل واحدة بنطاق مكتوب.</>}
        lede="يُحدد نطاق كل خدمة ومخرجاتها ومدتها وأتعابها في عرض مكتوب بعد مراجعة المسألة، ولا يبدأ العمل قبل اعتماد الاتفاق."
        meta={[[ 'المجالات', '٨ مجالات' ], [ 'المدة', 'تُحدد بحسب النطاق' ], [ 'التسعير', 'عرض مكتوب' ]]}
      />

      <section style={{ paddingBottom: 'clamp(2.6rem,6vw,5rem)' }}>
        <div className="wrap">
          <div className="svc-list">
            {services.map((s, i) => (
              <Link href={`/services/${s.slug}`} className="svc-row" key={s.slug} data-reveal style={{ '--i': i }}>
                <span className="svc-row__n">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="svc-row__t">{s.title}</span>
                  <span className="svc-row__en" style={{ display: 'block', marginTop: '.3rem' }}>{s.en}</span>
                  <span className="small" style={{ display: 'block', marginTop: '.5rem', maxWidth: '58ch' }}>{s.excerpt}</span>
                </span>
                <span className="svc-row__meta">
                  <span className="tag">{s.group}</span>
                  <span className="tag">{s.days}</span>
                </span>
                <span className="svc-row__go" aria-hidden="true">↖</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>مسألتك ليست<br />في القائمة؟</>}
        text="اكتب وصفًا قصيرًا في المكالمة الأولى. لو كانت خارج نطاق عملنا نقول ذلك ونرشدك إلى جهة أنسب."
      />
    </>
  );
}
