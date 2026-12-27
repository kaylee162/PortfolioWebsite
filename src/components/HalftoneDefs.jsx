/** Shared dot patterns. Rendered once by App. Never display:none, or the fills vanish. */
export function HalftoneDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <pattern id="halftone-pink" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="10" cy="10" r="4.2" fill="var(--pink-dot)" opacity="0.5" />
        </pattern>
        <pattern id="halftone-cobalt" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <circle cx="7" cy="7" r="3" fill="var(--cobalt-dot)" opacity="0.55" />
        </pattern>
        <linearGradient id="halftone-fade-ramp" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id="halftone-fade" maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill="url(#halftone-fade-ramp)" />
        </mask>
      </defs>
    </svg>
  )
}

/** Fills its positioned parent with dots. `fade` thins them out toward the top right. */
export function Halftone({ color, fade = false }) {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <rect
        width="100%"
        height="100%"
        fill={`url(#halftone-${color})`}
        mask={fade ? 'url(#halftone-fade)' : undefined}
      />
    </svg>
  )
}
