import CameraArt from '../components/art/CameraArt'
import TentArt from '../components/art/TentArt'
import Photo from '../components/Photo'
import Window from '../components/Window/Window'
import { about } from '../data/about'
import { COLORS } from '../data/projects'
import { ABOUT_WINDOWS } from '../lib/choreography'
import styles from './AboutWindows.module.css'
import Stage from './Stage'

function Specs() {
  return (
    <div className={styles.body}>
      <h2>{about.heading}</h2>
      <dl>
        {about.specs.map((spec) => (
          <div key={spec.label} className={styles.spec}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const [photoTitle, cameraTitle, tentTitle] = about.windows

// In stacking order, matching ABOUT_WINDOWS in choreography.js.
const WINDOWS = [
  { title: about.heading, color: COLORS[0], content: <Specs /> },
  { title: photoTitle, color: { bg: 'var(--pink)', text: 'var(--ink)' }, content: <Photo className={styles.fill} /> },
  { title: cameraTitle, color: COLORS[4], content: <CameraArt className={styles.fill} /> },
  { title: tentTitle, color: COLORS[1], content: <TentArt className={styles.fill} /> },
]

export default function AboutWindows() {
  return (
    <Stage>
      <section>
        {WINDOWS.map(({ title, color, content }, j) => {
          const { x, y, width, height } = ABOUT_WINDOWS[j]
          return (
            // Two elements: the timeline moves the outer one, dragging moves the inner one.
            <div key={title} data-about-window className={styles.window} style={{ left: x, top: y }}>
              <div data-drag>
                <Window title={title} color={color} width={width} height={height}>
                  {content}
                </Window>
              </div>
            </div>
          )
        })}
      </section>
    </Stage>
  )
}
