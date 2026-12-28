import { OffTheClock, OnCampus } from '../components/AboutCards'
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

// In stacking order, matching ABOUT_WINDOWS in choreography.js.
const WINDOWS = [
  { title: about.heading, color: COLORS[1], content: <Specs /> },
  { title: about.photo.title, color: { bg: 'var(--pink)', text: 'var(--ink)' }, content: <Photo className={styles.fill} /> },
  { title: about.offTheClock.title, color: COLORS[4], content: <OffTheClock /> },
  { title: about.onCampus.title, color: COLORS[2], content: <OnCampus /> },
]

export default function AboutWindows() {
  return (
    <Stage>
      <section data-anchor="about">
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
