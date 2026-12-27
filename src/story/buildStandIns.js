import * as c from '../lib/choreography'
import { track } from '../lib/track'
import styles from './StandIns.module.css'

function projectOrigin(i) {
  const [left, top] = c.PROJECT_CORNERS[i]
  const folder = c.folderCenter(i)
  return {
    translateX: folder.x - (left + c.PROJECT_WINDOW.width / 2),
    translateY: folder.y - (top + c.PROJECT_WINDOW.height / 2),
  }
}

/** Opens a window out of `origin` (an offset from its resting place) and later shrinks it back in. */
function springFrom(tl, element, origin, opensAt, closesAt) {
  const [opened, closed] = [opensAt + c.WINDOW_OPEN_LENGTH, closesAt + c.WINDOW_CLOSE_LENGTH]
  const away = { ...origin, rotate: -8 }
  const home = { translateX: 0, translateY: 0, rotate: 0 }
  // Position first, size second: that keeps the scale last in the transform.
  track(tl, element, [[opensAt, away], [opened, home], [closesAt, home], [closed, away]])
  track(tl, element, [[opensAt, { scale: 0.03 }], [opened, { scale: 1 }]], c.springOut)
  track(tl, element, [[closesAt, { scale: 1 }], [closed, { scale: 0.03 }]])
  return [element, opensAt, closed]
}

/** Adds every stand-in to the timeline and returns the range each one is visible in. */
export function buildStandIns(tl, root) {
  const find = (name) => root.querySelector(`.${styles[name]}`)

  track(tl, find('contactBackground'), c.CONTACT_WIPE)
  track(tl, find('contact'), c.CONTACT_RISE)

  const windows = [...root.querySelectorAll(`.${styles.project}`)].map((element, i) =>
    springFrom(tl, element, projectOrigin(i), c.projectOpensAt(i), c.projectClosesAt(i)),
  )

  return [
    ...windows,
    springFrom(tl, find('about'), { translateX: 260, translateY: 492 }, c.aboutOpensAt(0), c.aboutClosesAt(0)),
    [find('contactBackground'), c.CONTACT_WIPE[0][0], c.TIMELINE_LENGTH],
    [find('contact'), c.CONTACT_RISE[0][0], c.TIMELINE_LENGTH],
  ]
}
