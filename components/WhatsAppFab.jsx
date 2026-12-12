'use client';

import { useEffect, useState } from 'react';

const DEFAULT_MSG =
  'السلام عليكم، وصلت لموقع نَسَق وأحتاج أتكلم مع المكتب بخصوص مسألة قانونية.';

export default function WhatsAppFab({ message = DEFAULT_MSG }) {
  const href = `https://wa.me/201029167957?text=${encodeURIComponent(message)}`;
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      className={`wa-fab${shown ? ' is-in' : ''}`}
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
