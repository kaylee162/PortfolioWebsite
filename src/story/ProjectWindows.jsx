import ProjectContent from '../components/ProjectContent'
import Window from '../components/Window/Window'
import { COLORS, projects } from '../data/projects'
import { PROJECT_CORNERS, PROJECT_WINDOW } from '../lib/choreography'
import styles from './ProjectWindows.module.css'
import Stage from './Stage'

/** openDemo is the id of the project whose demo is running, or null. */
export default function ProjectWindows({ openDemo, onOpenDemo }) {
  return (
    <Stage>
      <section id="projects" tabIndex={-1}>
        <h2 className="sr-only">Projects</h2>
        {projects.map((project, i) => {
          const [left, top] = PROJECT_CORNERS[i]
          const demoOpen = openDemo === project.id
          return (
            // Two elements: the timeline moves the outer one, dragging moves the inner one.
            <article
              key={project.id}
              data-project-window
              data-anchor={project.id}
              className={styles.window}
              style={{ left, top }}
            >
              <div data-drag>
                <Window title={project.kind} color={COLORS[i]} {...PROJECT_WINDOW}>
                  <ProjectContent
                    project={project}
                    demoOpen={demoOpen}
                    onToggleDemo={() => onOpenDemo(demoOpen ? null : project.id)}
                  />
                </Window>
              </div>
            </article>
          )
        })}
      </section>
    </Stage>
  )
}
