// Temporary flat boxes that prove the timing. Phases 3 to 5 replace each one with the real scene.
import { COLORS, projects } from '../data/projects'
import Stage from './Stage'
import styles from './StandIns.module.css'

export function StandInComputer() {
  return (
    <Stage>
      <h1 className={styles.hero}>Kaylee Henry</h1>
      <div className={`${styles.box} ${styles.computer}`}>Computer</div>
    </Stage>
  )
}

export function StandInBackgrounds() {
  return <div className={styles.desktop} />
}

export function StandInWindows() {
  return (
    <Stage>
      {projects.map((project, i) => (
        <section
          key={project.id}
          className={`${styles.box} ${styles.project}`}
          style={{ background: COLORS[i].bg, color: COLORS[i].text }}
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
