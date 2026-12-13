import Link from 'next/link';
import { site, img, principles, steps, segments, stats, quotes } from '../lib/site';
import { services } from '../lib/services';
import { cases } from '../lib/cases';
import { team } from '../lib/team';
import { articles } from '../lib/articles';
import { faqs } from '../lib/faqs';
import Marquee from '../components/Marquee';
import Scrolly from '../components/Scrolly';
import CtaBand from '../components/CtaBand';

const serviceNames = services.map((s) => s.title);

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__glow" />
          <div className="hero__grid">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="wrap hero__inner">
          <div className="hero__layout">
            <div className="hero__copy">
              <span className="eyebrow">NASAQ — JEDDAH · EST. 2014</span>

              <h1 className="display d1 hero__title">
                <span className="ln">
                  <span style={{ '--i': 0 }}>قانون</span>
                </span>
                <span className="ln">
                  <span style={{ '--i': 1 }}>
                    بلا مفاجآت<span className="accent">.</span>
                  </span>
                </span>
              </h1>

              <p className="lede hero__lede">{site.intro}</p>

              <div className="hero__cta">
                <Link href="/contact" className="btn btn--solid">
                  احجز مكالمة ٢٠ دقيقة <span className="arr">←</span>
                </Link>
                <Link href="/services" className="btn">
                  استعرض الخدمات
                </Link>
              </div>

              <div className="hero__stats">
                <span className="chip">
                  <b>١١</b> سنة خبرة
                </span>
                <span className="chip">
                  <b>٤٨٠</b> ملفًا منجزًا
                </span>
                <span className="chip">رد خلال يوم عمل</span>
              </div>
            </div>

            <div className="hero__visual">

              <figure className="hero__figure" data-parallax="0.05">
                <img
                  src={img('hero.jpg')}
                  alt="واجهة مبنى إداري بضوء النهار"
                  width="1400"
                  height="1786"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption className="hero__cap">جدة · حي الروضة</figcaption>
              </figure>

              <span className="hero__rail" aria-hidden="true">NASAQ — EST. 2014 — JEDDAH</span>

              <div className="hero__card card glass" data-reveal>
                <span className="eyebrow eyebrow-ar">قبل أي عمل</span>
                <ul className="hero__list">
                  <li>ورقة نطاق مكتوبة</li>
                  <li>سعر محدد مقدمًا</li>
                  <li>رد في يوم عمل</li>
                </ul>
                <p className="small hero__cardnote">
                  لا نبدأ ملفًا بلا نطاق موقّع.
                </p>
              </div>
            </div>
          </div>

          <div className="hero__scroll">
            <span className="scroll-cue">
              <i aria-hidden="true" />
              مرّر للأسفل
            </span>
          </div>
        </div>
      </section>

      <Marquee items={serviceNames} label="خدمات المكتب" />

      <section className="stats-band" aria-label="أرقام المكتب">
        <div className="wrap">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.t} data-reveal>
                <div className="stat__n">
                  <b data-count={s.n}>٠</b>
                  <em>{s.suffix}</em>
                </div>
                <div className="stat__t">{s.t}</div>
                <div className="stat__d">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="logic">
        <div className="wrap split">
          <div className="sticky-col">
            <span className="eyebrow">01 — الفكرة</span>
            <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
              المشكلة ليست
              <br />
              القانون،
              <br />
              <span style={{ color: 'var(--sand-45)' }}>بل الغموض.</span>
            </h2>
            <p className="lede" style={{ marginTop: '1.4rem', maxWidth: '34ch' }}>
              منشأة صغيرة لا تحتاج مكتبًا ضخمًا، بل تحتاج أن تعرف ماذا سيحدث، ومتى، وبكم.
            </p>
          </div>

          <div>
            <p className="d3" data-reveal style={{ margin: '0 0 2.4rem', maxWidth: '30ch' }}>
              نبيع الوضوح: نطاق مكتوب، وسعر معلوم، وتسليم تقرأه مرة وتفهمه.
            </p>

            <div className="principles">
              {principles.map((p, i) => (
                <article
                  className="card principle"
                  key={p.n}
                  data-glow
                  data-reveal
                  style={{ '--d': `${i * 80}ms` }}
                >
                  <span className="num-latin principle__n">{p.n}</span>
                  <h3 className="d4" style={{ margin: '0 0 0.5rem' }}>
                    {p.t}
                  </h3>
                  <p className="muted" style={{ margin: 0, lineHeight: 1.85 }}>
                    {p.d}
                  </p>
                </article>
              ))}
            </div>

            <div style={{ marginTop: '2.4rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/about" className="link-u">
                كيف نعمل بالتفصيل <span>←</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">02 — الخدمات</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                ثماني خدمات،
                <br />
                كل واحدة بنطاق مكتوب.
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: '36ch' }}>
              لكل خدمة مدة تسليم ومخرجات تعرفها قبل البدء، وما لا يشمله النطاق مكتوب أيضًا.
            </p>
          </div>

          <div className="svc-grid">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="svc-grid__item"
                style={{ '--i': i }}
              >
                <article
                  className={`card svc-card${i === 0 || i === services.length - 1 ? ' svc-card--feature' : ''}`}
                  data-glow
                >
                  <span className="svc-card__n">{String(i + 1).padStart(2, '0')}</span>
                  <div className={i === 0 || i === services.length - 1 ? 'svc-card__body svc-card__body--feature' : undefined}>
                    <div>
                      <div className="svc-card__t">
                        <h3 className="d3" style={{ margin: 0 }}>
                          {s.title}
                        </h3>
                        <span className="svc-card__en">{s.en}</span>
                      </div>
                      <p className="muted" style={{ margin: '0.6rem 0 0', maxWidth: '62ch' }}>
                        {s.excerpt}
                      </p>
                      <div className="svc-card__meta">
                        <span className="tag">{s.group}</span>
                        <span className="tag">{s.days}</span>
                        <span className="svc-card__out">{s.deliver}</span>
                      </div>
                    </div>
                    {(i === 0 || i === services.length - 1) && (
                      <ul className="svc-card__list">
                        {s.items.slice(0, 3).map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                        <li className="svc-card__listmore">وثلاث نقاط أخرى داخل صفحة الخدمة</li>
                      </ul>
                    )}
                  </div>
                  <span className="svc-card__go" aria-hidden="true">
                    ↖
                  </span>
                </article>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '2.4rem' }}>
            <Link href="/services" className="link-u">
              كل الخدمات ومخرجاتها <span>←</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="cases">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">03 — ملفات</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                ثلاثة ملفات،
                <br />
                وما انتهت إليه.
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: '36ch' }}>
              بلا أسماء عملاء وبلا أرقام قضايا: نوع المسألة، وحجمها، ومدتها، والنتيجة كما وردت في
              المستندات.
            </p>
          </div>

          <div className="case-grid">
            {cases.map((c) => (
              <Link key={c.slug} href="/cases" className="card case-card" data-reveal>
                <span className="eyebrow eyebrow-ar">{c.sector}</span>
                <h3 className="d3" style={{ margin: 0 }}>
                  {c.title}
                </h3>
                <p className="small muted" style={{ margin: 0 }}>
                  {c.summary}
                </p>
                <div className="case-card__meta">
                  <span className="tag">{c.duration}</span>
                  <span className="tag">{c.size}</span>
                </div>
                <p className="case-card__res">{c.result}</p>
                <span className="case-card__go">
                  اقرأ الملف <span>←</span>
                </span>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '2.4rem' }}>
            <Link href="/cases" className="link-u">
              كل الملفات <span>←</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">04 — كيف نعمل</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                أربع خطوات،
                <br />
                ولكل خطوة مخرج.
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: '36ch' }}>
              العمل يمرّ بأربع مراحل واضحة. تعرف في كل مرحلة ما تستلمه، وما هو مطلوب منك.
            </p>
          </div>
          <Scrolly steps={steps} />
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="stats" data-reveal>
            <div className="stat">
              <div className="stat__num">
                <span data-count="8">٠</span>
              </div>
              <div className="small">خدمات محددة النطاق</div>
            </div>
            <div className="stat">
              <div className="stat__num">
                <span data-count="4">٠</span>
              </div>
              <div className="small">مستشارون في الفريق</div>
            </div>
            <div className="stat">
              <div className="stat__num">
                <span data-count="3">٠</span>
              </div>
              <div className="small">مقالات منشورة</div>
            </div>
            <div className="stat">
              <div className="stat__num">٢٠٢٥</div>
              <div className="small">سنة تأسيس المكتب</div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band__media" data-parallax="0.14">
          <img src={img('band.jpg')} alt="تفاصيل معمارية داخل مبنى إداري" width="1800" height="1000" loading="lazy" decoding="async" />
        </div>
        <div className="wrap band__inner">
          <p className="display d2" data-reveal style={{ maxWidth: '24ch' }}>
            الوضوح ليس خدمة إضافية،
            <br />
            <span className="accent">بل هو الخدمة.</span>
          </p>
        </div>
      </section>

      <section className="section" id="team">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">05 — الفريق</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                أربعة أشخاص،
                <br />
                ومجال لكل واحد.
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: '36ch' }}>
              نعمل بفريق صغير ومحدد التخصص بدلًا من مكتب يعد بعشرين تخصصًا. من يبدأ ملفك هو من ينهيه.
            </p>
          </div>

          <div className="team-strip">
            {team.map((p, i) => (
              <div className="team-strip__row" key={p.slug} data-reveal style={{ '--d': `${i * 60}ms` }}>
                <span className="num-latin team-strip__n">{String(i + 1).padStart(2, '0')}</span>
                <div className="team-strip__name">
                  <h3 className="d4" style={{ margin: 0 }}>
                    {p.name}
                  </h3>
                  <span className="person__role">{p.role}</span>
                </div>
                <span className="team-strip__meta">{p.years}</span>
                <span className="team-strip__meta">{p.langs}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.4rem' }}>
            <Link href="/team" className="link-u">
              تعرّف على الفريق <span>←</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="segments">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">06 — من نعمل معه</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                أربع فئات،
                <br />
                وحدود واضحة.
              </h2>
            </div>
          </div>
          <div className="segments">
            {segments.map((s, i) => (
              <div className="segment" key={s.t} data-reveal style={{ '--d': `${i * 60}ms` }}>
                <span className="num-latin segment__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="d4" style={{ margin: '0 0 0.4rem' }}>
                  {s.t}
                </h3>
                <p className="muted" style={{ margin: 0, lineHeight: 1.85 }}>
                  {s.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="insights">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">08 — مقالات</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                ما نكتبه،
                <br />
                وما نراه في الملفات.
              </h2>
            </div>
            <Link href="/insights" className="link-u">
              كل المقالات <span>←</span>
            </Link>
          </div>

          <div className="post-list">
            {articles.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="post-row">
                <span className="post-row__date num-latin">{p.dateISO}</span>
                <h3 className="post-row__title">{p.title}</h3>
                <span className="tag">{p.tag}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="quotes">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">07 — آراء</span>
              <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
                ما يقوله
                <br />
                من عمل معنا.
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: '34ch' }}>
              بلا أسماء، بحسب القطاع والدور. النصوص كما وردت، بعد حذف ما يعرّف بصاحبها.
            </p>
          </div>
          <div className="quotes">
            {quotes.map((q) => (
              <figure className="card quote" key={q.who + q.org} data-reveal>
                <span className="quote__mark" aria-hidden="true">
                  ”
                </span>
                <blockquote>{q.q}</blockquote>
                <figcaption>
                  <b>{q.who}</b>
                  <span>{q.org}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap split">
          <div className="sticky-col">
            <span className="eyebrow">09 — أسئلة</span>
            <h2 className="display d2" style={{ marginTop: '1.1rem' }}>
              أسئلة تُسأل
              <br />
              في أول مكالمة.
            </h2>
            <p className="lede" style={{ marginTop: '1.3rem', maxWidth: '30ch' }}>
              إجابات مختصرة عن المدة، واللائحة، والمستحقات، والأتعاب.
            </p>
            <div style={{ marginTop: '1.6rem' }}>
              <Link href="/faq" className="link-u">
                كل الأسئلة <span>←</span>
              </Link>
            </div>
          </div>

          <div className="faq">
            {faqs.slice(0, 6).map((f, i) => (
              <details className="faq__item" key={f.q} open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <div className="faq__a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
