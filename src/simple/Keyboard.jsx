import { bottomRow, topRows } from '../data/keyboard'
import { COLORS, LETTERS, projects } from '../data/projects'
import styles from './Keyboard.module.css'

function PlainRow({ keys }) {
  return (
    <div className={styles.row} aria-hidden="true">
      {keys.map((key) => (
        <div key={key} className={styles.key}>
          {key}
        </div>
      ))}
    </div>
  )
}

/** The hero keyboard. The six KAYLEE keys are real buttons, the rest are decoration. */
export default function Keyboard({ onOpenProject }) {
  return (
    <div className={styles.tray}>
      <PlainRow keys={topRows[0]} />
      <PlainRow keys={topRows[1]} />
      <div className={styles.row}>
        <div className={`${styles.key} ${styles.side}`} aria-hidden="true" />
        {projects.map((project, i) => (
          <button
            key={project.id}
            type="button"
            data-testid="kaylee-key"
            className={`${styles.key} ${styles.letter}`}
            style={{ background: COLORS[i].bg, color: COLORS[i].text }}
            aria-label={`Open ${project.title}`}
            onClick={() => onOpenProject(project.id)}
          >
            {LETTERS[i]}
          </button>
        ))}
        <div className={`${styles.key} ${styles.side}`} aria-hidden="true" />
      </div>
      <PlainRow keys={bottomRow} />
      <div className={`${styles.key} ${styles.space}`} aria-hidden="true" />
    </div>
  )
}
