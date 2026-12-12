export default function Logo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="brand__mark"
    >
      <rect x="1" y="1" width="38" height="38" rx="12" stroke="currentColor" strokeOpacity="0.32" />
      <rect x="6.5" y="6.5" width="27" height="27" rx="8" stroke="currentColor" strokeOpacity="0.14" />
      <path d="M13 27.2V15.4" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M13 27.2h6.6c4.6 0 7.4-3.4 7.4-8"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="27" cy="13.6" r="2.4" fill="#FF5B2E" />
    </svg>
  );
}
