import { Halftone } from '../../components/HalftoneDefs'
import Folder from '../../components/icons/Folder'
import styles from './Glass.module.css'
import { atDepth, plane } from './plane'

const FOLDERS = [
  ['skills', 'Skills', 'var(--k2)'],
  ['projects', 'Projects', 'var(--k1)'],
  ['about', 'About', 'var(--k3)'],
]

/** The screen is real HTML, so its text stays sharp when the camera flies into it. */
export default function Glass({ onNavigate }) {
  return (
    <>
      <div className={styles.back} style={plane(450, 324, atDepth(-6))} />
      <div className={styles.screen} style={plane(446, 320)}>
        <Halftone color="cobalt" />
        <div className={styles.bar} />
        <div className={styles.folders}>
          {FOLDERS.map(([id, label, color]) => (
            <button key={id} type="button" className={styles.folder} onClick={() => onNavigate(id)}>
              <Folder color={color} width="62" height="51" />
              {label}
            </button>
          ))}
        </div>
        <div className={styles.window}>
          <div className={styles.titleBar}>
            <i style={{ background: 'var(--orange)' }} />
            <i style={{ background: 'var(--shell)' }} />
          </div>
          <p>
            I design software, then I build it.
            <span className={styles.cursor} />
          </p>
        </div>
      </div>
    </>
  )
}
