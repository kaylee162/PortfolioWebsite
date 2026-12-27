export default function PhotographyArt({ className }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <pattern id="h2-photo" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="5.5" cy="5.5" r="2.4" fill="#14724A" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#BFE8D2" />
      <rect width="600" height="420" fill="url(#h2-photo)" />
      <g transform="translate(36 34)">
        <rect width="170" height="220" fill="#fff" />
        <svg x="9" y="9" width="152" height="202" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#7CCBF0" />
          <path d="M0 74L30 40 52 66 72 46 100 78V100H0z" fill="#2F55D4" />
          <rect y="86" width="100" height="14" fill="#231942" />
        </svg>
        <circle cx="119" cy="66.0" r="17.0" fill="#fff" />
      </g>
      <g transform="translate(222 34)">
        <rect width="226" height="146" fill="#fff" />
        <svg x="9" y="9" width="208" height="128" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#FF8A5C" />
          <path d="M0 74L30 40 52 66 72 46 100 78V100H0z" fill="#C73B7C" />
          <rect y="86" width="100" height="14" fill="#231942" />
        </svg>
        <circle cx="158.2" cy="43.8" r="14.6" fill="#FFC22E" />
      </g>
      <g transform="translate(464 34)">
        <rect width="104" height="146" fill="#fff" />
        <svg x="9" y="9" width="86" height="128" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#FFC22E" />
          <path d="M0 74L30 40 52 66 72 46 100 78V100H0z" fill="#EE4B2B" />
          <rect y="86" width="100" height="14" fill="#231942" />
        </svg>
        <circle cx="72.8" cy="43.8" r="10.4" fill="#fff" />
      </g>
      <g transform="translate(36 270)">
        <rect width="170" height="118" fill="#fff" />
        <svg x="9" y="9" width="152" height="100" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#F58DB8" />
          <path d="M0 74L30 40 52 66 72 46 100 78V100H0z" fill="#8447C9" />
          <rect y="86" width="100" height="14" fill="#231942" />
        </svg>
        <circle cx="119" cy="35.4" r="11.8" fill="#FFC22E" />
      </g>
      <g transform="translate(222 196)">
        <rect width="150" height="192" fill="#fff" />
        <svg x="9" y="9" width="132" height="174" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#FFC22E" />
          <path d="M0 74L30 40 52 66 72 46 100 78V100H0z" fill="#14724A" />
          <rect y="86" width="100" height="14" fill="#231942" />
        </svg>
        <circle cx="105.0" cy="57.6" r="15.0" fill="#EE4B2B" />
      </g>
      <g transform="translate(388 196)">
        <rect width="180" height="192" fill="#fff" />
        <svg x="9" y="9" width="162" height="174" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#2F55D4" />
          <path d="M0 74L30 40 52 66 72 46 100 78V100H0z" fill="#27306E" />
          <rect y="86" width="100" height="14" fill="#231942" />
        </svg>
        <circle cx="126" cy="57.6" r="18.0" fill="#FFC22E" />
      </g>
      <g fill="none" stroke="#231942" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M250 100V62h38M382 62h38v38M420 114v38h-38M288 152h-38v-38" />
      </g>
    </svg>
  )
}
