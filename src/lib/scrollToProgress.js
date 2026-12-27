import { glideLength, TIMELINE_LENGTH } from './choreography'
import { smooth } from './track'

/** How far the page can scroll, in pixels. */
export const scrollDistance = () => Math.max(1, document.documentElement.scrollHeight - innerHeight)

/** Where the scrollbar is on the timeline, 0 to 1000. */
export const scrollPosition = () => (scrollY / scrollDistance()) * TIMELINE_LENGTH

const jumpTo = (position, behavior) =>
  scrollTo({ top: (position / TIMELINE_LENGTH) * scrollDistance(), behavior })

let frame = 0

export const isGliding = () => frame !== 0

export function stopGlide() {
  cancelAnimationFrame(frame)
  frame = 0
}

/** Scrolls the page to a timeline position, 0 to 1000. */
export function scrollToProgress(position, behavior = 'smooth') {
  stopGlide()
  jumpTo(position, behavior)
}

/**
 * Scrolls to a position at the pace set by glideLength, the same in every browser.
 * Gives way if anything else moves the page, like dragging the scrollbar.
 */
export function glideTo(position) {
  stopGlide()
  const from = scrollPosition()
  const length = glideLength(Math.abs(position - from))
  const start = performance.now()
  let expected = scrollY

  const step = (now) => {
    if (Math.abs(scrollY - expected) > 2) {
      frame = 0
      return
    }
    const t = Math.min(1, Math.max(0, (now - start) / length))
    jumpTo(from + (position - from) * smooth(t), 'instant')
    expected = scrollY
    frame = t < 1 ? requestAnimationFrame(step) : 0
  }
  frame = requestAnimationFrame(step)
}
