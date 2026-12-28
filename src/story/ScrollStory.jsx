import { createScope, createTimeline } from 'animejs'
import { useLayoutEffect, useRef, useState } from 'react'
import { Halftone } from '../components/HalftoneDefs'
import { projects } from '../data/projects'
import { ANCHORS, PLAY_DELAY, projectAt, sectionAt, TIMELINE_LENGTH } from '../lib/choreography'
import { createRanges } from '../lib/createRanges'
import { followCheckpoints } from '../lib/followCheckpoints'
import { followScroll } from '../lib/followScroll'
import { scrollToProgress } from '../lib/scrollToProgress'
import { useStageScale } from '../lib/useStageScale'
import AboutWindows from './AboutWindows'
import { buildAbout } from './buildAbout'
import { buildComputer } from './buildComputer'
import { buildContact } from './buildContact'
import { buildDesktop } from './buildDesktop'
import { buildProjects } from './buildProjects'
import Computer from './computer/Computer'
import ContactScreen from './ContactScreen'
import Desktop from './Desktop'
import { createFolderHighlight } from './folderHighlight'
import { HeroNotes, HeroTitle } from './Hero'
import { keepFocusVisible } from './keepFocusVisible'
import { createParallax } from './parallax'
import ProjectWindows from './ProjectWindows'
import SkillCaptions from './SkillCaptions'
import Stage from './Stage'
import styles from './ScrollStory.module.css'
import { createWindowDragging } from './windowDragging'

const TESTING = import.meta.env.MODE !== 'production'

export default function ScrollStory({ initialSection, onSectionChange, onNavigate }) {
  const viewportRef = useRef(null)
  const readoutRef = useRef(null)
  const startRef = useRef(initialSection)
  const [loadProjects, setLoadProjects] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [openDemo, setOpenDemo] = useState(null)
  const [powerPresses, setPowerPresses] = useState(0)

  useStageScale(viewportRef)

  useLayoutEffect(() => {
    // Development only: ?at=472 jumps straight to a position.
    const at = TESTING ? new URLSearchParams(location.search).get('at') : null
    if (at !== null) scrollToProgress(Number(at), 'instant')
    else if (startRef.current !== 'home') scrollToProgress(ANCHORS[startRef.current], 'instant')
  }, [])

  useLayoutEffect(() => {
    let section
    let topProject = -1
    let playTimer = 0
    const scope = createScope({ root: viewportRef }).add(() => {
      const viewport = viewportRef.current
      const parallax = createParallax(viewport)
      const aboutWindows = [...viewport.querySelectorAll('[data-about-window]')]
      const aboutDragging = createWindowDragging(aboutWindows, { raise: true })
      const projectWindows = [...viewport.querySelectorAll('[data-project-window]')]
      const projectDragging = createWindowDragging(projectWindows, { raise: false })
      const closeProject = (i) => {
        projectDragging.reset(i)
        setOpenDemo((id) => (id === projects[i].id ? null : id))
      }
      const highlightFolder = createFolderHighlight(viewport)
      let showRanges = () => {}

      const update = ({ progress }) => {
        const position = progress * TIMELINE_LENGTH // currentTime is rounded to whole units
        showRanges(position)
        highlightFolder(position)
        parallax.setPosition(position)
        if (readoutRef.current) readoutRef.current.textContent = position.toFixed(1)
        const project = projectAt(position)
        if (project !== topProject) {
          topProject = project
          // Covered by another window, so nothing keeps running underneath.
          clearTimeout(playTimer)
          setActiveProject(null)
          if (project >= 0) {
            const { id } = projects[project]
            setOpenDemo((open) => (open === id ? open : null))
            playTimer = setTimeout(() => setActiveProject(id), PLAY_DELAY)
          }
        }
        const next = sectionAt(position)
        if (next === section) return
        section = next
        if (next !== 'home') setLoadProjects(true) // on their way, so the pictures are ready in time
        onSectionChange(next)
      }

      const tl = createTimeline({
        defaults: { ease: 'linear' },
        onUpdate: update,
        autoplay: false, // followScroll moves it
      })
      showRanges = createRanges([
        ...buildComputer(tl, viewport),
        ...buildDesktop(tl, viewport),
        ...buildProjects(tl, projectWindows, closeProject),
        ...buildAbout(tl, aboutWindows, aboutDragging.reset),
        ...buildContact(tl, viewport, () => setPowerPresses(0)),
      ])
      tl.set({}, {}, TIMELINE_LENGTH) // pins the length
      const stopFollowing = followScroll(tl)
      const stopCheckpoints = followCheckpoints()
      const stopWatchingFocus = keepFocusVisible(tl, viewport)
      update(tl)

      if (TESTING) {
        window.__tl = tl
        console.assert(tl.duration === TIMELINE_LENGTH, `Timeline is ${tl.duration} units, expected ${TIMELINE_LENGTH}`)
      }
      return () => {
        clearTimeout(playTimer)
        stopFollowing()
        stopCheckpoints()
        stopWatchingFocus()
        parallax.stop()
        aboutDragging.stop()
        projectDragging.stop()
      }
    })
    return () => scope.revert() // StrictMode mounts twice in development
  }, [onSectionChange])

  return (
    <main className={styles.track}>
      <div ref={viewportRef} className={styles.viewport} data-testid="viewport">
        <Halftone color="pink" fade />
        <Stage>
          <section>
            <HeroTitle />
            <HeroNotes />
            <Computer onNavigate={onNavigate} />
          </section>
          <SkillCaptions />
        </Stage>
        <Desktop onNavigate={onNavigate} />
        <ProjectWindows
          load={loadProjects}
          activeProject={activeProject}
          openDemo={openDemo}
          onOpenDemo={setOpenDemo}
        />
        <AboutWindows />
        <ContactScreen press={powerPresses} onPress={setPowerPresses} />
        {import.meta.env.DEV && <output ref={readoutRef} className={styles.readout} aria-hidden="true" />}
      </div>
    </main>
  )
}
