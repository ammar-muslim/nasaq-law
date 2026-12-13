export default function Scrolly({ steps, eyebrow = 'كيف نعمل' }) {
  return (
    <div className="wrap scrolly">
      <div className="scrolly__sticky" data-reveal>
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <p className="small" style={{ marginTop: '.8rem', maxWidth: '26ch' }}>
            أربع خطوات مكتوبة. كل خطوة تنتج ورقة تعرف بها أين أنت.
          </p>
        </div>
        <div>
          <div className="scrolly__big" data-big>01</div>
          <div className="scrolly__label" data-label>{steps[0]?.t}</div>
        </div>
      </div>

      <div className="steps">
        {steps.map((s, i) => (
          <article className={`step${i === 0 ? ' is-on' : ''}`} data-step={i} data-n={s.n} data-t={s.t} data-reveal style={{ '--i': i }} key={s.n}>
            <span className="step__tag">{s.tag}</span>
            <h3 className="d3">{s.t}</h3>
            <p>{s.d}</p>
          </article>
        ))}
      </div>
    </div>
  );
}