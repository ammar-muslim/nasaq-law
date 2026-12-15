import PageHead from '../../components/PageHead';

export const metadata = {
  title: 'التعاون المهني',
  description: 'فرص العمل والتدريب في نَسَق: لا توجد وظائف أو فرص تدريب منشورة في الوقت الحالي، وتُحدَّث هذه الصفحة عند توفر فرصة.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/careers/' },
  openGraph: { title: 'التعاون المهني — نَسَق', description: 'فرص العمل والتدريب في نَسَق: لا توجد وظائف أو فرص تدريب منشورة في الوقت الحالي، وتُحدَّث هذه الصفحة عند توفر فرصة.', url: 'https://ammar-muslim.github.io/nasaq-law/careers/', type: 'website' },
  twitter: { card: 'summary', title: 'التعاون المهني — نَسَق', description: 'فرص العمل والتدريب في نَسَق: لا توجد وظائف أو فرص تدريب منشورة في الوقت الحالي، وتُحدَّث هذه الصفحة عند توفر فرصة.' },
};

export default function CareersPage() {
  return (
    <>
      <PageHead
        eyebrow="فرص الانضمام"
        title={<>التعاون المهني،<br />وفق الاحتياج.</>}
        lede="تُعلن الفرص المهنية عند توفر احتياج محدد، مع توضيح المسؤوليات والمتطلبات وآلية التقديم."
        meta={[[ 'الفرص الحالية', 'لا توجد فرص منشورة' ], [ 'المجال', 'التعاون المهني' ]]}
      />
      <section style={{ paddingBottom: 'clamp(3rem,7vw,5rem)' }}>
        <div className="wrap">
          <div className="card" data-reveal style={{ maxWidth: '760px', padding: 'clamp(1.5rem,4vw,2.6rem)' }}>
            <span className="eyebrow eyebrow-ar">التحديثات</span>
            <h2 className="d3" style={{ margin: '.8rem 0' }}>لا توجد وظائف معلنة حاليًا.</h2>
            <p className="lede" style={{ margin: 0 }}>
              يمكن متابعة هذه الصفحة لمعرفة أي فرص مهنية جديدة عند الإعلان عنها.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
