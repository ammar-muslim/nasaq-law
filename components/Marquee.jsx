export default function Marquee({ items, label, reverse = false, lime = false }) {
  const renderItems = (copy) => items.map((t, i) => (
    <span className="marquee__item" key={`${copy}-${t}-${i}`}>{t}</span>
  ));

  return (
    <div
      className={`marquee marquee--ticker${reverse ? ' marquee--rev' : ''}${lime ? ' marquee--lime' : ''}`}
      role="region"
      aria-label={label || 'مجالات العمل'}
      tabIndex={0}
    >
      <div className="marquee__track">
        <div className="marquee__group">{renderItems('primary')}</div>
        <div className="marquee__group" aria-hidden="true">{renderItems('duplicate')}</div>
      </div>
    </div>
  );
}
