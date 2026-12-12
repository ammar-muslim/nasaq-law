'use client';
import { useState } from 'react';
import Link from 'next/link';
import { site } from '../lib/site';

const nav = [
  { href: '/', label: 'الرئيسية' },
  { href: '/services', label: 'الخدمات' },
  { href: '/team', label: 'الفريق' },
  { href: '/insights', label: 'مقالات' },
  { href: '/faq', label: 'أسئلة' },
  { href: '/contact', label: 'تواصل' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-2 border-carbon bg-paper">
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-medium">{site.name}</span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-smoke">{site.en}</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => <Link key={n.href} href={n.href} className="text-[13px] hover:text-flame">{n.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/contact" className="btn-dark px-5 py-2 text-[12.5px]">احجز مكالمة</Link>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="القائمة" className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border-2 border-carbon lg:hidden">
          <span className="block h-[2px] w-4 bg-carbon" /><span className="block h-[2px] w-4 bg-carbon" />
        </button>
      </div>
      {open && (
        <div className="border-t-2 border-carbon lg:hidden">
          <div className="wrap flex flex-col py-2">
            {nav.map((n) => (<Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-line py-3 text-sm">{n.label}</Link>))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-dark mt-4 mb-4">احجز مكالمة</Link>
          </div>
        </div>
      )}
    </header>
  );
}
