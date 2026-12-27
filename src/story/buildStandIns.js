import * as c from '../lib/choreography'
import { track } from '../lib/track'
import styles from './StandIns.module.css'

const size = (scale) => ({ scale })

function openAndClose(tl, element, opensAt, closesAt) {
  const closed = closesAt + c.WINDOW_CLOSE_LENGTH
  track(tl, element, [
    [opensAt, size(0.03)],
    [opensAt + c.WINDOW_OPEN_LENGTH, size(1)],
    [closesAt, size(1)],
    [closed, size(0.03)],
  ])
  return [element, opensAt, closed]
}

/** Adds every stand-in to the timeline and returns the range each one is visible in. */
export function buildStandIns(tl, root) {
  const find = (name) => root.querySelector(`.${styles[name]}`)

  track(tl, find('hero'), c.HERO_EXIT)
  track(tl, find('computer'), c.CAMERA_MOVE)
  track(tl, find('desktop'), c.DESKTOP_FADE)
  track(tl, find('contactBackground'), c.CONTACT_WIPE)
  track(tl, find('contact'), c.CONTACT_RISE)

  const windows = [...root.querySelectorAll(`.${styles.project}`)].map((element, i) =>
    openAndClose(tl, element, c.projectOpensAt(i), c.projectClosesAt(i)),
  )

  return [
    [find('hero'), 0, c.HERO_EXIT.at(-1)[0]],
    [find('computer'), 0, c.CAMERA_END],
    [find('desktop'), c.DESKTOP_FADE[0][0], c.TIMELINE_LENGTH],
    ...windows,
    openAndClose(tl, find('about'), c.aboutOpensAt(0), c.aboutClosesAt(0)),
    [find('contactBackground'), c.CONTACT_WIPE[0][0], c.TIMELINE_LENGTH],
    [find('contact'), c.CONTACT_RISE[0][0], c.TIMELINE_LENGTH],
  ]
}
