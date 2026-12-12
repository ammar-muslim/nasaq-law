'use client';

import { useEffect } from 'react';

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    // scroll reveal
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduce || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-in');
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
      );
      // anything already on screen (or above it) shows immediately, without waiting on the observer
      revealEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.94 && r.bottom > 0) el.classList.add('is-in');
      });
      revealEls.forEach((el) => {
        el.classList.add('is-watched');
        io.observe(el);
      });
      cleanups.push(() => io.disconnect());
    }

    // light parallax
    const pxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!reduce && pxEls.length) {
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const vh = window.innerHeight;
          pxEls.forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.bottom < -240 || r.top > vh + 240) return;
            const speed = parseFloat(el.dataset.parallax) || 0.1;
            const off = (r.top + r.height / 2 - vh / 2) * -speed;
            el.style.setProperty('--py', off.toFixed(1) + 'px');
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

    // pointer glow on cards
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      let last = null;
      const onMove = (e) => {
        const card = e.target.closest?.('[data-glow]');
        if (!card || card === last) return;
        last = card;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', onMove));
    }

    // counters
    const counters = Array.from(document.querySelectorAll('[data-count]'));
    const fmt = (v) => Math.round(v).toLocaleString('ar-EG');
    const run = (el) => {
      const target = parseFloat(el.dataset.count);
      if (reduce) {
        el.textContent = fmt(target);
        return;
      }
      const dur = 1500;
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (counters.length) {
      if (!('IntersectionObserver' in window)) counters.forEach(run);
      else {
        const io2 = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                run(en.target);
                io2.unobserve(en.target);
              }
            });
          },
          { threshold: 0.5 }
        );
        counters.forEach((c) => io2.observe(c));
        cleanups.push(() => io2.disconnect());
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
