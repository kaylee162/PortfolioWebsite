// Temporary flat boxes that prove the timing. Phase 4 replaces them with the real project windows.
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
          className={styles.project}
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
    </Stage>
  )
}
