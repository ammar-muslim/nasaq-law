'use client';

import { useEffect } from 'react';

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    document.body.classList.add('is-loaded');

    // progress bar
    const bar = document.querySelector('.progress');
    if (bar) {
      const onScroll = () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    // reveal + clip
    const els = Array.from(document.querySelectorAll('[data-reveal],[data-clip]'));
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
    } else {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add('is-in');
      });
      const io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      els.forEach((el) => { if (!el.classList.contains('is-in')) io.observe(el); });
      cleanups.push(() => io.disconnect());
    }

    // light parallax on images
    const px = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!reduce && px.length) {
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const vh = window.innerHeight;
          px.forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) return;
            const speed = parseFloat(el.dataset.parallax) || 0.06;
            el.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1) + 'px');
          });
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    }

    // counters
    const fmt = (v) => Math.round(v).toLocaleString('ar-EG');
    const counters = Array.from(document.querySelectorAll('[data-count]'));
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      if (reduce) { el.textContent = fmt(target); return; }
      const dur = 1400;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (counters.length) {
      if (!('IntersectionObserver' in window)) counters.forEach(run);
      else {
        const io2 = new IntersectionObserver((es) => es.forEach((en) => {
          if (en.isIntersecting) { run(en.target); io2.unobserve(en.target); }
        }), { threshold: 0.6 });
        counters.forEach((c) => io2.observe(c));
        cleanups.push(() => io2.disconnect());
      }
    }

    // scrollytelling steps drive the sticky panel
    const steps = Array.from(document.querySelectorAll('[data-step]'));
    const big = document.querySelector('[data-big]');
    const label = document.querySelector('[data-label]');
    if (steps.length && ('IntersectionObserver' in window)) {
      const io3 = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const el = en.target;
            steps.forEach((s) => s.classList.toggle('is-on', s === el));
            if (big) big.textContent = el.dataset.n || '';
            if (label) label.textContent = el.dataset.t || '';
          }
        });
      }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
      steps.forEach((s) => io3.observe(s));
      cleanups.push(() => io3.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
