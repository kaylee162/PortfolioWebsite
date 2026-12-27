import Disk from '../components/icons/Disk'
import Folder from '../components/icons/Folder'
import { bottomRow, topRows } from '../data/keyboard'
import { COLORS, LETTERS } from '../data/projects'

// Flat drawings of the computer's parts. Sizes and colors come from the prototype.

const SCREEN_FOLDERS = [
  ['Skills', 'var(--k2)'],
  ['Projects', 'var(--k1)'],
  ['About', 'var(--k3)'],
]

/** The computer's screen, 446 x 320. */
function Screen(svgProps) {
  return (
    <svg viewBox="0 0 446 320" {...svgProps}>
      <rect width="446" height="320" rx="24" fill="var(--cobalt)" />
      <rect width="446" height="320" rx="24" fill="url(#halftone-cobalt)" />
      <path d="M0 24Q0 0 24 0H422Q446 0 446 24z" fill="#fff" />
      {SCREEN_FOLDERS.map(([label, color], i) => (
        <g key={label} transform={`translate(16 ${42 + i * 85})`}>
          <Folder color={color} x="15" width="62" height="51" />
          <text x="46" y="69" textAnchor="middle" fontFamily="var(--font-body)" fontSize="17" fontWeight="600" fill="#fff">
            {label}
          </text>
        </g>
      ))}
      <rect x="130" y="60" width="288" height="218" rx="10" fill="#fff" />
      <path d="M130 92V70Q130 60 140 60H408Q418 60 418 70V92z" fill="var(--pink)" />
      <path d="M130 92H418" stroke="var(--ink)" strokeWidth="4" />
      <circle cx="148" cy="76" r="6" fill="var(--orange)" />
      <circle cx="166" cy="76" r="6" fill="var(--shell)" />
      <rect x="130" y="60" width="288" height="218" rx="10" fill="none" stroke="var(--ink)" strokeWidth="4" />
      <g fontFamily="var(--font-display)" fontSize="31" fontWeight="700" fill="var(--ink)">
        <text x="150" y="141">I design</text>
        <text x="150" y="177">software, then</text>
        <text x="150" y="213">I build it.</text>
      </g>
      <rect x="300" y="189" width="14" height="28" fill="var(--orange)" />
    </svg>
  )
}

/** The whole computer from the front, without its keyboard. */
export function FlatComputer({ className }) {
  return (
    <svg
      viewBox="0 0 560 500"
      className={className}
      role="img"
      aria-label="A chunky yellow computer. Its screen reads: I design software, then I build it."
    >
      <Screen x="57" y="43" width="446" height="320" />
      <path
        fillRule="evenodd"
        d="M34 0H526Q560 0 560 34V466Q560 500 526 500H34Q0 500 0 466V34Q0 0 34 0zM84 44Q58 44 58 70V336Q58 362 84 362H476Q502 362 502 336V70Q502 44 476 44z"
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
    </svg>
  )
}

export function GlassArt({ className }) {
  return (
    <svg viewBox="0 0 450 324" className={className} aria-hidden="true">
      <rect width="450" height="324" rx="28" fill="var(--ink)" />
      <Screen x="2" y="2" width="446" height="320" />
    </svg>
  )
}

function Key({ x, y, width, height = 38, color = '#fff', textColor = 'var(--ink)', fontSize = 15, children }) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx="9" fill="var(--ink)" opacity=".55" />
      <rect x={x + 2} y={y} width={width - 4} height={height - 6} rx="9" fill={color} />
      <text
        x={x + width / 2}
        y={y + (height - 6) / 2 + fontSize * 0.36}
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontWeight="700"
        fontSize={fontSize}
        fill={textColor}
      >
        {children}
      </text>
    </>
  )
}

function KeyRow({ keys, y }) {
  const pitch = 604 / keys.length
  return keys.map((key, i) => (
    <Key key={key} x={18 + i * pitch} y={y} width={pitch - 4}>
      {key}
    </Key>
  ))
}

