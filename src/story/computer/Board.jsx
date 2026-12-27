import { BoardFace } from '../../components/computer/faces'
import { CHIPS } from '../../components/computer/shapes'
import Extrude from './Extrude'
import { atDepth, plane } from './plane'

const WIDTH = 470
const HEIGHT = 420
const CHIP_LAYERS = 4
const CHIP_BASE = 4

export default function Board() {
  return (
    <>
      <div style={{ ...plane(WIDTH, HEIGHT, atDepth(-8)), borderRadius: 18, background: '#0c442c' }} />
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} style={plane(WIDTH, HEIGHT)} aria-hidden="true">
        <BoardFace />
      </svg>
      {CHIPS.map(([x, y, width, height, color, thickness]) => (
        <Extrude key={`${x}-${y}`} layers={CHIP_LAYERS} start={CHIP_BASE} gap={(thickness - CHIP_BASE) / (CHIP_LAYERS - 1)}>
          {(isFront) => (
            <div
              style={{
                ...plane(width, height, undefined, x + width / 2 - WIDTH / 2, y + height / 2 - HEIGHT / 2),
                borderRadius: 9,
                background: isFront ? color : 'var(--ink)',
              }}
            />
          )}
        </Extrude>
      ))}
    </>
  )
}
