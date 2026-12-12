import Link from 'next/link';
import { team } from '../../lib/data';

export const metadata = { title: 'الفريق' };

export default function Team() {
  return (
    <>
      <section className="border-b-2 border-carbon">
        <div className="wrap py-14">
          <p className="label mb-5">الفريق</p>
          <h1 className="h1 max-w-2xl mb-6">أربعة أشخاص، بأسماء ودرجات.</h1>
          <p className="p max-w-xl">لا نضع صورًا من بنوك الصور ولا ألقابًا غير معتمدة. كل بطاقة تعرض الاسم والدور ودرجة الترافع.</p>
        </div>
      </section>
      <div className="wrap grid gap-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <Link key={m.slug} href={`/team/${m.slug}`} className="group box p-5 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF4A1C]">
            <div className="mb-4 grid aspect-[4/5] place-items-center rounded-xl2 border border-line bg-paper2">
              <span className="font-display text-3xl text-carbon/25">{m.initials}</span>
            </div>
            <h2 className="text-[15.5px] font-medium group-hover:text-flame">{m.name}</h2>
            <p className="text-[12px] text-smoke">{m.role}</p>
            <p className="mt-2 font-mono text-[10.5px] text-smoke">{m.degree}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
