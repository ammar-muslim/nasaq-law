export default function PageHead({ eyebrow, title, lede, meta, children }) {
  return (
    <header className="page-head">
      <div className="page-head__bg" aria-hidden="true" />
      <div className="wrap page-head__grid">
        <div className="page-head__main">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display d2 page-title-block" style={{ margin: '1.1rem 0 1.3rem' }}>
            {title}
          </h1>
          {lede ? (
            <p className="lede" style={{ maxWidth: '52ch' }}>
              {lede}
            </p>
          ) : null}
          {children}
        </div>

        {meta && meta.length ? (
          <dl className="page-head__aside">
            {meta.map(([k, v]) => (
              <div key={k} className="page-head__fact">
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
