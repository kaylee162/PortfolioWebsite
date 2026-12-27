import { useEffect } from 'react'

/** Calls onChange with the id of the section crossing the middle of the screen. */
export function useActiveSection(ids, onChange) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)
        if (current) onChange(current.target.id)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    ids.forEach((id) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [ids, onChange])
}
