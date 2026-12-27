/** Extra props (x, y, width, height, className) go to the svg, so it also nests inside other art. */
export default function Disk({ color, label, ...svgProps }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" {...svgProps}>
      <path d="M14 4H168L196 32V186Q196 196 186 196H14Q4 196 4 186V14Q4 4 14 4z" fill={color} />
      <rect x="52" y="4" width="96" height="62" rx="5" fill="#fff" />
      <rect x="112" y="14" width="22" height="42" rx="4" fill="var(--ink)" />
      <rect x="28" y="92" width="144" height="104" rx="8" fill="#fff" />
      <text x="100" y="172" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="76" fill="var(--ink)">
        {label}
      </text>
    </svg>
  )
}
