'use client';

import { useEffect, useId, useState } from 'react';
import { site } from '../lib/site';

const DEFAULT_MSG = 'مرحبًا، أريد الاستفسار عن خدمة قانونية تناسب مسألة تخص عملي أو منشأتي. ما المعلومات المطلوبة للبدء؟';

export default function WhatsAppFab() {
  const id = useId();
  const href = site.whatsapp;
  const [shown, setShown] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [reading, setReading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setShown(y > 320);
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
      (entries) => setAtFooter(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: '0px 0px -40px 0px', threshold: 0 }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const closeOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  return (
    <div
      className={'wa-preview-shell' + (shown ? ' is-in' : '') + (atFooter ? ' is-out' : '') + (reading ? ' is-reading' : '')}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={closeOnBlur}
    >
      <div id={id} className={'wa-preview-card' + (open ? ' is-open' : '')} role="dialog" aria-label="معاينة رسالة واتساب">
        <div className="wa-preview-head">
          <span className="wa-preview-avatar">ن</span>
          <span><b>نَسَق للمحاماة</b><small>معاينة توضيحية للمحادثة</small></span>
          <button type="button" onClick={() => setOpen(false)} aria-label="إغلاق المعاينة">×</button>
        </div>
        <div className="wa-preview-body">
          <p className="wa-preview-date">رسالة مقترحة لبدء التواصل</p>
          <div className="wa-preview-bubble">{DEFAULT_MSG}<small>معاينة فقط · لم تُرسل بعد</small></div>
          <p className="wa-preview-note">يمكنك تعديل الرسالة داخل واتساب قبل إرسالها.</p>
          <a href={href} target="_blank" rel="noopener noreferrer" className="wa-preview-action">فتح واتساب ومتابعة الرسالة</a>
        </div>
      </div>

      <button
        type="button"
        className="wa-fab"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        aria-label="معاينة رسالة واتساب"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="wa-fab__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
            <path d="M4.6 19.4 5.6 16A7.6 7.6 0 1 1 8.3 18.7L4.6 19.4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M9 8.9c0 3 2.2 5.2 5.2 5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="9" cy="8.9" r="1.5" fill="currentColor" />
          </svg>
        </span>
        <span className="wa-fab__label">واتساب</span>
      </button>
    </div>
  );
}
