// Order matters: it sets the letter, color, disk, folder, and window for each project.
export const projects = [
  {
    id: 'beyond-the-sky',
    title: 'Beyond the Sky',
    kind: 'Game Boy Advance game',
    blurb: 'A cozy platformer written in C. Find bonemeal and water across two levels, bring them home, and grow a beanstalk up to the castle.',
    stack: ['C', 'GBA Mode 0', 'sprites', 'tilemaps'],
    links: [
      { label: 'Play it', href: 'https://kaylee162.github.io/BeyondTheSkySite/' },
      { label: 'Code', href: 'https://github.com/kaylee162/BeyondTheSky' },
    ],
    playable: true, // Runs in the window, only when someone clicks to play.
  },
  {
    id: 'garmin-analyzer',
    title: 'Garmin Analyzer',
    kind: 'Training dashboard',
    blurb: 'My own Garmin data, minus the clutter. It shows trends over time, compares any two workouts side by side, and builds a week-by-week race plan from my actual fitness.',
    stack: ['Python', 'FastAPI', 'React', 'Postgres'],
    links: [{ label: 'Visit', href: 'https://garminanalyzer.vercel.app' }],
  },
  {
    id: 'buzzedin',
    title: 'BuzzedIn',
    kind: 'Job search platform',
    blurb: 'Job hunting for early careers: search by skill, browse openings on a map, and track applications on a Kanban board.',
    stack: ['Django', 'Python', 'Google Maps', 'Twilio'],
    links: [{ label: 'Code', href: 'https://github.com/kaylee162/BuzzedIn' }],
  },
  {
    id: 'gt-photography',
    title: 'Photography GT',
    kind: 'Photography club site',
    blurb: 'A gallery-first home for Georgia Tech\'s photography club, built to show off student photos and get new members to their first walk.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Motion'],
    links: [
      { label: 'Visit', href: 'https://photography-gt.vercel.app' },
      { label: 'Code', href: 'https://github.com/kaylee162/PhtographyGT' }, // the repo name really is spelled this way
    ],
  },
  {
    id: 'trail-tales',
    title: 'Trail Tales',
    kind: 'Travel journal',
    blurb: 'A scrapbook for trips and hikes. Pin where you went, keep the photos, and see how far you have come.',
    stack: ['React', 'TypeScript', 'Leaflet', 'Tailwind'],
    links: [
      { label: 'Visit', href: 'https://trail-tales-sepia.vercel.app' },
      { label: 'Code', href: 'https://github.com/kaylee162/TrailTales' },
    ],
  },
  {
    id: 'sidequests',
    title: 'Sidequests',
    kind: 'iOS Club app',
    blurb: 'An iOS app that turned wherever you were into small quests. Write your own, get AI-generated ones, or share them with friends, then head into an AR world to collect points and badges. I worked on it as a designer.',
    stack: ['Figma', 'Swift', 'SwiftUI', 'Firebase'],
    links: [
      { label: 'Open in Figma', href: 'https://www.figma.com/proto/uivKmmu2LuRSTLRbo5L5Kh/SideQuest-Design?node-id=1681-3371&starting-point-node-id=1681%3A3371' },
    ],
    // Loads in place of the picture, only when someone presses "Try it here".
    demo: 'https://embed.figma.com/proto/uivKmmu2LuRSTLRbo5L5Kh/SideQuest-Design?node-id=1681-3371&starting-point-node-id=1681%3A3371&embed-host=share&footer=false',
  },
]

export const LETTERS = ['K', 'A', 'Y', 'L', 'E', 'E']
export const COLORS = [
  { bg: 'var(--k1)', text: 'var(--ink)' },
  { bg: 'var(--k2)', text: '#fff' },
  { bg: 'var(--k3)', text: 'var(--ink)' },
  { bg: 'var(--k4)', text: '#fff' },
  { bg: 'var(--k5)', text: 'var(--ink)' },
  { bg: 'var(--k6)', text: '#fff' },
]
