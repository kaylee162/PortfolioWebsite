import { lazy, Suspense } from 'react'
import { galleries } from '../data/galleries'
import GameBoyScreen from '../games/GameBoyScreen'
import SidequestsArt from './art/SidequestsArt'
import Gallery from './Gallery'
import styles from './ProjectContent.module.css'
import TextLink from './TextLink'

// The emulator and the game are downloaded only once someone clicks to play.
const GameBoyPlayer = lazy(() => import('../games/GameBoyPlayer'))

/** The real thing: a playable game, a prototype, or a recording and screenshots. */
function Media({ project, load, active, demoOpen, onToggleDemo }) {
  if (project.playable) {
    if (!demoOpen) return <GameBoyScreen title={project.title} load={load} onPlay={onToggleDemo} />
    return (
      <Suspense fallback={<GameBoyScreen title={project.title} load loading />}>
        <GameBoyPlayer title={project.title} />
      </Suspense>
    )
  }
  if (project.demo) {
    if (!demoOpen) return <SidequestsArt className="block h-full w-full" />
    return <iframe className="block h-full w-full" src={project.demo} title={`${project.title} prototype`} allowFullScreen />
  }
  return <Gallery items={galleries[project.id]} load={load} active={active} />
}

/**
 * Everything below the title bar of a project window. Both versions of the site use it.
 * load: near enough to download pictures. active: the project being looked at, so its recording plays.
 */
export default function ProjectContent({ project, load = true, active, demoOpen, onToggleDemo }) {
  const shape = project.playable ? styles.game : galleries[project.id] ? styles.screens : ''

  return (
    <div className={styles.container}>
      <div className={styles.body}>
        <div className={`${styles.art} ${shape}`}>
          <Media project={project} load={load} active={active} demoOpen={demoOpen} onToggleDemo={onToggleDemo} />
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
