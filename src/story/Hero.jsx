import styles from './Hero.module.css'

// Two elements each: the timeline moves the outer one, the pointer nudges the inner one.
export function HeroTitle() {
  return (
    <div data-hero="title" className={styles.title}>
      <h1 data-hero="nudge">Kaylee Henry</h1>
    </div>
  )
}

export function HeroNotes() {
  return (
    <div data-hero="notes" className={styles.notes}>
      <p className={styles.left}>Computer science on the inside, design on the outside.</p>
      <p className={styles.right}>Scroll to take it apart, or press a key to open a project.</p>
    </div>
  )
}
