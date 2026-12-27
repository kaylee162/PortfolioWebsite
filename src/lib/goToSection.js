/** Scrolls to an element by id and moves keyboard focus there, so Tab continues from the new place. */
export function goToSection(id, behavior) {
  const target = document.getElementById(id)
  if (!target) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: behavior ?? (reduced ? 'instant' : 'smooth'), block: 'start' })
  target.focus({ preventScroll: true })
}
