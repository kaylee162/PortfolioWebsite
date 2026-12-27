import * as c from '../lib/choreography'
import { track } from '../lib/track'

/** Adds the hero, the computer, and the skill captions to the timeline. Returns their visible ranges. */
export function buildComputer(tl, root) {
  const find = (selector) => root.querySelector(selector)
  const title = find('[data-hero="title"]')
  const notes = find('[data-hero="notes"]')
  const captions = [...root.querySelectorAll('[data-caption]')]

  track(tl, title, c.HERO_EXIT)
  track(tl, notes, c.HERO_NOTES_FADE, c.notesEase)

  const camera = find('[data-camera="move"]')
  track(tl, camera, c.CAMERA_X)
  track(tl, camera, c.CAMERA_Y)
  track(tl, camera, c.CAMERA_ZOOM)
  track(tl, camera, c.FLY_IN, c.flyInEase)
  track(tl, find('[data-camera="turn"]'), c.CAMERA_TURN)
  track(tl, find('[data-camera="dolly"]'), c.CAMERA_DOLLY)

  for (const name of c.PART_NAMES) {
    const part = find(`[data-part="${name}"]`)
    track(tl, part, c.partDepth(name))
    track(tl, part, c.partHeight(name))
  }

  root.querySelectorAll('[data-disk]').forEach((disk, i) => {
    const keys = c.diskFan(i)
    for (let k = 1; k < keys.length; k++) track(tl, disk, [keys[k - 1], keys[k]], c.diskEase(keys[k - 1][0]))
  })

  captions.forEach((caption, i) => {
    track(tl, caption, c.captionFade(i))
    track(tl, caption, c.captionRise(i))
  })

  return [
    [title, 0, c.HERO_EXIT.at(-1)[0]],
    [notes, 0, c.HERO_NOTES_FADE.at(-1)[0]],
    [camera, 0, c.CAMERA_END],
    ...captions.map((caption, i) => [caption, c.skillStartsAt(i), c.skillEndsAt(i)]),
  ]
}
