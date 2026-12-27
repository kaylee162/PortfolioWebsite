// Every scroll number lives here. Positions run from 0 (top of the page) to 1000 (bottom).
import { projects } from '../data/projects'

export const TIMELINE_LENGTH = 1000

/** Scroll smoothing. 1 locks the scene to the scrollbar, lower is softer. */
export const SCROLL_SYNC = 0.5

/** Where each menu item, key, or folder scrolls to. */
export const ANCHORS = {
  home: 0,
  skills: 200,
  projects: 472.5,
  about: 865,
  contact: 1000,
  ...Object.fromEntries(projects.map((project, i) => [project.id, 472.5 + i * 55])),
}

/** Each section's menu item lights up from this position on. */
const SECTION_STARTS = [
  [930, 'contact'],
  [785, 'about'],
  [420, 'projects'],
  [100, 'skills'],
  [0, 'home'],
]

export const sectionAt = (position) => SECTION_STARTS.find(([start]) => position >= start)?.[1] ?? 'home'

export const HERO_EXIT = [
  [15, { translateY: 0 }],
  [75, { translateY: -460 }],
]

const camera = (translateX, translateY, scale) => ({
  translateX,
  translateY,
  scaleX: scale,
  scaleY: scale,
  scaleZ: scale,
})

/** The last step flies into the screen. 197.4 is 47 x 4.2, which keeps the screen centered. */
export const CAMERA_MOVE = [
  [0, camera(0, 52, 0.82)],
  [120, camera(150, 78, 0.96)],
  [210, camera(156, 83, 0.9)],
  [335, camera(170, 92, 0.86)],
  [380, camera(0, 47, 1)],
  [420, camera(0, 197.4, 4.2)],
]
export const CAMERA_END = 420

export const DESKTOP_FADE = [
  [408, { opacity: 0 }],
  [425, { opacity: 1 }],
]

export const WINDOW_OPEN_LENGTH = 28
export const WINDOW_CLOSE_LENGTH = 20
export const projectOpensAt = (i) => 437 + i * 55
/** Last window closes first. */
export const projectClosesAt = (i) => 765 + (projects.length - 1 - i) * 3
export const aboutOpensAt = (j) => 795 + j * 11
export const aboutClosesAt = (j) => 900 + j * 4

export const CONTACT_WIPE = [
  [915, { clipPath: 'inset(100% 0% 0% 0%)' }],
  [960, { clipPath: 'inset(0% 0% 0% 0%)' }],
]
export const CONTACT_RISE = [
  [915, { translateY: 960 }],
  [960, { translateY: 0 }],
]
