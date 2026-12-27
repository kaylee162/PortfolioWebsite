import { projectAt } from '../lib/choreography'

/** Marks the folder of the project on top. The DOM is touched only when that changes. */
export function createFolderHighlight(root) {
  const folders = [...root.querySelectorAll('[data-folder]')]
  let current = -1

  return (position) => {
    const next = projectAt(position)
    if (next === current) return
    folders[current]?.removeAttribute('aria-current')
    folders[next]?.setAttribute('aria-current', 'true')
    current = next
  }
}
