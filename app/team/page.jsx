import PageHead from '../../components/PageHead';
import CtaBand from '../../components/CtaBand';
import { team } from '../../lib/team';

export const metadata = {
  title: 'الفريق',
  description:
    'أربعة مستشارين بمجالات محددة: الشركات والتأسيس، العقود وعلاقات العمل، المنازعات والتحكيم، الامتثال وحماية البيانات.',
};

export default function TeamPage() {
  return (
    <>
      <PageHead
        eyebrow="الفريق"
        title={
          <>
            أربعة أشخاص،
            <br />
            ومجال لكل واحد.
          </>
        }
        lede="لا نعد بفريق ضخم. نعد بأن من يبدأ ملفك هو من ينهيه، وأن تعرف من تتحدث معه ومجال عمله قبل المكالمة."
      />

      <section style={{ paddingBottom: 'clamp(48px, 7vw, 90px)' }}>
        <div className="wrap">
          <div className="team-list">
            {team.map((p, i) => (
              <article className="team-row" key={p.slug} data-reveal>
                <div className="team-row__head">
                  <span className="num-latin team-row__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="d3" style={{ margin: '0 0 0.45rem' }}>
                      {p.name}
                    </h2>
                    <div className="person__role">{p.role}</div>
                  </div>
                </div>

                <p className="team-row__bio muted">{p.bio}</p>

                <dl className="team-row__meta">
                  <div>
                    <dt>الخبرة</dt>
                    <dd>{p.years}</dd>
                  </div>
                  <div>
                    <dt>اللغات</dt>
                    <dd>{p.langs}</dd>
                  </div>
                  <div>
                    <dt>المجال</dt>
                    <dd>{p.focus}</dd>
                  </div>
                </dl>

                <p className="team-row__detail muted">{p.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            تعرف على من
            <br />
            سيعمل على ملفك.
          </>
        }
        text="في المكالمة الأولى تعرف من سيتولى الملف ومجاله، وما إذا كانت المسألة داخل نطاق عمله أو تحتاج جهة أخرى."
      />
    </>
  );
}
