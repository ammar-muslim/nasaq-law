'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];
    const root = document.body;
    const reveal = Array.from(document.querySelectorAll('[data-reveal],[data-clip]'));

    root.classList.add('motion-ready', 'is-loaded');

    // A route transition replaces the page content without reloading the app.
    // Observe the new DOM on every pathname change and keep a hard visibility fallback.
    const revealAll = () => reveal.forEach((el) => el.classList.add('is-in'));
    if (reduce || !('IntersectionObserver' in window)) {
      revealAll();
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      }, { rootMargin: '220px 0px 220px 0px', threshold: 0.01 });

      reveal.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 220 && rect.bottom > -220) el.classList.add('is-in');
        else io.observe(el);
      });
      const safety = window.setTimeout(revealAll, 2200);
      cleanups.push(() => { window.clearTimeout(safety); io.disconnect(); });
    }

    // Progress indicator
    const bar = document.querySelector('.progress');
    if (bar) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    }

    // Light parallax
    const px = Array.from(document.querySelectorAll('[data-parallax]'));
    if (!reduce && px.length) {
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const vh = window.innerHeight;
          px.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.bottom < -200 || rect.top > vh + 200) return;
            const speed = parseFloat(el.dataset.parallax) || 0.06;
            el.style.setProperty('--py', ((rect.top + rect.height / 2 - vh / 2) * -speed).toFixed(1) + 'px');
          });
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (raf) cancelAnimationFrame(raf);
      });
    }

    // Count-up figures
    const counters = Array.from(document.querySelectorAll('[data-count]'));
    const runCounter = (el) => {
      if (el.dataset.countDone === '1') return;
      el.dataset.countDone = '1';
      const target = Number(el.dataset.count) || 0;
      const format = (value) => Math.round(value).toLocaleString('ar-EG');
      if (reduce) { el.textContent = format(target); return; }
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / 1200);
        el.textContent = format(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (counters.length) {
      if (reduce || !('IntersectionObserver' in window)) counters.forEach(runCounter);
      else {
        const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
          if (entry.isIntersecting) { runCounter(entry.target); io.unobserve(entry.target); }
        }), { rootMargin: '100px', threshold: 0.01 });
        counters.forEach((el) => io.observe(el));
        cleanups.push(() => io.disconnect());
      }
    }

    // Scrollytelling labels
    const steps = Array.from(document.querySelectorAll('[data-step]'));
    const big = document.querySelector('[data-big]');
    const label = document.querySelector('[data-label]');
    if (steps.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        steps.forEach((step) => step.classList.toggle('is-on', step === entry.target));
        if (big) big.textContent = entry.target.dataset.n || '';
        if (label) label.textContent = entry.target.dataset.t || '';
      }), { rootMargin: '-35% 0px -45% 0px', threshold: 0 });
      steps.forEach((step) => io.observe(step));
      cleanups.push(() => io.disconnect());
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return null;
}