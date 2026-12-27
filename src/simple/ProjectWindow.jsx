import { useEffect, useRef, useState } from 'react'
import ProjectContent from '../components/ProjectContent'
import Window from '../components/Window/Window'
import { COLORS, LETTERS } from '../data/projects'
import styles from './StaticStory.module.css'

export default function ProjectWindow({ project, index }) {
  const ref = useRef(null)
  const [demoOpen, setDemoOpen] = useState(false)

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
        <ProjectContent project={project} demoOpen={demoOpen} onToggleDemo={() => setDemoOpen(!demoOpen)} />
      </Window>
    </article>
  )
}
