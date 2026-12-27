import { BEZEL_SHAPE, TRACES } from './shapes'

/** Contents for a 560 x 500 svg: the front of the computer with its controls. */
export function BezelFace() {
  return (
    <>
      <path
        fillRule="evenodd"
        d={BEZEL_SHAPE}
        fill="var(--shell)"
      />
      <path
        fillRule="evenodd"
        d="M72 28H488Q518 28 518 58V348Q518 378 488 378H72Q42 378 42 348V58Q42 28 72 28zM84 44Q58 44 58 70V336Q58 362 84 362H476Q502 362 502 336V70Q502 44 476 44z"
        fill="var(--ink)"
      />
      <rect x="300" y="414" width="202" height="18" rx="9" fill="var(--ink)" />
      <rect x="380" y="408" width="44" height="30" rx="7" fill="var(--ink)" />
      <circle cx="76" cy="428" r="17" fill="var(--orange)" />
      <circle cx="122" cy="428" r="8" fill="var(--k4)" />
      {[160, 178, 196, 214].map((x) => (
        <rect key={x} x={x} y="412" width="8" height="34" rx="4" fill="var(--shell-side)" />
      ))}
    </>
  )
}

/** Contents for a 470 x 420 svg: the circuit board without its chips. */
export function BoardFace() {
  return (
    <>
      <rect width="470" height="420" rx="18" fill="var(--k4)" />
      <g fill="none" stroke="var(--shell)" strokeWidth="5" strokeLinejoin="round">
        {TRACES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {[[26, 26], [444, 26], [26, 394], [444, 394]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="10" fill="var(--shell)" />
          <circle cx={x} cy={y} r="4" fill="var(--k4)" />
        </g>
      ))}
    </>
  )
}
