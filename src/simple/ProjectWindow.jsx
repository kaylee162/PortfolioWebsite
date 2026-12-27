import { useEffect, useRef, useState } from 'react'
import { projectArt } from '../components/art'
import TextLink from '../components/TextLink'
import Window from '../components/Window/Window'
import { COLORS, LETTERS } from '../data/projects'
import styles from './StaticStory.module.css'

export default function ProjectWindow({ project, index }) {
  const ref = useRef(null)
  const [demoOpen, setDemoOpen] = useState(false)
  const Art = projectArt[project.id]

  // The short open effect: CSS holds the window at 96% until it comes into view.
  useEffect(() => {
    const element = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.classList.add(styles.opened)
        observer.disconnect()
      },
      { threshold: 0.15 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <article id={project.id} ref={ref} tabIndex={-1} className={styles.project}>
      <Window title={project.kind} color={COLORS[index]} letter={LETTERS[index]}>
        <div className={styles.projectBody}>
          <div className={styles.projectArt}>
            {demoOpen ? (
              <iframe className="block h-full w-full" src={project.demo} title={`${project.title} prototype`} allowFullScreen />
            ) : (
              <Art className="block h-full w-full" />
            )}
          </div>
          <div className={styles.projectText}>
            <h3>{project.title}</h3>
            <p>{project.blurb}</p>
            <p className={styles.stack}>{project.stack.join(', ')}</p>
            {project.links.length > 0 && (
              <div className={styles.projectLinks}>
                {project.demo && (
                  <button type="button" className={styles.demoButton} onClick={() => setDemoOpen(!demoOpen)}>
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
      </Window>
    </article>
  )
}
