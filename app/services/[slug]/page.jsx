import Link from 'next/link';
import { services, team } from '../../../lib/data';
import { site } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s ? s.title : 'خدمة' };
}

export default async function Service({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  const lead = team.find((m) => m.practice.includes(s.title.split(' ')[0])) || team[0];
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-12">
          <div className="mb-5 flex items-center gap-2 font-mono text-[10.5px] text-smoke">
            <Link href="/services" className="hover:text-flame">SERVICES</Link>
            <span>/</span><span>{s.en}</span>
          </div>
          <h1 className="h1 max-w-3xl mb-6">{s.title}</h1>
          <p className="p max-w-2xl">{s.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="chip bg-carbon text-paper">{s.group}</span>
            <span className="chip">{s.days}</span>
            <span className="chip">المسؤول: {lead.name}</span>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h3 mb-5">ما يشمله العمل</h2>
          <ul className="grid gap-px bg-carbon sm:grid-cols-2">
            {s.items.map((it) => <li key={it} className="bg-paper p-4 text-[13.5px] leading-[1.8]">{it}</li>)}
          </ul>
          <h2 className="h3 mt-10 mb-4">متى تحتاج هذه الخدمة</h2>
          <ul className="space-y-3">
            {s.when.map((w) => (
              <li key={w} className="flex gap-3 text-[13.5px] leading-[1.95] text-carbon/75">
                <span className="text-flame" aria-hidden>■</span><span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <div className="box p-6">
            <p className="label mb-3">ماذا تستلم</p>
            <p className="text-[14px] leading-[1.9]">{s.get}</p>
            <p className="label mt-6 mb-3">المدة التقديرية</p>
            <p className="text-[14px]">{s.days}</p>
            <p className="label mt-6 mb-3">السعر</p>
            <p className="text-[13px] leading-[1.9] text-carbon/70">يُرسل في ورقة نطاق بعد المكالمة الأولى، مبلغًا ثابتًا أو مراحل مرتبطة بالتسليم.</p>
            <Link href="/contact" className="btn-flame mt-6 w-full">اطلب ورقة نطاق</Link>
            <a href={site.whatsapp} className="btn-ghost mt-2 w-full">اسأل على واتساب</a>
          </div>
          <p className="mt-4 text-[11px] leading-[1.9] text-smoke">المدة تقديرية وتتغير بحسب جاهزية المستندات من طرفك.</p>
        </div>
      </section>
    </>
  );
}
