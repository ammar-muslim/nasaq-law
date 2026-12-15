import Link from 'next/link';
import { site, principles, steps, img } from '../lib/site';
import { services } from '../lib/services';
import { cases } from '../lib/cases';
import { team } from '../lib/team';
import { articles } from '../lib/articles';
import { faqs } from '../lib/faqs';
import { awards, clients, whyus } from '../lib/firm';
import Marquee from '../components/Marquee';
import Scrolly from '../components/Scrolly';
import CtaBand from '../components/CtaBand';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__lines" aria-hidden="true" />
        <div className="wrap hero__inner">
          <div className="hero__grid">
            <div className="hero__col">
              <span className="eyebrow">NASAQ — JEDDAH · LEGAL COUNSEL</span>
              <h1 className="display d1 hero__title">
                <span className="hero__line"><span style={{ '--i': 0 }}>قانون بلا</span></span>
                <span className="hero__line"><span style={{ '--i': 1 }}>مفاجآت<span className="accent">.</span></span></span>
              </h1>
              <p className="lede hero__intro">{site.intro}</p>
              <div className="hero__cta">
                <Link href="/contact" className="btn btn--solid">ابدأ بمسألتك <span className="arr">←</span></Link>
                <Link href="/services" className="btn btn--ghost">استعرض المجالات <span className="arr">↗</span></Link>
              </div>
              <div className="hero__stats">
                <span className="chip">الشركات والتأسيس</span>
                <span className="chip">العقود التجارية</span>
                <span className="chip">المنازعات والامتثال</span>
              </div>
            </div>
            <aside className="hero__col hero__col--side hero__focus-panel">
              <figure className="hero__portrait">
                <img src={img('hero.jpg')} alt="" loading="eager" />
              </figure>
              <span className="eyebrow eyebrow-ar">مجالات العمل</span>
              <h2 className="display d3">قراءة قانونية<br/>تبدأ من احتياجك.</h2>
              <p className="small">مسارات مترابطة تساعد المنشآت على تنظيم علاقاتها وقراراتها والتعامل مع المسائل القانونية بوضوح.</p>
              <div className="hero__focus-list">
                <div><b>01</b><span>تأسيس الشركات واتفاقيات الشركاء</span><i>↗</i></div>
                <div><b>02</b><span>العقود والتوريد وعلاقات العمل</span><i>↗</i></div>
                <div><b>03</b><span>المطالبات والمنازعات والتحكيم</span><i>↗</i></div>
                <div><b>04</b><span>الامتثال وحماية البيانات</span><i>↗</i></div>
              </div>
              <div className="hero__focus-foot"><span>LEGAL COUNSEL</span><span>JEDDAH · KSA</span></div>
            </aside>
          </div>
          <div className="hero__signature" aria-label="نَسَق — منهج واضح في العمل القانوني">
            <span className="hero__signature-mark" aria-hidden="true">ن</span>
            <span className="hero__signature-copy"><b>منهج واضح. نطاق مكتوب.</b><small>LEGAL COUNSEL · JEDDAH</small></span>
            <span className="hero__signature-index" aria-hidden="true">01 / 03</span>
          </div>
          <div className="hero__scroll"><i aria-hidden="true" />مرّر للأسفل</div>
        </div>
      </section>

      <Marquee items={services.map((s) => s.title)} label="مجالات العمل" />

      <section className="section" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">01 — المجالات</span>
              <h2 className="display d2" data-reveal>ثماني مجالات،<br />كل واحدة بنطاق مكتوب.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '38ch' }} data-reveal>
              لكل مجال مدة تسليم ومخرجات تعرفها قبل البدء، وما لا يشمله النطاق مكتوب أيضًا.
            </p>
          </div>

          <div className="svc-list">
            {services.map((s, i) => (
              <Link href={`/services/${s.slug}`} className="svc-row" key={s.slug} data-reveal style={{ '--i': i }}>
                <span className="svc-row__n">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="svc-row__t">{s.title}</span>
                  <span className="svc-row__en" style={{ display: 'block', marginTop: '.3rem' }}>{s.en}</span>
                </span>
                <span className="svc-row__meta">
                  <span className="tag">{s.group}</span>
                  <span className="tag">{s.days}</span>
                </span>
                <span className="svc-row__go" aria-hidden="true">↖</span>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link href="/services" className="link-u">كل المجالات ومخرجاتها <span>←</span></Link>
          </div>
        </div>
      </section>

      <section className="section" id="how" style={{ background: 'var(--ink-2)', borderBlock: '1px solid var(--line)' }}>
        <Scrolly steps={steps} />
      </section>

      <section className="section" id="cases">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">02 — المسائل</span>
              <h2 className="display d2" data-reveal>ثلاث مسائل قانونية،<br />ومنهج فحصها.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '34ch' }} data-reveal>
              تعرض هذه المسائل أنواعًا من الوقائع والمستندات والأسئلة التي يبدأ منها التقييم، قبل تحديد المسار المناسب.
            </p>
          </div>

          <div className="case-strip">
            {cases.map((c) => (
              <Link href="/cases" className="case-card" key={c.slug} data-reveal>
                <span className="case-card__sector">{c.sector}</span>
                <h3 className="d3" style={{ margin: 0 }}>{c.title}</h3>
                <p className="small" style={{ margin: 0 }}>{c.summary}</p>
                <div className="case-card__meta">
                  <span className="tag">{c.duration}</span>
                  <span className="tag">{c.size}</span>
                </div>
                <p className="case-card__res">{c.result}</p>
              </Link>
            ))}
          </div>

          <div style={{ marginTop: '1.8rem' }}>
            <Link href="/cases" className="link-u">كل المسائل <span>←</span></Link>
          </div>
        </div>
      </section>

      <section className="section" id="why" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">03 — لماذا نَسَق</span>
              <h2 className="display d2" data-reveal>أربعة أسباب<br />يمكن التحقق منها.</h2>
            </div>
          </div>
          <div className="posts posts--2">
            {whyus.map((w, i) => (
              <article className="card" key={w.t} data-reveal style={{ '--i': i }}>
                <span className="num-latin" style={{ color: 'var(--lime)', fontSize: '.78rem' }}>0{i + 1}</span>
                <h3 className="d3" style={{ margin: '.6rem 0 .7rem' }}>{w.t}</h3>
                <p className="small" style={{ margin: 0 }}>{w.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="team" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">04 — المسارات القانونية</span>
              <h2 className="display d2" data-reveal>تخصصات مترابطة،<br />ومسؤوليات محددة.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '34ch' }} data-reveal>
              تخصصات مترابطة في الشركات والعقود والمنازعات والامتثال.
            </p>
          </div>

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
                </span>
                <span className="person__go">البروفايل ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="insights" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head__r">
              <span className="eyebrow">05 — مقالات</span>
              <h2 className="display d2" data-reveal>ما نكتبه،<br />وما نراه في الملفات.</h2>
            </div>
            <p className="lede" style={{ maxWidth: '32ch' }} data-reveal>مقالات توعوية تشرح مسائل قانونية متكررة بلغة واضحة.</p>
          </div>

          <div className="posts">
            {articles.map((ar, i) => (
              <Link href={`/insights/${ar.slug}`} className="post-card" key={ar.slug} data-reveal style={{ '--i': i }}>
                <span className="post-card__meta">
                  <span>{ar.tag}</span>
                  <span>·</span>
                  <span>{ar.read}</span>
                </span>
                <h3>{ar.title}</h3>
                <p className="small" style={{ margin: 0 }}>{ar.excerpt}</p>
                <span className="link-u" style={{ alignSelf: 'start', marginTop: '.4rem' }}>اقرأ المقال <span>←</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap split-8-12">
          <div>
            <span className="eyebrow">08 — أسئلة</span>
            <h2 className="display d2" style={{ marginTop: '1rem' }} data-reveal>أسئلة تُسأل<br />في أول مكالمة.</h2>
            <div style={{ marginTop: '1.4rem' }}>
              <Link href="/faq" className="link-u">كل الأسئلة <span>←</span></Link>
            </div>
          </div>
          <div className="acc">
            {faqs.slice(0, 6).map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<i aria-hidden="true">+</i></summary>
                <div className="acc__body"><div><p>{f.a}</p></div></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>قرار واحد<br />تعرفه قبل البدء.</>}
        text="فهم أولي للمسألة، ثم عرض مكتوب يوضح النطاق والمخرجات والأتعاب قبل البدء."
      />

      <Marquee items={principles.map((p) => p.t)} label="مبادئ العمل" reverse lime />
    </>
  );
}
