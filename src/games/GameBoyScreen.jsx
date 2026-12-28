import titleScreen from '../assets/projects/beyond-the-sky.png'
import styles from './GameBoyScreen.module.css'

/** Beyond the Sky before it runs: its own title screen, which starts the game when clicked. */
export default function GameBoyScreen({ title, load, loading, onPlay }) {
  return (
    <div className={styles.player}>
      <div className={styles.screen}>
        {load && <img className={styles.picture} src={titleScreen} alt={`${title} title screen`} draggable="false" />}
        {loading ? (
          <p role="status" className={styles.message}>Loading the game</p>
        ) : (
          <button type="button" className={styles.play} onClick={onPlay}>
            <span className={styles.message}>
              Click to play<span className="sr-only"> {title}</span>
            </span>
          </button>
        )}
      </div>
      <div className={`${styles.bar} ${styles.needsKeyboard}`}>
        <p>Arrows: move and jump. X: select. Z: back or plant. Enter: start.</p>
      </div>
    </div>
  )
}
