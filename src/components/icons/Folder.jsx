/** Extra props (x, y, width, height, className) go to the svg, so it also nests inside other art. */
export default function Folder({ color, textColor = '#fff', letter, ...svgProps }) {
  return (
    <svg viewBox="0 0 100 82" aria-hidden="true" {...svgProps}>
      <path d="M4 14Q4 4 14 4H38L50 16H86Q96 16 96 26V68Q96 78 86 78H14Q4 78 4 68z" fill={color} />
      <path d="M4 30H96V68Q96 78 86 78H14Q4 78 4 68z" fill="#fff" opacity=".25" />
      {letter && (
        <text x="50" y="66" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="40" fill={textColor}>
          {letter}
        </text>
      )}
    </svg>
  )
}
