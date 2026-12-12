'use client';

import { useEffect, useRef, useState } from 'react';

export default function Scrolly({ steps }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(Number(en.target.dataset.i));
        });
      },
      { rootMargin: '-48% 0px -48% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = steps[active];
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <div className="scrolly">
      <div className="scrolly__steps">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className={`scrolly__step${i === active ? ' is-active' : ''}`}
            data-i={i}
            ref={(el) => (stepRefs.current[i] = el)}
          >
            <span className="step-n">{s.n} — {s.tag}</span>
            <h3 className="display d2" style={{ margin: '0.9rem 0 0' }}>{s.t}</h3>
            <p className="lede scrolly__inline" style={{ maxWidth: '46ch', marginTop: '0.9rem' }}>{s.d}</p>
          </div>
        ))}
      </div>

      <div className="scrolly__panel" aria-hidden="true">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span className="eyebrow" style={{ direction: 'rtl' }}>كيف نعمل</span>
          <span className="small num-latin" dir="ltr">
            {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </span>
        </div>

        <div key={active} className="fade-swap">
          <div className="scrolly__num">{step.n}</div>
          <div className="scrolly__body" style={{ marginTop: '1.4rem' }}>
            <div className="d3" style={{ margin: 0 }}>{step.t}</div>
            <p className="muted" style={{ margin: 0, lineHeight: 1.9, maxWidth: '40ch' }}>{step.d}</p>
          </div>
        </div>

        <div>
          <div className="scrolly__progress">
            <i style={{ '--p': `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
