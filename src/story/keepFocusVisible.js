import { ANCHORS } from '../lib/choreography'
import { scrollDistance, scrollToProgress } from '../lib/scrollToProgress'

/** Whether the middle of the element is really on screen: not covered, clipped, or outside the window. */
function isShowing(element) {
  const { x, y, width, height } = element.getBoundingClientRect()
  return element.contains(document.elementFromPoint(x + width / 2, y + height / 2))
}

/**
 * When Tab lands on something out of sight, scrolls to the part of the story it belongs to:
 * the nearest [data-anchor], which names a key of ANCHORS. Returns a function that stops it.
 */
export function keepFocusVisible(tl, viewport) {
  let frame = 0

  const onFocus = ({ target }) => {
    cancelAnimationFrame(frame)
    if (!target.matches('button:focus-visible, a:focus-visible')) return
    const check = () => {
      if (document.activeElement !== target) return
      // The scene trails the scrollbar, so wait for it to arrive before judging.
      const settled = Math.abs(tl.progress - scrollY / scrollDistance()) < 1e-3
      if (!settled) frame = requestAnimationFrame(check)
      else if (!isShowing(target)) scrollToProgress(ANCHORS[target.closest('[data-anchor]').dataset.anchor])
    }
    frame = requestAnimationFrame(check)
  }
  viewport.addEventListener('focusin', onFocus)

  return () => {
    cancelAnimationFrame(frame)
    viewport.removeEventListener('focusin', onFocus)
  }
}
