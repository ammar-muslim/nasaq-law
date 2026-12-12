import Link from 'next/link';
import { BASE, site } from '../lib/site';
import { services, segments, principles, steps, team, articles, stats, faqs } from '../lib/data';
import ScopeTool from '../components/ScopeTool';
import FaqList from '../components/FaqList';

export default function Home() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="label mb-6">محاماة للمؤسسين والمنشآت الصغيرة · جدة</p>
            <h1 className="h1 mb-6">
              نطاق مكتوب.<br />
              سعر معلوم.<br />
              <span className="text-flame">قرار أوضح.</span>
            </h1>
            <p className="p max-w-xl">
              شركة محاماة حديثة تعمل مع المؤسسين وأصحاب المنشآت الصغيرة: تأسيس، عقود، عمل،
              ومطالبات سداد. نبدأ بورقة واحدة تعرف منها ما سنفعله، ومتى، وبكم.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-dark">احجز مكالمة ٢٠ دقيقة</Link>
              <Link href="/services" className="btn-ghost">الخدمات</Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-carbon pt-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.v}>
                  <p className="font-display text-2xl">{s.k}</p>
                  <p className="mt-0.5 text-[11.5px] text-smoke">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-xl2 border-2 border-carbon">
                <img src={`${BASE}/images/hero.jpg`} alt="" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 start-4 w-[220px] rounded-xl2 border-2 border-carbon bg-paper p-4">
                <p className="font-mono text-[9.5px] tracking-[0.18em] text-smoke">FIRST CALL</p>
                <p className="mt-1 text-[13px] leading-[1.7]">مكالمة أولى بلا مقابل، لتحديد إن كنا مناسبين للمسألة.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-carbon bg-paper2">
        <div className="wrap flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p className="label">ابدأ من هنا</p>
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="chip bg-paper hover:bg-carbon hover:text-paper">{s.title}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] text-flame">01 / THE NASAQ WAY</p>
          <h2 className="h2 mt-4">لا نبيع ساعات. نبيع نتيجة محددة.</h2>
        </div>
        <div className="lg:col-span-8 grid gap-8 sm:grid-cols-2">
          <p className="p">
            معظم العمل القانوني يبدأ بغموض: كم سيكلف، وكم يستغرق، وما الذي سأستلمه في النهاية.
            نحن نبدأ بالعكس: ورقة نطاق فيها العمل والمدة والسعر، ثم تنفيذ، ثم تسليم مرتب.
          </p>
          <p className="p">
            نعمل مع منشآت في بدايتها، لذلك نكتب بلغة تُفهم لا بلغة تُعجب. ولو كانت المسألة خارج
            تخصصنا، نحيلها إلى زميل متخصص ونقول ذلك من أول مكالمة.
          </p>
        </div>
      </section>

      <section className="border-y-2 border-carbon bg-paper">
        <div className="wrap py-16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] text-flame">02 / SERVICES</p>
              <h2 className="h2 mt-3">ست خدمات، بحدود واضحة.</h2>
            </div>
            <Link href="/services" className="btn-ghost px-5 py-2 text-[12.5px]">كل الخدمات</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group box bg-paper p-6 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF4A1C]">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-smoke">{s.en}</span>
                  <span className="rounded-full border border-line px-2 py-0.5 text-[10.5px] text-smoke">{s.group}</span>
                </div>
                <h3 className="mb-2 text-[17px] font-medium leading-snug group-hover:text-flame">{s.title}</h3>
                <p className="text-[12.5px] leading-[1.95] text-carbon/70">{s.excerpt}</p>
                <p className="mt-5 border-t border-line pt-4 font-mono text-[10.5px] text-smoke">{s.days}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-carbon text-paper">
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl2 border-2 border-paper/20">
              <img src={`${BASE}/images/hero.jpg`} alt="" className="aspect-[16/10] w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] text-flame">03 / WHY WRITTEN SCOPE</p>
            <h2 className="h2 mt-4 text-paper">الغموض هو أغلى بند في أي تكليف.</h2>
            <p className="mt-5 max-w-lg text-[14px] leading-[2] text-paper/65">
              عندما لا يُكتب النطاق، يتحول كل سؤال إلى تفاوض، وكل تعديل إلى فاتورة. ورقة النطاق
              تحمي الطرفين: تعرف ما اشتريته، ونعرف ما التزمنا به.
            </p>
            <Link href="/about" className="btn mt-7 border-paper text-paper hover:bg-paper hover:text-carbon">كيف نعمل</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <p className="font-mono text-[11px] text-flame">04 / WHO WE WORK WITH</p>
        <h2 className="h2 mt-3 mb-10 max-w-2xl">من نعمل معهم.</h2>
        <div className="grid gap-px bg-carbon md:grid-cols-4">
          {segments.map((s) => (
            <div key={s.t} className="bg-paper p-6">
              <p className="font-mono text-[11px] text-smoke">{s.n}</p>
              <h3 className="mt-3 mb-2 text-[16px] font-medium">{s.t}</h3>
              <p className="text-[12.5px] leading-[1.95] text-carbon/70">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-carbon bg-paper2">
        <div className="wrap grid gap-px py-0 md:grid-cols-4">
          {principles.map((p) => (
            <div key={p.n} className="border-carbon px-2 py-8 md:border-s-2 md:first:border-s-0">
              <p className="font-mono text-[11px] text-flame">{p.n}</p>
              <h3 className="mt-2 text-[15px] font-medium">{p.t}</h3>
              <p className="mt-1 text-[12px] leading-[1.9] text-smoke">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] text-flame">05 / PROCESS</p>
            <h2 className="h2 mt-3">أربع خطوات، معلنة من البداية.</h2>
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y-2 divide-carbon border-y-2 border-carbon">
              {steps.map((s) => (
                <li key={s.n} className="flex items-start gap-5 py-5">
                  <span className="font-mono text-[12px] text-flame">{s.n}</span>
                  <div>
                    <h3 className="text-[15.5px] font-medium">{s.t}</h3>
                    <p className="mt-1 text-[13px] leading-[1.95] text-carbon/70">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-carbon bg-paper">
        <div className="wrap py-16">
          <p className="font-mono text-[11px] text-flame">06 / SCOPE PREVIEW</p>
          <h2 className="h2 mt-3 mb-3">اعرف شكل النطاق قبل المكالمة.</h2>
          <p className="muted mb-10 max-w-xl">اختر نوع العمل وحجمه، وشاهد ما ستحصل عليه وما نحتاجه منك. السعر يُرسل في ورقة النطاق بعد المكالمة.</p>
          <ScopeTool />
        </div>
      </section>

      <section className="wrap py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] text-flame">07 / TEAM</p>
            <h2 className="h2 mt-3">أربعة أشخاص، بأسماء ودرجات.</h2>
          </div>
          <Link href="/team" className="btn-ghost px-5 py-2 text-[12.5px]">الفريق</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <Link key={m.slug} href={`/team/${m.slug}`} className="group">
              <div className="mb-4 grid aspect-[4/5] place-items-center rounded-xl2 border-2 border-carbon bg-paper2 transition group-hover:bg-carbon">
                <span className="font-display text-3xl text-carbon/45 transition group-hover:text-paper/60">{m.initials}</span>
              </div>
              <h3 className="text-[15.5px] font-medium group-hover:text-flame">{m.name}</h3>
              <p className="text-[12px] text-smoke">{m.role}</p>
              <p className="mt-1 font-mono text-[10.5px] text-smoke">{m.degree}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-carbon bg-paper2">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] text-flame">08 / FAQ</p>
            <h2 className="h2 mt-3 mb-4">أسئلة قبل المكالمة.</h2>
            <p className="muted">أكثر ما يُسأل عن الأتعاب وطريقة العمل.</p>
            <Link href="/faq" className="mt-5 inline-block text-[12.5px] link-u">كل الأسئلة</Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] text-flame">09 / NOTES</p>
            <h2 className="h2 mt-3">ما نكتبه.</h2>
          </div>
          <Link href="/insights" className="btn-ghost px-5 py-2 text-[12.5px]">كل المقالات</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((x) => (
            <Link key={x.slug} href={`/insights/${x.slug}`} className="group box-soft p-6 transition hover:border-carbon">
              <p className="font-mono text-[10.5px] text-smoke">{x.date} · {x.minutes} MIN</p>
              <h3 className="mt-3 text-[16px] font-medium leading-snug group-hover:text-flame">{x.title}</h3>
              <p className="mt-2 text-[12.5px] leading-[1.95] text-carbon/70">{x.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pb-8">
        <div className="box bg-carbon p-8 text-paper sm:p-12">
          <p className="font-mono text-[11px] text-flame">10 / START</p>
          <h2 className="h2 mt-3 mb-3 text-paper">اكتب المسألة في سطرين.</h2>
          <p className="mb-8 max-w-xl text-[13.5px] leading-[2] text-paper/65">
            نرد خلال يوم عمل. المكالمة الأولى ٢٠ دقيقة بلا مقابل، وتنتهي بورقة نطاق إن قررنا المتابعة.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-flame">نموذج التواصل</Link>
            <a href={site.whatsapp} className="btn border-paper text-paper hover:bg-paper hover:text-carbon">واتساب</a>
          </div>
        </div>
      </section>
    </>
  );
}
