import * as c from '../lib/choreography'
import { springWindow } from './springWindow'
import styles from './StandIns.module.css'

/** Adds the stand-in project windows to the timeline and returns the range each one is visible in. */
export function buildStandIns(tl, root) {
  return [...root.querySelectorAll(`.${styles.project}`)].map((element, i) => {
    const [x, y] = c.PROJECT_CORNERS[i]
    return springWindow(tl, element, {
      from: c.folderCenter(i),
      box: { x, y, ...c.PROJECT_WINDOW },
      opensAt: c.projectOpensAt(i),
      closesAt: c.projectClosesAt(i),
    })
  })
}
