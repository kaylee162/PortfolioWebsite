import { TIMELINE_LENGTH } from './choreography'

/** How far the page can scroll, in pixels. */
export const scrollDistance = () => Math.max(1, document.documentElement.scrollHeight - innerHeight)

/** Scrolls the page to a timeline position, 0 to 1000. */
export function scrollToProgress(position, behavior = 'smooth') {
  scrollTo({ top: (position / TIMELINE_LENGTH) * scrollDistance(), behavior })
}
