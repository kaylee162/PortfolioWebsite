import Disk from '../../components/icons/Disk'
import { COLORS, LETTERS } from '../../data/projects'
import styles from './Computer.module.css'
import { plane } from './plane'

export default function Disks() {
  return LETTERS.map((letter, i) => (
    <div key={i} data-disk className={styles.group}>
      <Disk color={COLORS[i].bg} label={letter} style={plane(210, 210)} />
    </div>
  ))
}
