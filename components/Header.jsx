'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '../lib/site';
import Logo from './Logo';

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
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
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
            <Logo />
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
            <Link href="/contact" className="btn btn--solid btn--sm">
              احجز مكالمة <span className="arr">←</span>
            </Link>
            <button type="button" className="burger" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} aria-controls="nasaq-mobile-nav" onClick={() => setOpen((value) => !value)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`sheet${open ? ' is-open' : ''}`} id="nasaq-mobile-nav" role="dialog" aria-modal="true" aria-label="القائمة" aria-hidden={!open}>
        <button className="sheet__close" onClick={() => setOpen(false)}>إغلاق</button>
        {nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
        ))}
        <Link href="/careers" onClick={() => setOpen(false)}>وظائف</Link>
        <Link href="/faq" onClick={() => setOpen(false)}>أسئلة شائعة</Link>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--lime)' }}>واتساب</a>
        <span className="small" style={{ marginTop: 'auto' }}>{site.email}</span>
      </div>
    </>
  );
}
