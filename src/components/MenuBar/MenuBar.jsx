import { useState } from 'react'
import styles from './MenuBar.module.css'

const ITEMS = [
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

/** `viewToggle` is { label, onClick }, or false when there is only one version to show. */
export default function MenuBar({ active, onNavigate, viewToggle }) {
  const [open, setOpen] = useState(false)

  const go = (id) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <nav
      className={styles.bar}
      aria-label="Sections"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <button type="button" className={`${styles.item} ${styles.name}`} onClick={() => go('home')}>
        Kaylee Henry
      </button>
      <button
        type="button"
        className={`${styles.item} ${styles.menuButton}`}
        aria-expanded={open}
        aria-controls="menu-items"
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>
      <div id="menu-items" className={`${styles.items} ${open ? styles.open : ''}`}>
        {ITEMS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={styles.item}
            aria-current={active === id ? 'true' : undefined}
            onClick={() => go(id)}
          >
            {label}
          </button>
        ))}
        {viewToggle && (
          <button type="button" className={`${styles.item} ${styles.viewToggle}`} onClick={viewToggle.onClick}>
            {viewToggle.label}
          </button>
        )}
      </div>
    </nav>
  )
}