export function KeyboardArt({ className }) {
  return (
    <svg viewBox="0 0 640 270" className={className} aria-hidden="true">
      <rect y="20" width="640" height="250" rx="22" fill="var(--shell-side)" />
      <rect width="640" height="250" rx="22" fill="var(--shell)" />
      <KeyRow keys={topRows[0]} y={17} />
      <KeyRow keys={topRows[1]} y={59} />
      <Key x={20} y={101} width={98} height={60} />
      {LETTERS.map((letter, i) => (
        <Key key={i} x={122 + i * 67} y={101} width={64} height={60} fontSize={30} color={COLORS[i].bg} textColor={COLORS[i].text}>
          {letter}
        </Key>
      ))}
      <Key x={526} y={101} width={96} height={60} />
      <KeyRow keys={bottomRow} y={165} />
      <Key x={170} y={207} width={300} height={34} />
    </svg>
  )
}

// [width, height, corner radius, color] for each slice of the tube, front to back.
const TUBE_SLICES = [
  [425, 300, 34, '#7ccbf0'],
  [380, 272, 38, '#7ccbf0'],
  [349, 253, 43, '#7ccbf0'],
  [321, 236, 47, '#7ccbf0'],
  [296, 220, 51, '#5fafe0'],
  [273, 206, 55, '#5fafe0'],
  [251, 192, 60, '#5fafe0'],
  [229, 179, 64, '#5fafe0'],
  [209, 166, 68, '#4794d2'],
  [233, 198, 73, '#ee4b2b'],
  [213, 185, 77, '#ffc22e'],
  [194, 174, 81, '#ee4b2b'],
  [132, 118, 85, '#231942'],
  [114, 107, 90, '#231942'],
  [96, 96, 94, '#231942'],
]

/** Seen from the side, the way it sits when the 3D version comes apart: slices recede to the right. */
export function TubeArt({ className }) {
  return (
    <svg viewBox="0 0 440 300" className={className} aria-hidden="true">
      {TUBE_SLICES.map(([width, height, radius, color], i) => (
        <rect
          key={i}
          x={(425 * 0.7) / 2 + i * 17 - (width * 0.7) / 2}
          y={150 - height / 2}
          width={width * 0.7}
          height={height}
          rx={Math.min(radius, width * 0.35)}
          ry={Math.min(radius, height / 2)}
          fill={color}
        />
      )).reverse()}
    </svg>
  )
}

const TRACES = [
  'M30 60H120L150 90V170',
  'M30 84H110L128 102V190H60',
  'M440 60H350V130',
  'M440 90H372V150H300',
  'M60 380V300H150V260',
  'M90 380V324H180V280',
  'M400 380V310H320V270',
  'M430 380V290H340',
  'M230 30V110',
  'M250 30V110',
  'M230 250V390',
  'M255 250V390',
]

// [x, y, width, height, color]
const CHIPS = [
  [170, 125, 125, 125, 'var(--cobalt)'],
  [330, 170, 100, 44, 'var(--orange)'],
  [46, 190, 70, 70, 'var(--k3)'],
  [300, 280, 44, 96, '#fff'],
  [354, 280, 44, 96, '#fff'],
  [80, 290, 60, 44, 'var(--shell)'],
]

export function BoardArt({ className }) {
  return (
    <svg viewBox="0 0 470 430" className={className} aria-hidden="true">
      <rect y="10" width="470" height="420" rx="18" fill="#0c442c" />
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
      {CHIPS.map(([x, y, width, height, color]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={width} height={height} rx="9" fill="var(--ink)" />
          <rect x={x} y={y - 10} width={width} height={height} rx="9" fill={color} />
        </g>
      ))}
    </svg>
  )
}

export function DisksArt({ className }) {
  return (
    <svg viewBox="0 0 660 430" className={className} aria-hidden="true">
      {LETTERS.map((letter, i) => (
        <Disk key={i} color={COLORS[i].bg} label={letter} x={(i % 3) * 230} y={i < 3 ? 0 : 226} width="200" height="200" />
      ))}
    </svg>
  )
}
