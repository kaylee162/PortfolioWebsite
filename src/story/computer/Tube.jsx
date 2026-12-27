import { TUBE_SLICES } from '../../components/computer/shapes'
import { atDepth, plane } from './plane'

export default function Tube() {
  return TUBE_SLICES.map(([width, height, borderRadius, background], i) => (
    <div key={i} style={{ ...plane(width, height, atDepth(i * -21)), borderRadius, background }} />
  ))
}
