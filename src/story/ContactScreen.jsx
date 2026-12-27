import { lazy, Suspense, useRef } from 'react'
import { flushSync } from 'react-dom'
import { Halftone } from '../components/HalftoneDefs'
import Disk from '../components/icons/Disk'
import PowerIcon from '../components/icons/PowerIcon'
import TextLink from '../components/TextLink'
import { contact, links } from '../data/links'
import styles from './ContactScreen.module.css'
import Stage from './Stage'

// Downloaded, images included, only once someone turns the TV off.
const loadGame = () => import('../games/FlappyDuckGame')
const FlappyDuckGame = lazy(loadGame)

/** What each press of the power button moves on to. It starts at the first and wraps around. */
const CHANNELS = ['contact', 'off', 'game', 'off']

const SWITCH_LENGTH = 550

/** An old TV switching off: squash to a line, then shrink to a dot. Switching on plays it backward. */
const SWITCH_OFF = [
  { transform: 'scale(1, 1)', filter: 'brightness(1)' },
  { transform: 'scale(1, 0.012)', filter: 'brightness(6)', offset: 0.6 },
  { transform: 'scale(0, 0.012)', filter: 'brightness(8)' },
]

/** `press` counts presses of the power button. ScrollStory keeps it, so it can reset the TV when it scrolls away. */
export default function ContactScreen({ press, onPress }) {
  const screenRef = useRef(null)
  const channel = CHANNELS[press % CHANNELS.length]

  // Browser animations leave nothing behind, so a switch that is cut short never strands a half-squashed screen.
  const pressPower = () => {
    const screen = screenRef.current
    if (screen.getAnimations().length > 0) return
    const timing = { duration: SWITCH_LENGTH, easing: 'ease-in-out' }

    if (channel === 'off') {
      onPress(press + 1)
      screen.animate(SWITCH_OFF, { ...timing, direction: 'reverse' })
      return
    }
    if (channel === 'contact') loadGame()
    screen.animate(SWITCH_OFF, timing).onfinish = () => {
      if (screen.closest('[inert]')) return // scrolled away meanwhile, and already reset
      flushSync(() => onPress(press + 1)) // before the next paint, or the full screen flashes back
    }
  }

  return (
    // The stage sits inside the wipe, so the computer never shows above the orange in tall windows.
    <section data-contact data-anchor="contact" className={styles.background}>
      <Stage>
        <div data-contact-computer className={styles.computer}>
          <div className={styles.shell} />
          <div className={styles.bezel} />
          <div ref={screenRef} data-contact-screen={channel} className={styles.screen}>
            <Halftone color="cobalt" />
            {channel === 'game' ? (
              <Suspense fallback={null}>
                <div className={styles.game}>
                  <FlappyDuckGame />
                </div>
              </Suspense>
            ) : (
              <div className={styles.content}>
                <h2>{contact.heading}</h2>
                <p>{contact.body}</p>
                <ul className={styles.links}>
                  {links.map((link) => (
                    <li key={link.href}>
                      <TextLink href={link.href}>{link.label}</TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label="Power button"
            aria-pressed={channel !== 'off'}
            className={styles.power}
            onClick={pressPower}
          >
            <PowerIcon width="36" height="36" />
          </button>
          <div className={styles.light} />
          <div className={styles.slot} />
          <div className={styles.ejected}>
            <div data-contact-disk>
              <Disk color="var(--orange)" label="hi!" className="block h-full w-full" />
            </div>
          </div>
        </div>
      </Stage>
    </section>
  )
}
