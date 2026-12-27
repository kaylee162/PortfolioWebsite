import { BezelFace } from '../../components/computer/faces'
import { BEZEL_SHAPE } from '../../components/computer/shapes'
import Extrude from './Extrude'
import { plane } from './plane'

export default function Bezel() {
  return (
    <Extrude layers={5} gap={9}>
      {(isFront) => (
        // Clicks go through: the hole in the middle would otherwise block the folders on the screen.
        <svg viewBox="0 0 560 500" className="pointer-events-none" style={plane(560, 500)} aria-hidden="true">
          {isFront ? <BezelFace /> : <path fillRule="evenodd" d={BEZEL_SHAPE} fill="var(--shell-side)" />}
        </svg>
      )}
    </Extrude>
  )
}
