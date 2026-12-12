'use client';

import { useEffect, useState } from 'react';

const DEFAULT_MSG =
  'السلام عليكم، وصلت لموقع نَسَق وأحتاج أتكلم مع المكتب بخصوص مسألة قانونية.';

export default function WhatsAppFab({ message = DEFAULT_MSG }) {
  const href = `https://wa.me/201029167957?text=${encodeURIComponent(message)}`;
  const [shown, setShown] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [reading, setReading] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setShown(y > 320);
        // on narrow screens the docked bar would sit on the line being read, so it steps aside while the page moves down
        const delta = y - lastY;
        if (Math.abs(delta) > 6) {
          setReading(delta > 0 && y > 460);
          lastY = y;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setAtFooter(entries.some((e) => e.isIntersecting)),
      { rootMargin: '0px 0px -40px 0px', threshold: 0 }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, []);
  return (
    <a
      className={`wa-fab${shown ? ' is-in' : ''}${atFooter ? ' is-out' : ''}${reading ? ' is-reading' : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل مع المكتب عبر واتساب"
    >
      <span className="wa-fab__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
          <path
            d="M4.6 19.4 5.6 16A7.6 7.6 0 1 1 8.3 18.7L4.6 19.4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9 8.9c0 3 2.2 5.2 5.2 5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="9" cy="8.9" r="1.5" fill="currentColor" />
        </svg>
      </span>
      <span className="wa-fab__label">واتساب</span>
    </a>
  );
}
