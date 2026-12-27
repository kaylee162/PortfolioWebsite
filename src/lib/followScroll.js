import { SCROLL_STIFFNESS } from './choreography'
import { scrollDistance } from './scrollToProgress'

const SETTLED = 1e-6

/**
 * Moves a paused timeline after the scrollbar like a weight on a spring that never overshoots.
 * Its speed changes gradually, so separate wheel clicks blend into one motion.
 * (anime.js's own `sync` smoothing changes speed abruptly on every click.)
 * Returns a function that stops it.
 */
export function followScroll(tl) {
  let distance = scrollDistance()
  const target = () => Math.min(1, Math.max(0, scrollY / distance))
  let progress = target()
  let speed = 0
  let frame = 0
  let last = 0

  const step = (now) => {
    const seconds = (now - last) / 1000
    last = now
    const goal = target()
    // Exact solution of a critically damped spring, so it moves the same at any frame rate.
    const gap = progress - goal
    const push = (speed + SCROLL_STIFFNESS * gap) * seconds
    const decay = Math.exp(-SCROLL_STIFFNESS * seconds)
    progress = goal + (gap + push) * decay
    speed = (speed - SCROLL_STIFFNESS * push) * decay

    const settled = Math.abs(progress - goal) < SETTLED && Math.abs(speed) < SETTLED * 10
    if (settled) {
      progress = goal
      speed = 0
    }
    tl.seek(progress * tl.duration)
    frame = settled ? 0 : requestAnimationFrame(step)
  }

  const wake = () => {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(step)
  }

  // The window's height matters too, not only the page's.
  const onResize = () => {
    distance = scrollDistance()
    wake()
  }
  const resized = new ResizeObserver(onResize)
  resized.observe(document.documentElement)
  addEventListener('resize', onResize)
  addEventListener('scroll', wake, { passive: true })
  tl.seek(progress * tl.duration)

  return () => {
    cancelAnimationFrame(frame)
    resized.disconnect()
    removeEventListener('resize', onResize)
    removeEventListener('scroll', wake)
  }
}
