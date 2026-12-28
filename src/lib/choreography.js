// Every scroll number lives here. Positions run from 0 (top of the page) to 1000 (bottom).
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { smooth } from './track'

export const TIMELINE_LENGTH = 1000

/** How tightly the scene follows the scrollbar. Higher is snappier, lower is floatier. */
export const SCROLL_STIFFNESS = 12

/** Where each menu item, key, or folder scrolls to. */
export const ANCHORS = {
  home: 0,
  skills: 135,
  projects: 472.5,
  about: 865,
  contact: 1000,
  ...Object.fromEntries(projects.map((project, i) => [project.id, 472.5 + i * 55])),
}

/** How long one scroll takes to reach the next checkpoint, in milliseconds. Longer trips take longer. */
export const glideLength = (units) => 500 + units * 9

/** A project's recording starts once its window has been on top this long, in milliseconds, so passing by plays nothing. */
export const PLAY_DELAY = 500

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

/** Fades twice as fast as the name leaves, so the notes are gone halfway through its exit. */
export const HERO_NOTES_FADE = [
  [15, { opacity: 1 }],
  [45, { opacity: 0 }],
]
export const notesEase = (t) => 2 * smooth(t / 2)

// The camera's three moves are timed separately because the zoom changes pace at 210 and the others do not.
export const CAMERA_X = [
  [0, { translateX: 0 }],
  [120, { translateX: 150 }],
  [335, { translateX: 170 }],
  [380, { translateX: 0 }],
]
export const CAMERA_Y = [
  [0, { translateY: 52 }],
  [120, { translateY: 78 }],
  [335, { translateY: 92 }],
  [380, { translateY: 47 }],
]
/** All three axes together, or the exploded computer flattens. */
const zoom = (scale) => ({ scaleX: scale, scaleY: scale, scaleZ: scale })
export const CAMERA_ZOOM = [
  [0, zoom(0.82)],
  [120, zoom(0.96)],
  [210, zoom(0.9)],
  [335, zoom(0.86)],
  [380, zoom(1)],
]
export const CAMERA_END = 420

/** Into the screen. Height and zoom share one step and one ease, or the screen drifts off center. */
const FLY_IN_ZOOM = 4.2
export const FLY_IN = [
  [380, { translateY: 47, ...zoom(1) }],
  [CAMERA_END, { translateY: 47 * FLY_IN_ZOOM, ...zoom(FLY_IN_ZOOM) }],
]
/** Multiplies the zoom at an even pace. A plain ease looks fast at first, then seems to stall. */
export const flyInEase = (t) => (FLY_IN_ZOOM ** smooth(t) - 1) / (FLY_IN_ZOOM - 1)

const turn = (rotateX, rotateY) => ({ rotateX, rotateY })
export const CAMERA_TURN = [
  [0, turn(-9, -20)],
  [120, turn(-17, -52)],
  [335, turn(-17, -52)],
  [380, turn(0, 0)],
]

/** How far the scene leans toward the pointer, in degrees. */
export function pointerTilt(position) {
  if (position < 100) return { x: 7, y: 12 }
  if (position < 335) return { x: 3, y: 5 }
  return { x: 0, y: 0 }
}

// ---- Coming apart ----

const APART = [30, 120]
const TOGETHER = [335, 380]

/** Each skill owns 44 units, for its caption and for its part. */
const SKILL_LENGTH = 44
export const skillStartsAt = (i) => 115 + i * SKILL_LENGTH
export const skillEndsAt = (i) => skillStartsAt(i) + SKILL_LENGTH
/** The part and the camera hold still between these points of a skill's turn, and glide outside them. */
const SKILL_REST = [14, 30]

/**
 * Slides along the exploded parts so the featured one stays centered.
 * Each part gets a short rest, then one long glide to the next, so the camera never lurches.
 */
const PART_FOCUS = { glass: 400, keyboard: 560, tube: 40, board: -430, disks: -700 }
const focus = (depth) => ({ translateZ: depth * -0.9 })
export const CAMERA_DOLLY = [
  [0, focus(0)],
  [APART[0], focus(0)],
  [APART[1], focus(PART_FOCUS.glass)],
  ...skills.flatMap(({ part }, i) => [
    ...(i > 0 ? [[skillStartsAt(i) + SKILL_REST[0], focus(PART_FOCUS[part])]] : []),
    [i < skills.length - 1 ? skillStartsAt(i) + SKILL_REST[1] : TOGETHER[0], focus(PART_FOCUS[part])],
  ]),
  [TOGETHER[1], focus(0)],
]

/**
 * z: [assembled, exploded]. y: resting height. lift: how far it rises while featured.
 * rise: extra height while exploded. drop: how far it falls out of frame during the fly-in.
 */
const PARTS = {
  shell: { z: [0, -1180], y: 0 },
  disks: { z: [-150, -730], y: 0, lift: 170 },
  board: { z: [-292, -440], y: 0, lift: 40 },
  tube: { z: [-14, 10], y: -47, lift: 70 },
  bezel: { z: [0, 190], y: 0 },
  glass: { z: [16, 400], y: -47, lift: 40 },
  keyboard: { z: [190, 560], y: 330, lift: 40, rise: 90, drop: 300 },
}
export const PART_NAMES = Object.keys(PARTS)

const spread = (assembled, exploded) => [
  [0, assembled],
  [APART[0], assembled],
  [APART[1], exploded],
  [TOGETHER[0], exploded],
  [TOGETHER[1], assembled],
]

