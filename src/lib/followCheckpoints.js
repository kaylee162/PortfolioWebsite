import { CHECKPOINTS } from './choreography'
import { glideTo, isGliding, scrollPosition, stopGlide } from './scrollToProgress'

/** Closer than this, in timeline units, counts as being at a checkpoint. */
const CLOSE = 0.5
/** A pause this long between wheel events, in milliseconds, means the next one is a new scroll. */
const WHEEL_PAUSE = 200
/** After a touch, the page has stopped once it has been still this long, in milliseconds. */
const TOUCH_PAUSE = 120

const STEP_KEYS = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }

/** Glides to the next checkpoint down (1) or up (-1). */
function goToNext(direction) {
  const position = scrollPosition()
  const next =
    direction > 0
      ? CHECKPOINTS.find((checkpoint) => checkpoint > position + CLOSE)
      : CHECKPOINTS.findLast((checkpoint) => checkpoint < position - CLOSE)
  if (next !== undefined) glideTo(next)
}

/**
 * One scroll, swipe, or key press moves one checkpoint, then the page rests there.
 * The scrollbar, Home, End, and the menu still go anywhere. Returns a function that stops it.
 */
export function followCheckpoints() {
  let lastWheel = -Infinity
  let quietest = Infinity

  const onWheel = (event) => {
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return // zooming or sideways
    event.preventDefault()
    const paused = event.timeStamp - lastWheel > WHEEL_PAUSE
    lastWheel = event.timeStamp
    if (isGliding()) {
      quietest = Infinity
      return
    }
    // A trackpad keeps sending weaker and weaker events after the fingers lift.
    // Only a pause, or a clear jump in strength, is a new scroll.
    const strength = Math.abs(event.deltaY)
    const pushedAgain = strength > quietest * 2 + 10
    quietest = Math.min(quietest, strength)
    if (paused || pushedAgain) goToNext(Math.sign(event.deltaY))
  }

  const onKeyDown = (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Home' || event.key === 'End') stopGlide()
    const direction = STEP_KEYS[event.key]
    if (!direction) return
    if (event.key === ' ' && event.target.closest('button, a')) return // Space presses it
    if (event.target.closest('video')) return // its own controls use these keys
    event.preventDefault()
    if (!isGliding()) goToNext(event.key === ' ' && event.shiftKey ? -1 : direction)
  }

  // Touch scrolls normally, then finishes the trip to the next checkpoint once it slows to a stop.
  let touching = false
  let touchedFrom = null
  let timer = 0

  const settle = () => {
    const position = scrollPosition()
    const moved = position - touchedFrom
    touchedFrom = null
    if (CHECKPOINTS.some((checkpoint) => Math.abs(checkpoint - position) <= CLOSE)) return
    goToNext(moved < 0 ? -1 : 1)
  }
  const waitForStop = () => {
    clearTimeout(timer)
    if (touchedFrom !== null && !touching) timer = setTimeout(settle, TOUCH_PAUSE)
  }
  const onTouchStart = () => {
    stopGlide()
    clearTimeout(timer)
    touching = true
    touchedFrom ??= scrollPosition()
  }
  const onTouchEnd = (event) => {
    touching = event.touches.length > 0
    waitForStop()
  }

  const listeners = [
    ['wheel', onWheel, { passive: false }],
    ['keydown', onKeyDown],
    ['touchstart', onTouchStart, { passive: true }],
    ['touchend', onTouchEnd],
    ['touchcancel', onTouchEnd],
    ['scroll', waitForStop, { passive: true }],
  ]
  for (const listener of listeners) addEventListener(...listener)

  return () => {
    stopGlide()
    clearTimeout(timer)
    for (const [type, handler] of listeners) removeEventListener(type, handler)
  }
}
