import { createScope, createTimeline, onScroll } from 'animejs'
import { useLayoutEffect, useRef } from 'react'
import { ANCHORS, SCROLL_SYNC, sectionAt, TIMELINE_LENGTH } from '../lib/choreography'
import { createRanges } from '../lib/createRanges'
import { scrollToProgress } from '../lib/scrollToProgress'
import { useStageScale } from '../lib/useStageScale'
import { buildStandIns } from './buildStandIns'
import { StandInBackgrounds, StandInComputer, StandInContact, StandInWindows } from './StandIns'
import styles from './ScrollStory.module.css'

const TESTING = import.meta.env.MODE !== 'production'

export default function ScrollStory({ initialSection, onSectionChange }) {
  const trackRef = useRef(null)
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
      let showRanges = () => {}

      const update = ({ progress }) => {
        const position = progress * TIMELINE_LENGTH // currentTime is rounded to whole units
        showRanges(position)
        if (readoutRef.current) readoutRef.current.textContent = position.toFixed(1)
        const next = sectionAt(position)
        if (next === section) return
        section = next
        onSectionChange(next)
      }

      const tl = createTimeline({
        defaults: { ease: 'linear' },
        onUpdate: update,
        autoplay: onScroll({
          target: trackRef.current,
          enter: 'top top',
          leave: 'bottom bottom',
          sync: SCROLL_SYNC,
        }),
      })
      showRanges = createRanges(buildStandIns(tl, viewportRef.current))
      tl.set({}, {}, TIMELINE_LENGTH) // pins the length
      update(tl)

      if (TESTING) {
        window.__tl = tl
        console.assert(tl.duration === TIMELINE_LENGTH, `Timeline is ${tl.duration} units, expected ${TIMELINE_LENGTH}`)
      }
    })
    return () => scope.revert() // StrictMode mounts twice in development
  }, [onSectionChange])

  return (
    <main ref={trackRef} className={styles.track}>
      <div ref={viewportRef} className={styles.viewport} data-testid="viewport">
        <StandInComputer />
        <StandInBackgrounds />
        <StandInWindows />
        <StandInContact />
        {import.meta.env.DEV && <output ref={readoutRef} className={styles.readout} aria-hidden="true" />}
      </div>
    </main>
  )
}
