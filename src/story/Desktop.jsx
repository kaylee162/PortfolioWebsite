import { Halftone } from '../components/HalftoneDefs'
import Folder from '../components/icons/Folder'
import { COLORS, LETTERS, projects } from '../data/projects'
import styles from './Desktop.module.css'
import Stage from './Stage'

export default function Desktop({ onNavigate }) {
  return (
    <>
      <div data-desktop className={styles.background}>
        <Halftone color="cobalt" />
      </div>
      <Stage>
        {projects.map((project, i) => (
          <button
            key={project.id}
            type="button"
            data-folder
            data-anchor={project.id}
            className={styles.folder}
            style={{ top: -372 + i * 132 }}
            onClick={() => onNavigate(project.id)}
          >
            <Folder color={COLORS[i].bg} textColor={COLORS[i].text} letter={LETTERS[i]} width="96" height="79" />
            <span>{project.title}</span>
          </button>
        ))}
      </Stage>
    </>
  )
}
