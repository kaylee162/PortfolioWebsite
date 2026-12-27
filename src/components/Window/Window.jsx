import styles from './Window.module.css'

/** `color` is one of the { bg, text } pairs from data/projects.js. `letter` sits at the end of the title bar. */
export default function Window({ title, color, letter, width, height, className = '', children }) {
  return (
    <div className={`${styles.window} ${className}`} style={{ width, height }}>
      <div data-title-bar className={styles.titleBar} style={{ background: color.bg, color: color.text }}>
        <i className={styles.dot} style={{ background: 'var(--paper)' }} />
        <i className={styles.dot} style={{ background: 'var(--ink)' }} />
        <span className={styles.title}>{title}</span>
        {letter && (
          <span className={styles.letter} aria-hidden="true">
            {letter}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}
