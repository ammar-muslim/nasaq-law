import Link from 'next/link';
import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { team } from '../../lib/team';

export const metadata = {
  title: 'الفريق',
  description: 'أربعة مستشارين بمجالات محددة: الشركات والتأسيس، العقود وعلاقات العمل، المنازعات والتحكيم، الامتثال وحماية البيانات.',
};

export default function TeamPage() {
  return (
    <>
      <PageHead
        eyebrow="الفريق"
        title={<>أربعة أشخاص،<br />ومجال لكل واحد.</>}
        lede="لا نعد بفريق ضخم. نعد بأن من يبدأ ملفك هو من ينهيه، وأن تعرف من تتحدث معه ومجال عمله قبل المكالمة."
        meta={[['الفريق', '٤ مستشارين'], ['اللغات', 'العربية · الإنجليزية'], ['الخبرة', 'مكاتب وأقسام قانونية']]}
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
        title={<>تعرف على من<br />سيعمل على ملفك.</>}
        text="في المكالمة الأولى تعرف من سيتولى الملف ومجاله، وما إذا كانت المسألة داخل نطاق عمله أو تحتاج جهة أخرى."
      />
    </>
  );
}
