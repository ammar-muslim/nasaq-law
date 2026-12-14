import PageHead from '../../components/PageHead';

export const metadata = {
  title: 'التعاون المهني',
  description: 'صفحة تعريفية تجريبية للتعاون المهني. لا توجد وظائف أو فرص تدريب معلنة حاليًا.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/careers/' },
  openGraph: { title: 'التعاون المهني — نَسَق', description: 'صفحة تعريفية تجريبية للتعاون المهني. لا توجد وظائف أو فرص تدريب معلنة حاليًا.', url: 'https://ammar-muslim.github.io/nasaq-law/careers/', type: 'website' },
  twitter: { card: 'summary', title: 'التعاون المهني — نَسَق', description: 'صفحة تعريفية تجريبية للتعاون المهني. لا توجد وظائف أو فرص تدريب معلنة حاليًا.' },
};

export default function CareersPage() {
  return (
    <>
      <PageHead
        eyebrow="التعاون المهني"
        title={<>فرص العمل،<br />تُعلن عند اعتمادها.</>}
        lede="تُضاف الوظائف والتدريب بعد اعتماد الاحتياج الفعلي، وتحديد المسؤوليات والمتطلبات وطريقة التقديم."
        meta={[[ 'الفرص الحالية', 'لا توجد فرص معلنة' ], [ 'المقر', 'جدة — بيانات قيد الاعتماد' ], [ 'حالة الصفحة', 'نموذج تجريبي' ]]}
      />
      <section style={{ paddingBottom: 'clamp(3rem,7vw,5rem)' }}>
        <div className="wrap">
          <div className="card" data-reveal style={{ maxWidth: '760px', padding: 'clamp(1.5rem,4vw,2.6rem)' }}>
            <span className="eyebrow eyebrow-ar">التحديثات</span>
            <h2 className="d3" style={{ margin: '.8rem 0' }}>لا توجد وظائف معلنة حاليًا.</h2>
            <p className="lede" style={{ margin: 0 }}>
              هذه المساحة مخصصة للإعلان عن فرص مهنية معتمدة فقط. لن تُعرض مسميات أو شروط توظيف افتراضية على أنها شواغر حقيقية.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
