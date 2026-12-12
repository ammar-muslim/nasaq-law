import Link from 'next/link';
import { site } from '../lib/site';
import { services } from '../lib/data';

export default function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-carbon bg-carbon text-paper">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-3xl">{site.name}</p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-paper/40">{site.en}</p>
          <p className="mt-5 max-w-sm text-[13px] leading-[2] text-paper/60">{site.intro}</p>
          <p className="mt-5 font-mono text-[11px] text-paper/40">{site.city} · {site.founded}</p>
        </div>
        <div className="md:col-span-3">
          <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-flame">SERVICES</p>
          <ul className="space-y-2 text-[13px] text-paper/70">
            {services.slice(0, 4).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-flame">{s.title}</Link></li>)}
            <li><Link href="/services" className="text-flame">كل الخدمات</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-flame">CONTACT</p>
          <ul className="space-y-2 text-[13px] text-paper/70">
            <li dir="ltr" className="text-right">{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.hours}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={site.whatsapp} className="btn-flame px-4 py-2 text-[12px]">واتساب</a>
            <Link href="/contact" className="btn border-paper/40 text-paper px-4 py-2 text-[12px] hover:bg-paper hover:text-carbon">نموذج</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="wrap flex flex-col gap-2 py-4 text-[11px] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© ٢٠٢٦ {site.full}</p>
          <p className="flex items-center gap-2">
            <span className="border border-paper/25 px-2 py-0.5 text-paper/60">نموذج تصميمي</span>
            <span>موقع تجريبي لأغراض العرض، ولا يمثل مكتب محاماة قائمًا.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
