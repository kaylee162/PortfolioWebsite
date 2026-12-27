import { BezelFace } from '../../components/computer/faces'
import { BEZEL_SHAPE } from '../../components/computer/shapes'
import Extrude from './Extrude'
import { plane } from './plane'

export default function Bezel() {
  return (
    <Extrude layers={5} gap={9}>
      {(isFront) => (
        <svg viewBox="0 0 560 500" style={plane(560, 500)} aria-hidden="true">
          {isFront ? <BezelFace /> : <path fillRule="evenodd" d={BEZEL_SHAPE} fill="var(--shell-side)" />}
        </svg>
      )}
    </Extrude>
  )
}
