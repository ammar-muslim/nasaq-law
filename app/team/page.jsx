import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { team } from '../../lib/team';

export const metadata = {
  title: 'المسارات القانونية',
  description: 'مسارات العمل في نَسَق: الشركات والعقود وعلاقات العمل والامتثال والمنازعات، مع بيان ما يتولاه كل مسار في الملف.',
  alternates: { canonical: 'https://ammar-muslim.github.io/nasaq-law/team/' },
};

export default function TeamPage() {
  return (
    <>
      <PageHead
        eyebrow="المسارات القانونية"
        title={<>تخصصات قانونية،<br />ومسارات عمل واضحة.</>}
        lede="تعرّف إلى مجالات العمل التي تغطيها نَسَق، والموضوعات الأساسية التي يتناولها كل مسار."
        meta={[[ 'المجالات', 'أربعة مسارات' ], [ 'النطاق', 'بحسب التكليف' ], [ 'المخرجات', 'اتفاق مكتوب' ]]}
      />

      <section style={{ paddingBottom: 'clamp(2.4rem,5vw,4rem)' }}>
        <div className="wrap">
          <div className="team-list">
            {team.map((p, i) => (
              <Link href={`/team/${p.slug}`} className="person" key={p.slug} data-reveal style={{ '--i': i }}>
                <span className="person__n">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="person__name">{p.name}</span>
                  <span className="person__role" style={{ display: 'block' }}>{p.role}</span>
                </span>
                <span className="person__meta">
                  <span className="tag">{p.focus.split('،')[0]}</span>
                  <span className="tag">{p.focus.split('،')[1] || p.focus}</span>
                </span>
                <span className="person__go">تفاصيل المسار ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>اعرف نطاق<br />المسار المناسب لك.</>}
        text="ابدأ بملخص المسألة، وسيتضح المسار القانوني الأقرب وما يلزم لفحصها."
      />
    </>
  );
}
