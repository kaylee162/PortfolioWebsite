export default function CameraArt({ className }) {
  return (
    <svg viewBox="0 0 340 236" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="h2-camera" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="7" cy="7" r="3" fill="#F59A12" opacity="0.6" />
        </pattern>
      </defs>
      <rect width="340" height="236" fill="#FFC22E" />
      <rect width="340" height="236" fill="url(#h2-camera)" />
      <g transform="translate(34 6) scale(.8)">
        <rect x="20" y="60" width="300" height="190" rx="34" fill="#2F55D4" />
        <path d="M110 60l20-36h80l20 36z" fill="#2F55D4" />
        <rect x="20" y="120" width="300" height="80" fill="#231942" />
        <circle cx="170" cy="158" r="78" fill="#fff" />
        <circle cx="170" cy="158" r="62" fill="#231942" />
        <circle cx="170" cy="158" r="38" fill="#7CCBF0" />
        <circle cx="154" cy="142" r="12" fill="#fff" />
        <circle cx="282" cy="92" r="13" fill="#EE4B2B" />
      </g>
    </svg>
  )
}
