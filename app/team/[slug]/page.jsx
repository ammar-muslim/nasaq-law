import Link from 'next/link';
import { team, services, articles } from '../../../lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return team.map((m) => ({ slug: m.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  return { title: m ? m.name : 'الفريق' };
}

export default async function Member({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  const authored = articles.filter((a) => a.author === m.name);
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-[4/5] place-items-center rounded-xl2 border-2 border-carbon bg-paper2">
              <span className="font-display text-5xl text-carbon/45">{m.initials}</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] text-smoke">
              <Link href="/team" className="hover:text-flame">TEAM</Link><span>/</span><span>{m.slug}</span>
            </div>
            <h1 className="h1 mb-3">{m.name}</h1>
            <p className="mb-6 text-[14px] text-flame">{m.role} · {m.practice}</p>
            <p className="p max-w-2xl mb-8">{m.bio}</p>
            <div className="grid gap-px bg-carbon sm:grid-cols-3">
              <div className="bg-paper p-4"><p className="label mb-1.5">درجة الترافع</p><p className="text-[13px]">{m.degree}</p></div>
              <div className="bg-paper p-4"><p className="label mb-1.5">اللغات</p><p className="text-[13px]">{m.langs}</p></div>
              <div className="bg-paper p-4"><p className="label mb-1.5">التركيز</p><p className="text-[13px]">{m.focus.join(' · ')}</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h3 mb-4">خدمات مرتبطة</h2>
          <div className="grid gap-px bg-carbon sm:grid-cols-2">
            {services.slice(0, 4).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="bg-paper p-4 text-[13.5px] hover:text-flame">{s.title}</Link>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <h2 className="h3 mb-4">التأهيل</h2>
          <ul className="divide-y divide-line border-y border-line">
            {m.edu.map((e) => <li key={e} className="py-3 text-[13px] text-carbon/75">{e}</li>)}
          </ul>
          {authored.length > 0 && (
            <>
              <h2 className="h3 mt-8 mb-4">مقالات</h2>
              {authored.map((x) => (
                <Link key={x.slug} href={`/insights/${x.slug}`} className="block border-t border-line py-3 text-[13.5px] hover:text-flame">{x.title}</Link>
              ))}
            </>
          )}
          <Link href="/contact" className="btn-dark mt-8">تواصل مع {m.name.split(' ')[0]}</Link>
        </div>
      </section>
    </>
  );
}
