'use client';
import {useEffect,useState} from 'react';

export default function Scrolly({ steps, eyebrow = 'كيف نعمل' }) {
  const [active,setActive] = useState(0);
  const [revealed,setRevealed] = useState([]);
  useEffect(() => {
    const nodes = [...document.querySelectorAll('[data-nasaq-step]')];
    if (!nodes.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(nodes.map((_,index) => index));
      return;
    }

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const index = Number(entry.target.getAttribute('data-nasaq-step'));
        setActive(index);
        setRevealed(current => current.includes(index) ? current : [...current,index]);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const index = Number(entry.target.getAttribute('data-nasaq-step'));
        setRevealed(current => current.includes(index) ? current : [...current,index]);
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });

    nodes.forEach(node => {
      activeObserver.observe(node);
      revealObserver.observe(node);
    });

    let raf = 0;
    const update = () => {
      raf = 0;
      const target = window.innerHeight * .5;
      let nearest = 0;
      let distance = Infinity;
      nodes.forEach((node,index) => {
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height * .5;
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
      activeObserver.disconnect();
      revealObserver.disconnect();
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
            className={`step${revealed.includes(i)?' is-in':''}${i===active?' is-on':''}`}
            data-nasaq-step={i}
            data-side={i % 2 === 0 ? 'right' : 'left'}
            aria-current={i === active ? 'step' : undefined}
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
