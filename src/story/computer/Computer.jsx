import Bezel from './Bezel'
import Board from './Board'
import styles from './Computer.module.css'
import Disks from './Disks'
import Glass from './Glass'
import Keyboard from './Keyboard'
import Shell from './Shell'
import Tube from './Tube'

/**
 * The camera is four nested divs with one transform job each, because transform order matters in 3D.
 * No will-change, opacity, filter, or overflow on any of them: those blur or flatten the scene.
 */
export default function Computer({ onNavigate }) {
  return (
    <div data-anchor="home" className={styles.perspective}>
      <div data-camera="move" className={styles.group}>
        <div data-camera="tilt" className={styles.group}>
          <div data-camera="turn" className={styles.group}>
            <div data-camera="dolly" className={styles.group}>
              <div data-part="shell" className={styles.group}><Shell /></div>
              <div data-part="disks" className={styles.group}><Disks /></div>
              <div data-part="board" className={styles.group}><Board /></div>
              <div data-part="tube" className={styles.group}><Tube /></div>
              <div data-part="bezel" className={styles.group}><Bezel /></div>
              <div data-part="glass" className={styles.group}><Glass onNavigate={onNavigate} /></div>
              <div data-part="keyboard" className={styles.group}><Keyboard onNavigate={onNavigate} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
