'use client';
import { useState } from 'react';
import Link from 'next/link';
import { services, groups } from '../lib/data';

export default function ServiceFilter() {
  const [g, setG] = useState('الكل');
  const list = g === 'الكل' ? services : services.filter((s) => s.group === g);
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {groups.map((x) => (
            <button key={x} onClick={() => setG(x)} className={`chip ${g === x ? 'chip-on' : 'hover:bg-paper2'}`}>{x}</button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-smoke">{list.length} / {services.length}</span>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="group box p-6 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#0C0C0C]">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] text-smoke">{s.en}</span>
              <span className="rounded-full border border-line px-2 py-0.5 text-[10.5px] text-smoke">{s.group}</span>
            </div>
            <h3 className="mb-2 text-[17px] font-medium leading-snug group-hover:text-flame">{s.title}</h3>
            <p className="text-[12.5px] leading-[1.95] text-carbon/70">{s.excerpt}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="font-mono text-[10.5px] text-smoke">{s.days}</span>
              <span className="text-flame" aria-hidden>←</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
