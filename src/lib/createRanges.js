/**
 * Shows each element only while the timeline is inside its range, and makes it inert otherwise.
 * ranges: [[element, from, to, onHide], ...]. onHide is optional. The DOM is touched only when an element's state changes.
 */
export function createRanges(ranges) {
  const shown = new Map()

  return (position) => {
    for (const [element, from, to, onHide] of ranges) {
      const visible = position >= from && position <= to
      if (shown.get(element) === visible) continue
      shown.set(element, visible)
      element.style.visibility = visible ? 'visible' : 'hidden'
      element.toggleAttribute('inert', !visible)
      if (!visible) onHide?.()
    }
  }
}
