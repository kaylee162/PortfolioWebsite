import { createScope, createTimeline } from 'animejs'
import { useLayoutEffect, useRef } from 'react'
import { Halftone } from '../components/HalftoneDefs'
import { ANCHORS, sectionAt, TIMELINE_LENGTH } from '../lib/choreography'
import { createRanges } from '../lib/createRanges'
import { followScroll } from '../lib/followScroll'
import { scrollToProgress } from '../lib/scrollToProgress'
import { useStageScale } from '../lib/useStageScale'
import AboutWindows from './AboutWindows'
import { buildAbout } from './buildAbout'
import { buildComputer } from './buildComputer'
import { buildContact } from './buildContact'
import { buildDesktop } from './buildDesktop'
import { buildStandIns } from './buildStandIns'
import Computer from './computer/Computer'
import ContactScreen from './ContactScreen'
import Desktop from './Desktop'
import { HeroNotes, HeroTitle } from './Hero'
import { createParallax } from './parallax'
import SkillCaptions from './SkillCaptions'
import Stage from './Stage'
import { StandInWindows } from './StandIns'
import styles from './ScrollStory.module.css'
import { createWindowDragging } from './windowDragging'

const TESTING = import.meta.env.MODE !== 'production'

export default function ScrollStory({ initialSection, onSectionChange, onNavigate }) {
  const viewportRef = useRef(null)
  const readoutRef = useRef(null)
  const startRef = useRef(initialSection)

  useStageScale(viewportRef)

  useLayoutEffect(() => {
    // Development only: ?at=472 jumps straight to a position.
    const at = TESTING ? new URLSearchParams(location.search).get('at') : null
    if (at !== null) scrollToProgress(Number(at), 'instant')
    else if (startRef.current !== 'home') scrollToProgress(ANCHORS[startRef.current], 'instant')
  }, [])

  useLayoutEffect(() => {
    let section
    const scope = createScope({ root: viewportRef }).add(() => {
      const viewport = viewportRef.current
      const parallax = createParallax(viewport)
      const aboutWindows = [...viewport.querySelectorAll('[data-about-window]')]
      const dragging = createWindowDragging(aboutWindows)
      let showRanges = () => {}

      const update = ({ progress }) => {
        const position = progress * TIMELINE_LENGTH // currentTime is rounded to whole units
        showRanges(position)
        parallax.setPosition(position)
        if (readoutRef.current) readoutRef.current.textContent = position.toFixed(1)
        const next = sectionAt(position)
        if (next === section) return
        section = next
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
        ...buildStandIns(tl, viewport),
        ...buildAbout(tl, aboutWindows, dragging.reset),
        ...buildContact(tl, viewport),
      ])
      tl.set({}, {}, TIMELINE_LENGTH) // pins the length
      const stopFollowing = followScroll(tl)
      update(tl)

      if (TESTING) {
        window.__tl = tl
        console.assert(tl.duration === TIMELINE_LENGTH, `Timeline is ${tl.duration} units, expected ${TIMELINE_LENGTH}`)
      }
      return () => {
        stopFollowing()
        parallax.stop()
        dragging.stop()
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
        <StandInWindows />
        <AboutWindows />
        <ContactScreen />
        {import.meta.env.DEV && <output ref={readoutRef} className={styles.readout} aria-hidden="true" />}
      </div>
    </main>
  )
}
