import { projectArt } from './art'
import styles from './ProjectContent.module.css'
import TextLink from './TextLink'

/** Everything below the title bar of a project window. Both versions of the site use it. */
export default function ProjectContent({ project, demoOpen, onToggleDemo }) {
  const Art = projectArt[project.id]

  return (
    <div className={styles.container}>
      <div className={styles.body}>
        <div className={styles.art}>
          {demoOpen ? (
            <iframe className="block h-full w-full" src={project.demo} title={`${project.title} prototype`} allowFullScreen />
          ) : (
            <Art className="block h-full w-full" />
          )}
        </div>
        <div className={styles.text}>
          <h3>{project.title}</h3>
          <p>{project.blurb}</p>
          <p className={styles.stack}>{project.stack.join(', ')}</p>
          {project.links.length > 0 && (
            <div className={styles.links}>
              {project.demo && (
                <button type="button" className={styles.demoButton} onClick={onToggleDemo}>
                  {demoOpen ? 'Close demo' : 'Try it here'}
                </button>
              )}
              {project.links.map((link) => (
                <TextLink key={link.href} href={link.href}>
                  {link.label}
                  <span className="sr-only"> for {project.title}</span>
                </TextLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
