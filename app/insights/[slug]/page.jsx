import Link from 'next/link';
import { articles } from '../../../lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return articles.map((x) => ({ slug: x.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const x = articles.find((a) => a.slug === slug);
  return { title: x ? x.title : 'مقال' };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const x = articles.find((a) => a.slug === slug);
  const more = articles.filter((a) => a.slug !== slug);
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14">
          <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] text-smoke">
            <Link href="/insights" className="hover:text-flame">NOTES</Link><span>/</span><span>{x.date}</span>
          </div>
          <h1 className="h1 max-w-3xl mb-5">{x.title}</h1>
          <p className="font-mono text-[10.5px] text-smoke">{x.author} · {x.minutes} MIN READ</p>
        </div>
      </section>
      <article className="wrap grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <p className="mb-9 border-s-2 border-flame ps-5 text-[17px] font-medium leading-[1.9]">{x.excerpt}</p>
          <div className="prose">
            {x.body.map((s) => (<div key={s.h}><h2>{s.h}</h2><p>{s.p}</p></div>))}
          </div>
          <p className="mt-10 rounded-xl2 border border-line bg-white/50 p-5 text-[12.5px] leading-[2] text-carbon/70">
            محتوى تعريفي عام، ولا يُعد استشارة قانونية. الأنظمة تتغير، ويجب التحقق من النص الساري وقت العمل.
          </p>
        </div>
      </article>
      <section className="border-t-2 border-carbon">
        <div className="wrap py-12">
          <h2 className="h3 mb-6">مقالات أخرى</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/insights/${m.slug}`} className="group box-soft p-5 hover:border-carbon">
                <p className="font-mono text-[10px] text-smoke">{m.date}</p>
                <h3 className="mt-2 text-[15px] font-medium leading-snug group-hover:text-flame">{m.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
