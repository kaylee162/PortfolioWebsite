import ProjectContent from '../components/ProjectContent'
import Window from '../components/Window/Window'
import { COLORS, projects } from '../data/projects'
import { PROJECT_CORNERS, projectWindow } from '../lib/choreography'
import styles from './ProjectWindows.module.css'
import Stage from './Stage'

/** openDemo and activeProject are project ids, or null: the demo that is running, and the window on top. */
export default function ProjectWindows({ load, activeProject, openDemo, onOpenDemo }) {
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
                <Window title={project.kind} color={COLORS[i]} {...projectWindow(i)}>
                  <ProjectContent
                    project={project}
                    load={load}
                    active={activeProject === project.id}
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
