// Temporary flat boxes that prove the timing. Phases 4 and 5 replace each one with the real scene.
import { COLORS, projects } from '../data/projects'
import { PROJECT_CORNERS, PROJECT_WINDOW } from '../lib/choreography'
import Stage from './Stage'
import styles from './StandIns.module.css'

export function StandInWindows() {
  return (
    <Stage>
      {projects.map((project, i) => (
        <section
          key={project.id}
          className={`${styles.box} ${styles.project}`}
          style={{
            left: PROJECT_CORNERS[i][0],
            top: PROJECT_CORNERS[i][1],
            ...PROJECT_WINDOW,
            background: COLORS[i].bg,
            color: COLORS[i].text,
          }}
        >
          <h2>{project.title}</h2>
        </section>
      ))}
      <section className={`${styles.box} ${styles.about}`}>
        <h2>About</h2>
      </section>
    </Stage>
  )
}

export function StandInContact() {
  return (
    <>
      <div className={styles.contactBackground} />
      <Stage>
        <section className={`${styles.box} ${styles.contact}`}>
          <h2>Contact</h2>
        </section>
      </Stage>
    </>
  )
}
