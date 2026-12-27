import * as c from '../lib/choreography'
import { track } from '../lib/track'

/** Adds the desktop background and its folders to the timeline. Returns their visible ranges. */
export function buildDesktop(tl, root) {
  const background = root.querySelector('[data-desktop]')
  track(tl, background, c.DESKTOP_FADE)

  const folders = [...root.querySelectorAll('[data-folder]')].map((folder, i) => {
    const enter = c.folderEnter(i)
    track(tl, folder, enter, c.springOut)
    track(tl, folder, c.FOLDER_EXIT)
    return [folder, enter[0][0], c.FOLDER_EXIT.at(-1)[0]]
  })

  return [[background, c.DESKTOP_FADE[0][0], c.TIMELINE_LENGTH], ...folders]
}
