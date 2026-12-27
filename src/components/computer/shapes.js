// Shapes shared by the flat drawings and the 3D computer.

/** The 560 x 500 front of the computer with its screen cut out. */
export const BEZEL_SHAPE =
  'M34 0H526Q560 0 560 34V466Q560 500 526 500H34Q0 500 0 466V34Q0 0 34 0zM84 44Q58 44 58 70V336Q58 362 84 362H476Q502 362 502 336V70Q502 44 476 44z'

// [width, height, corner radius, color] for each slice of the tube, front to back.
export const TUBE_SLICES = [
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

export const TRACES = [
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

// [x, y, width, height, color, thickness] on the 470 x 420 board.
export const CHIPS = [
  [170, 125, 125, 125, 'var(--cobalt)', 24],
  [330, 170, 100, 44, 'var(--orange)', 18],
  [46, 190, 70, 70, 'var(--k3)', 20],
  [300, 280, 44, 96, '#fff', 22],
  [354, 280, 44, 96, '#fff', 22],
  [80, 290, 60, 44, 'var(--shell)', 20],
]
