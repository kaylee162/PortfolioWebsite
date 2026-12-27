import { TIMELINE_LENGTH } from './choreography'

/** Scrolls the page to a timeline position, 0 to 1000. */
export function scrollToProgress(position, behavior = 'smooth') {
  const distance = document.documentElement.scrollHeight - innerHeight
  scrollTo({ top: (position / TIMELINE_LENGTH) * distance, behavior })
}
