export default function BeyondTheSkyArt({ className }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="ht-sky" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#231942" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#7CCBF0" />
      <rect y="210" width="600" height="210" fill="url(#ht-sky)" />
      <rect x="60" y="70" width="120" height="20" fill="#fff" />
      <rect x="80" y="50" width="60" height="20" fill="#fff" />
      <rect x="400" y="110" width="140" height="20" fill="#fff" />
      <rect x="440" y="90" width="60" height="20" fill="#fff" />
      <rect x="0" y="340" width="220" height="20" fill="#2FA866" />
      <rect x="0" y="360" width="220" height="80" fill="#14724A" />
      <rect x="280" y="280" width="140" height="20" fill="#2FA866" />
      <rect x="280" y="300" width="140" height="30" fill="#14724A" />
      <rect x="470" y="210" width="130" height="20" fill="#2FA866" />
      <rect x="470" y="230" width="130" height="30" fill="#14724A" />
      <rect x="320" y="220" width="40" height="40" fill="#231942" />
      <rect x="330" y="200" width="20" height="20" fill="#fff" />
      <rect x="320" y="260" width="10" height="20" fill="#231942" />
      <rect x="350" y="260" width="10" height="20" fill="#231942" />
      <rect x="90" y="290" width="20" height="20" fill="#FFC22E" />
      <rect x="130" y="290" width="20" height="20" fill="#FFC22E" />
      <rect x="510" y="160" width="20" height="20" fill="#FFC22E" />
      <rect x="550" y="160" width="20" height="20" fill="#FFC22E" />
      <rect x="250" y="390" width="350" height="30" fill="#FFC22E" />
    </svg>
  )
}
