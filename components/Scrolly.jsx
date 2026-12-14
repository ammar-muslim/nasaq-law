'use client';
import {useEffect,useState} from 'react';

export default function Scrolly({ steps, eyebrow = 'كيف نعمل' }) {
  const [active,setActive] = useState(0);
  useEffect(() => {
    const nodes = [...document.querySelectorAll('[data-nasaq-step]')];
    if (!nodes.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const target = window.innerHeight * .44;
      let nearest = 0;
      let distance = Infinity;
      nodes.forEach((node,index) => {
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height * .42;
        const nextDistance = Math.abs(center - target);
        if (nextDistance < distance) { distance = nextDistance; nearest = index; }
      });
      setActive(current => current === nearest ? current : nearest);
    };
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll);
    return () => {
      window.removeEventListener('scroll',onScroll);
      window.removeEventListener('resize',onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  },[steps.length]);
  const current = steps[active] || steps[0];
  return (
    <div className="wrap scrolly">
      <div className="scrolly__sticky" data-reveal>
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <p className="small" style={{ marginTop: '.8rem', maxWidth: '28ch' }}>
            نرتب العمل على مراحل واضحة، وتظهر تفاصيل كل مرحلة عند الوصول إليها.
          </p>
        </div>
        <div className="scrolly__current">
          <div className="scrolly__big" aria-live="polite">{current?.n || '01'}</div>
          <div className="scrolly__label">{current?.t || ''}</div>
          <div className="scrolly__progress" aria-label={`المرحلة ${active+1} من ${steps.length}`}>
            <i style={{width:((active+1)/steps.length*100)+'%'}} />
          </div>
          <div className="scrolly__count"><span>المرحلة الحالية</span><b>{String(active+1).padStart(2,'0')} / {String(steps.length).padStart(2,'0')}</b></div>
        </div>
      </div>
      <div className="steps">
        {steps.map((s,i) => (
          <article
            className={`step${i === active ? ' is-on' : ''}`}
            data-nasaq-step={i}
            data-reveal
            data-side={i % 2 === 0 ? 'right' : 'left'}
            aria-current={i === active ? 'step' : undefined}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
            style={{'--i':i}}
            key={s.n}
          >
            <span className="step__tag">{s.tag}</span>
            <h3 className="d3">{s.t}</h3>
            <p>{s.d}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
