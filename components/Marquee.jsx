export default function Marquee({ items, label, reverse = false, lime = false }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee${reverse ? ' marquee--rev' : ''}${lime ? ' marquee--lime' : ''}`} aria-label={label || undefined}>
      <div className="marquee__track">
        {row.map((t, i) => (
          <span className="marquee__item" key={`${t}-${i}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}
