export default function GarminArt({ className }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="h2-garmin" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#fff" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#27306E" />
      <circle cx="430" cy="240" r="210" fill="url(#h2-garmin)" />
      <path d="M-20 330C60 330 70 210 150 220S220 330 290 280 330 110 420 120 520 210 640 120" fill="none" stroke="#FF7A3D" strokeWidth="16" strokeLinecap="round" strokeDasharray="2 26" />
      <path d="M232 20h136l16 90H216zM216 310h168l-16 90H232z" fill="#EE4B2B" />
      <circle cx="300" cy="210" r="136" fill="#231942" />
      <circle cx="300" cy="210" r="120" fill="#fff" />
      <g fill="none" strokeWidth="17" strokeLinecap="round">
        <circle cx="300" cy="210" r="96" stroke="#E9E4F2" />
        <path d="M300 114A96 96 0 1 1 212 248" stroke="#FFC22E" />
        <circle cx="300" cy="210" r="69" stroke="#E9E4F2" />
        <path d="M300 141A69 69 0 0 1 338 267" stroke="#2F55D4" />
      </g>
      <path d="M252 214h22l13-32 24 60 15-28h24" fill="none" stroke="#EE4B2B" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="432" y="190" width="20" height="40" rx="8" fill="#FFC22E" />
    </svg>
  )
}
