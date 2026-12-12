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
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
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
              <Link
                key={item.href}
                href={item.href}
                className="nav__link"
                aria-current={isCurrent(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <Link href="/contact" className="btn btn--sm" style={{ display: 'none' }} aria-hidden="true" tabIndex={-1}>
              مكالمة
            </Link>
            <Link href="/contact" className="btn btn--sm">
              احجز مكالمة
            </Link>
            <button
              type="button"
              className={`burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="قائمة الجوال">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="m-link"
              style={{ '--i': i }}
              tabIndex={open ? 0 : -1}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          <a href={site.phoneHref} className="small" dir="ltr" tabIndex={open ? 0 : -1}>
            {site.phone}
          </a>
          <a href={site.emailHref} className="small" tabIndex={open ? 0 : -1}>
            {site.email}
          </a>
          <span className="small">{site.hours}</span>
        </div>
      </div>
    </>
  );
}
