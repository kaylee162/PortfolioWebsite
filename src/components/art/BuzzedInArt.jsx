export default function BuzzedInArt({ className }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="ht-buzz" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#231942" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#FFC22E" />
      <g stroke="#FFE9A8" strokeWidth="34" fill="none" strokeLinecap="round">
        <path d="M-20 330C120 300 150 190 290 200S480 110 640 90" />
        <path d="M120-20C140 120 230 200 230 440" />
        <path d="M430-20C400 130 470 260 440 440" />
      </g>
      <g fill="#F59A12">
        <rect x="30" y="30" width="70" height="90" rx="14" />
        <rect x="270" y="40" width="110" height="90" rx="14" />
        <rect x="500" y="170" width="90" height="110" rx="14" />
        <rect x="290" y="270" width="100" height="120" rx="14" />
      </g>
      <rect x="-10" y="150" width="190" height="110" fill="url(#ht-buzz)" />
      <g transform="translate(160 290) scale(1.15)">
        <path d="M0 0C-34-44-46-62-46-88a46 46 0 0 1 92 0C46-62 34-44 0 0z" fill="#EE4B2B" />
        <circle cy="-88" r="18" fill="#fff" />
      </g>
      <g transform="translate(445 150) scale(0.85)">
        <path d="M0 0C-34-44-46-62-46-88a46 46 0 0 1 92 0C46-62 34-44 0 0z" fill="#231942" />
        <circle cy="-88" r="18" fill="#fff" />
      </g>
      <g transform="translate(345 330) scale(1.7)">
        <path d="M0 0C-34-44-46-62-46-88a46 46 0 0 1 92 0C46-62 34-44 0 0z" fill="#EE4B2B" />
        <circle cy="-88" r="18" fill="#fff" />
      </g>
    </svg>
  )
}
