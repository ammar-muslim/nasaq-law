'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '../lib/site';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isCurrent = (href) => pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <>
      <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
        <div className="wrap site-header__inner">
          <Link href="/" className="brand" aria-label={`${site.full} — الصفحة الرئيسية`}>
            <span>
              {site.name}
              <span className="brand__en">{site.en}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="القائمة الرئيسية">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav__link" aria-current={isCurrent(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__cta">
            <ThemeToggle />
            <Link href="/contact" className="btn btn--solid btn--sm">
              احجز مكالمة <span className="arr">←</span>
            </Link>
            <button className="burger" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(true)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`sheet${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label="القائمة">
        <div className="sheet__tools"><ThemeToggle /><button className="sheet__close" onClick={() => setOpen(false)}>إغلاق</button></div>
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
        <Link href="/careers">وظائف</Link>
        <Link href="/faq">أسئلة شائعة</Link>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--lime)' }}>واتساب</a>
        <span className="small" style={{ marginTop: 'auto' }}>{site.email}</span>
      </div>
    </>
  );
}
