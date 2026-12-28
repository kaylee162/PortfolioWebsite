import * as c from '../lib/choreography'
import { springWindow } from './springWindow'

/** Adds the project windows to the timeline. Returns their visible ranges. onClose(i) runs when window i is put away. */
export function buildProjects(tl, windows, onClose) {
  return windows.map((element, i) => {
    const [x, y] = c.PROJECT_CORNERS[i]
    const range = springWindow(tl, element, {
      from: c.folderCenter(i),
      box: { x, y, ...c.projectWindow(i) },
      opensAt: c.projectOpensAt(i),
      closesAt: c.projectClosesAt(i),
    })
    return [...range, () => onClose(i)]
  })
}
