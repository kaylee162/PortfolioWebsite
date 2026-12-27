import styles from './Computer.module.css'
import { atDepth } from './plane'

/**
 * Fakes thickness by stacking copies of a flat shape along Z.
 * children: (isFront, index) => the shape for that layer. The last layer is the front.
 */
export default function Extrude({ layers, gap, start = 0, children }) {
  return Array.from({ length: layers }, (_, i) => (
    <div key={i} className={styles.group} style={{ transform: atDepth(start + i * gap) }}>
      {children(i === layers - 1, i)}
    </div>
  ))
}
