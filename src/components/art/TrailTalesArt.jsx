export default function TrailTalesArt({ className }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="h2-trail" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#2F55D4" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#A9DDF6" />
      <rect width="600" height="420" fill="url(#h2-trail)" />
      <path d="M64 52H536V372H64z" fill="#FFF6D9" />
      <g fill="#A9DDF6">
        <circle cx="300" cy="80" r="9" />
        <circle cx="300" cy="114" r="9" />
        <circle cx="300" cy="148" r="9" />
        <circle cx="300" cy="182" r="9" />
        <circle cx="300" cy="216" r="9" />
        <circle cx="300" cy="250" r="9" />
        <circle cx="300" cy="284" r="9" />
        <circle cx="300" cy="318" r="9" />
        <circle cx="300" cy="352" r="9" />
      </g>
      <path d="M110 320C190 250 220 340 290 290S400 170 490 110" fill="none" stroke="#EE4B2B" strokeWidth="9" strokeDasharray="20 15" strokeLinecap="round" />
      <g transform="translate(168 176) rotate(-7)">
        <rect x="-66" y="-74" width="132" height="152" fill="#fff" />
        <rect x="-55" y="-63" width="110" height="102" fill="#7CCBF0" />
        <path d="M-55 22L-20 -26 6 8 24 -12 55 24V39H-55z" fill="#14724A" />
        <circle cx="26" cy="-38" r="13" fill="#FFC22E" />
        <rect x="-28" y="-88" width="56" height="24" fill="#FFC22E" opacity=".9" />
      </g>
      <g transform="translate(442 264) rotate(6)">
        <rect x="-66" y="-74" width="132" height="152" fill="#fff" />
        <rect x="-55" y="-63" width="110" height="102" fill="#FF8A5C" />
        <path d="M-55 22L-20 -26 6 8 24 -12 55 24V39H-55z" fill="#C73B7C" />
        <circle cx="26" cy="-38" r="13" fill="#FFC22E" />
        <rect x="-28" y="-88" width="56" height="24" fill="#FFC22E" opacity=".9" />
      </g>
      <g transform="translate(490 112) scale(0.8)">
        <path d="M0 0C-34-44-46-62-46-88a46 46 0 0 1 92 0C46-62 34-44 0 0z" fill="#EE4B2B" />
        <circle cy="-88" r="18" fill="#fff" />
      </g>
      <path d="M352 96l40 66h-80z" fill="#14724A" />
      <path d="M352 96l13 66h-26z" fill="#231942" />
      <circle cx="222" cy="318" r="26" fill="#8447C9" />
      <path d="M222 302l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff" />
    </svg>
  )
}
