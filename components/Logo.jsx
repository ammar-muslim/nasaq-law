export default function Logo({ size = 34 }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <path d="M11.5 28V14.5l9.5 7.6V14.5" fill="none" stroke="var(--lime)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="15" r="2.6" fill="var(--lime)" />
    </svg>
  );
}
