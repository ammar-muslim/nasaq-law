import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { team } from '../../lib/team';

export const metadata = {
  title: 'الفريق',
  description: 'مسارات تخصصية مقترحة. تُضاف أسماء المحامين ودرجاتهم وخبراتهم بعد التحقق واعتماد المكتب.',
};

export default function TeamPage() {
  return (
    <>
      <PageHead
        eyebrow="الفريق"
        title={<>مسارات تخصصية،<br />وبيانات مهنية قيد الاعتماد.</>}
        lede="تعرض هذه الصفحة مجالات العمل المقترحة فقط. تُضاف أسماء المحامين ودرجاتهم المهنية وسيرهم الذاتية بعد اعتمادها."
        meta={[['الأسماء', 'قيد الاعتماد'], ['الدرجات المهنية', 'تُضاف بعد التحقق'], ['المجالات', 'أربعة مسارات']]}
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
                  <span className="tag">{p.years}</span>
                  <span className="tag">{p.langs}</span>
                  <span className="tag">{p.focus.split('،')[0]}</span>
                </span>
                <span className="person__go">البروفايل ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>اعرف نطاق<br />المسار المناسب لك.</>}
        text="تُضاف بيانات المسؤول عن كل تكليف بعد اعتماد الفريق وتحديد نطاق الخدمات."
      />
    </>
  );
}
