export default function Marquee({ items, reverse = false, dark = false, label }) {
  const track = (
    <div className="marquee__track">
      {items.map((t, i) => (
        <span className="marquee__item" key={i}>
          {t}
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee-band${dark ? ' marquee-band--dark' : ''}`} aria-label={label}>
      <div className={`marquee${reverse ? ' marquee--rev' : ''}`} aria-hidden={label ? undefined : 'true'}>
        {track}
        {track}
      </div>
    </div>
  );
}
