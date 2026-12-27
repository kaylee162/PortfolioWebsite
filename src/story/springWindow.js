import * as c from '../lib/choreography'
import { track } from '../lib/track'

/**
 * Opens a window out of `from` (a point on the stage), rests it at `tilt` degrees, then shrinks it back in.
 * `box` is the window's resting { x, y, width, height }. Returns its visible range.
 */
export function springWindow(tl, element, { from, box, tilt = 0, opensAt, closesAt }) {
  const [opened, closed] = [opensAt + c.WINDOW_OPEN_LENGTH, closesAt + c.WINDOW_CLOSE_LENGTH]
  const away = {
    translateX: from.x - (box.x + box.width / 2),
    translateY: from.y - (box.y + box.height / 2),
    rotate: tilt - 8,
  }
  const home = { translateX: 0, translateY: 0, rotate: tilt }
  // Position first, size second: that keeps the scale last in the transform.
  track(tl, element, [[opensAt, away], [opened, home], [closesAt, home], [closed, away]])
  track(tl, element, [[opensAt, { scale: 0.03 }], [opened, { scale: 1 }]], c.springOut)
  track(tl, element, [[closesAt, { scale: 1 }], [closed, { scale: 0.03 }]])
  return [element, opensAt, closed]
}
