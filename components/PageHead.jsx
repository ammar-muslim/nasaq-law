export default function PageHead({ eyebrow, title, lede, meta }) {
  return (
    <header className="page-head">
      <div className="page-head__bg" aria-hidden="true" />
      <div className="wrap page-head__grid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display d2" style={{ margin: '1.1rem 0 1.2rem' }} data-reveal>{title}</h1>
          {lede ? <p className="lede" data-reveal>{lede}</p> : null}
        </div>
        {meta?.length ? (
          <dl className="page-head__facts" data-reveal>
            {meta.map(([k, v]) => (
              <div className="page-head__fact" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </header>
  );
}
