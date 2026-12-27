import { useState, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'simple-view'

/**
 * The scroll version is still being built (phases 2 to 5 of PLAN.md), so the live site keeps showing
 * the simple version. Add ?scroll to a deployed URL to see it. Set this to true to launch it.
 */
const SCROLL_STORY_ENABLED =
  import.meta.env.MODE !== 'production' || new URLSearchParams(location.search).has('scroll')

// Reduced motion, or a window too small for the stage.
const staticOnly = matchMedia(
  '(prefers-reduced-motion: reduce), (max-width: 899.98px), (max-height: 559.98px)',
)

const subscribe = (onChange) => {
  staticOnly.addEventListener('change', onChange)
  return () => staticOnly.removeEventListener('change', onChange)
}

function readPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

/**
 * mode: 'scroll' or 'static'.
 * canChoose: whether this visitor could see the scroll version, so the toggle makes sense.
 */
export function useStoryMode() {
  const [prefersSimple, setPrefersSimple] = useState(readPreference)
  const mustBeStatic = useSyncExternalStore(subscribe, () => staticOnly.matches)
  const canChoose = SCROLL_STORY_ENABLED && !mustBeStatic

  const toggleSimple = () => {
    setPrefersSimple(!prefersSimple)
    try {
      localStorage.setItem(STORAGE_KEY, String(!prefersSimple))
    } catch {
      // Private browsing can block storage. The choice still holds until the page reloads.
    }
  }

  return { mode: canChoose && !prefersSimple ? 'scroll' : 'static', canChoose, toggleSimple }
}
