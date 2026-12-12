import Link from 'next/link';
import { articles } from '../../lib/data';

export const metadata = { title: 'مقالات' };

export default function Insights() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14">
          <p className="label mb-5">مقالات</p>
          <h1 className="h1 max-w-2xl mb-6">ما نكتبه، بلا حشو.</h1>
          <p className="p max-w-xl">محتوى تعريفي عام، وليس استشارة قانونية.</p>
        </div>
      </section>
      <div className="wrap py-14">
        <div className="divide-y-2 divide-carbon border-y-2 border-carbon">
          {articles.map((x) => (
            <Link key={x.slug} href={`/insights/${x.slug}`} className="group grid gap-4 py-7 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="font-mono text-[10.5px] text-smoke">{x.date}</p>
                <p className="mt-1 font-mono text-[10.5px] text-smoke">{x.minutes} MIN</p>
              </div>
              <div className="md:col-span-9">
                <h2 className="text-[19px] font-medium leading-[1.6] group-hover:text-flame">{x.title}</h2>
                <p className="mt-2 max-w-2xl text-[13px] leading-[1.95] text-carbon/70">{x.excerpt}</p>
                <p className="mt-3 font-mono text-[10.5px] text-smoke">{x.author}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
