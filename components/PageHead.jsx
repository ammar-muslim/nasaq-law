export default function PageHead({ eyebrow, title, lede, children }) {
  return (
    <header className="page-head">
      <div className="page-head__bg" aria-hidden="true" />
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display d2 page-title-block" style={{ margin: '1.1rem 0 1.3rem' }}>
          {title}
        </h1>
        {lede ? (
          <p className="lede" style={{ maxWidth: '56ch' }}>
            {lede}
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