export const partDepth = (name) => {
  const [assembled, exploded] = PARTS[name].z
  return spread({ translateZ: assembled }, { translateZ: exploded })
}

export function partHeight(name) {
  const { y, lift = 0, rise = 0, drop = 0 } = PARTS[name]
  const at = (translateY) => ({ translateY })
  const keys = [[0, at(y)]]
  if (rise) keys.push([APART[0], at(y)], [APART[1], at(y - rise)])
  if (lift) {
    const turnIndex = skills.findIndex((skill) => skill.part === name)
    const [start, end] = [skillStartsAt(turnIndex), skillEndsAt(turnIndex)]
    const up = y - rise
    keys.push([start, at(up)], [start + SKILL_REST[0], at(up - lift)], [start + SKILL_REST[1], at(up - lift)], [end, at(up)])
  }
  if (rise) keys.push([TOGETHER[0], at(y - rise)], [TOGETHER[1], at(y)])
  if (drop) keys.push([CAMERA_END, at(y + drop)])
  return keys
}

/** The disks sit low behind the board, then fan out a little after the parts start moving. */
export const diskFan = (i) =>
  spread(
    { translateX: 0, translateY: 100, translateZ: 0 },
    { translateX: (i - 2.5) * 14, translateY: 0, translateZ: (2.5 - i) * 84 },
  )
const fanOut = (t) => smooth(Math.max(0, (smooth(t) - 0.2) / 0.8))
export const diskEase = (position) => (position < TOGETHER[0] ? fanOut : (t) => 1 - fanOut(1 - t))

export function captionFade(i) {
  const at = (share) => skillStartsAt(i) + share * SKILL_LENGTH
  return [
    [at(0.02), { opacity: 0 }],
    [at(0.2), { opacity: 1 }],
    [at(0.86), { opacity: 1 }],
    [at(1), { opacity: 0 }],
  ]
}
export const captionRise = (i) => [
  [skillStartsAt(i), { translateY: 34 }],
  [skillStartsAt(i) + 0.2 * SKILL_LENGTH, { translateY: 0 }],
]

// ---- Desktop ----

/** Must be solid by CAMERA_END, when the computer disappears, or the pink background flashes through. */
export const DESKTOP_FADE = [
  [408, { opacity: 0 }],
  [CAMERA_END, { opacity: 1 }],
]

/** Overshoots a little, then settles. */
export const springOut = (t) => 1 + 2.15 * (t - 1) ** 3 + 1.15 * (t - 1) ** 2

const FOLDERS_EXIT = [775, 800]
export const folderEnter = (i) => [
  [412 + i * 3, { translateX: -300, opacity: 0 }],
  [432 + i * 3, { translateX: 0, opacity: 1 }],
]
export const FOLDER_EXIT = [
  [FOLDERS_EXIT[0], { translateX: 0, opacity: 1 }],
  [FOLDERS_EXIT[1], { translateX: -320, opacity: 0 }],
]
export const folderCenter = (i) => ({ x: -605, y: -330 + i * 132 })

/** Top left corner of each project window, from the center of the stage. */
const PROJECT_WINDOW = { width: 1100, height: 560 }
/** Tall enough for a 720 x 480 screen and the bar under it. */
const GAME_WINDOW = { width: 1100, height: 586 }
export const projectWindow = (i) => (projects[i].playable ? GAME_WINDOW : PROJECT_WINDOW)
export const PROJECT_CORNERS = [
  [-470, -320],
  [-420, -288],
  [-478, -260],
  [-400, -316],
  [-452, -274],
  [-424, -302],
]

export const WINDOW_OPEN_LENGTH = 28
export const WINDOW_CLOSE_LENGTH = 20
export const projectOpensAt = (i) => 437 + i * 55
/** Last window closes first. */
export const projectClosesAt = (i) => 765 + (projects.length - 1 - i) * 3

/** Index of the project whose folder is highlighted, or -1. It switches once a window is nearly a third open. */
export function projectAt(position) {
  if (position > FOLDERS_EXIT[0]) return -1
  return projects.findLastIndex((_, i) => position > projectOpensAt(i) + 0.3 * WINDOW_OPEN_LENGTH)
}

/** Resting place and tilt of each about window, in stacking order. They all grow from ABOUT_ORIGIN. */
export const ABOUT_WINDOWS = [
  { x: -640, y: -352, width: 760, height: 560, tilt: -1.5 },
  { x: 176, y: -330, width: 400, height: 410, tilt: 3 },
  { x: 310, y: 40, width: 380, height: 320, tilt: -4 },
  { x: -10, y: 160, width: 310, height: 230, tilt: 4 },
]
export const ABOUT_ORIGIN = { x: 0, y: 420 }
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
/** The "hi!" disk starts hidden above its slot and stops partway out. */
export const DISK_EJECT = [
  [965, { translateY: -267 }],
  [995, { translateY: -52 }],
]

// ---- Checkpoints ----

/** Where one scroll stops, in order. Everything holds still at each one. */
export const CHECKPOINTS = [
  ANCHORS.home,
  ...skills.map((_, i) => ANCHORS.skills + i * SKILL_LENGTH),
  TOGETHER[1], // back in one piece, with the folders on its screen
  ...projects.map((project) => ANCHORS[project.id]),
  ANCHORS.about,
  DISK_EJECT[0][0], // contact, so the last scroll brings out the "hi!" disk
  ANCHORS.contact,
]
