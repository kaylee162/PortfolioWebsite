import { bottomRow, topRows } from '../../data/keyboard'
import { COLORS, LETTERS, projects } from '../../data/projects'
import styles from './Keyboard.module.css'
import Extrude from './Extrude'
import { plane } from './plane'

const WIDTH = 640
const HEIGHT = 250
const ROW_WIDTH = 604

/** Position of a key's dark base, measured from the middle of the tray. The cap is 2px inside it. */
const box = (left, top, width, height) => ({ left, top, width, height })
const inner = ({ left, top, width, height }) => box(left + 2, top + 2, width - 4, height - 6)

function Base({ at }) {
  return <div className={styles.base} style={at} aria-hidden="true" />
}

function PlainKey({ at, children }) {
  return (
    <>
      <Base at={at} />
      <div className={styles.cap} style={{ ...inner(at), lineHeight: `${at.height - 6}px` }} aria-hidden="true">
        {children}
      </div>
    </>
  )
}

function Row({ keys, top }) {
  const pitch = ROW_WIDTH / keys.length
  return keys.map((key, i) => (
    <PlainKey key={key} at={box(-ROW_WIDTH / 2 + i * pitch, top, pitch - 4, 38)}>
      {key}
    </PlainKey>
  ))
}

export default function Keyboard({ onNavigate }) {
  return (
    <div className={styles.laidDown}>
      <Extrude layers={5} gap={8}>
        {(isFront) => (
          <div
            style={{ ...plane(WIDTH, HEIGHT), borderRadius: 22, background: isFront ? 'var(--shell)' : 'var(--shell-side)' }}
          />
        )}
      </Extrude>
      <Row keys={topRows[0]} top={-108} />
      <Row keys={topRows[1]} top={-66} />
      <PlainKey at={box(-300, -24, 98, 60)} />
      {projects.map((project, i) => {
        const at = box(-198 + i * 67, -24, 64, 60)
        return (
          <div key={project.id} className={styles.group}>
            <Base at={at} />
            <button
              type="button"
              data-testid="kaylee-key"
              className={`${styles.cap} ${styles.letter}`}
              style={{ ...inner(at), background: COLORS[i].bg, color: COLORS[i].text }}
              aria-label={`Open ${project.title}`}
              onClick={() => onNavigate(project.id)}
            >
              {LETTERS[i]}
            </button>
          </div>
        )
      })}
      <PlainKey at={box(206, -24, 96, 60)} />
      <Row keys={bottomRow} top={40} />
      <PlainKey at={box(-150, 82, 300, 34)} />
    </div>
  )
}
