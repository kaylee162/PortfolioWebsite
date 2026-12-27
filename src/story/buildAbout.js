import * as c from '../lib/choreography'
import { springWindow } from './springWindow'

/** Adds the about windows to the timeline. Returns their visible ranges. onClose(j) runs when window j is put away. */
export function buildAbout(tl, windows, onClose) {
  return windows.map((element, j) => {
    const { tilt, ...box } = c.ABOUT_WINDOWS[j]
    const range = springWindow(tl, element, {
      from: c.ABOUT_ORIGIN,
      box,
      tilt,
      opensAt: c.aboutOpensAt(j),
      closesAt: c.aboutClosesAt(j),
    })
    return [...range, () => onClose(j)]
  })
}
