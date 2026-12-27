import styles from './ScrollStory.module.css'

/**
 * A layer of the 1440 x 900 canvas. It has no size and sits at the center of the window,
 * so left: -640px inside it means 640 left of center.
 */
export default function Stage({ children }) {
  return <div className={styles.stage}>{children}</div>
}
