import { useRef } from 'react'
import { Halftone } from '../components/HalftoneDefs'
import Disk from '../components/icons/Disk'
import PowerIcon from '../components/icons/PowerIcon'
import TextLink from '../components/TextLink'
import { contact, links } from '../data/links'
import styles from './ContactScreen.module.css'
import Stage from './Stage'

const POWER_LENGTH = 1300

/** An old TV switching off, then on: squash to a line, shrink to a dot, hold, reverse. */
const SCREEN_FRAMES = [
  { transform: 'scale(1, 1)', filter: 'brightness(1)' },
  { transform: 'scale(1, 0.012)', filter: 'brightness(6)', offset: 0.16 },
  { transform: 'scale(0, 0.012)', filter: 'brightness(8)', offset: 0.28 },
  { transform: 'scale(0, 0.012)', filter: 'brightness(8)', offset: 0.55 },
  { transform: 'scale(1, 0.012)', filter: 'brightness(6)', offset: 0.7 },
  { transform: 'scale(1, 1)', filter: 'brightness(1)' },
]
const LIGHT_FRAMES = [{ opacity: 1 }, { opacity: 0.15, offset: 0.2 }, { opacity: 0.15, offset: 0.6 }, { opacity: 1 }]

export default function ContactScreen() {
  const screenRef = useRef(null)
  const lightRef = useRef(null)

  // Browser animations leave nothing behind, so the screen always comes back, even if this is cut short.
  const pressPower = () => {
    if (screenRef.current.getAnimations().length > 0) return
    screenRef.current.animate(SCREEN_FRAMES, { duration: POWER_LENGTH, easing: 'ease-in-out' })
    lightRef.current.animate(LIGHT_FRAMES, POWER_LENGTH)
  }

  return (
    // The stage sits inside the wipe, so the computer never shows above the orange in tall windows.
    <section data-contact data-anchor="contact" className={styles.background}>
      <Stage>
        <div data-contact-computer className={styles.computer}>
          <div className={styles.shell} />
          <div className={styles.bezel} />
          <div ref={screenRef} data-contact-screen className={styles.screen}>
            <Halftone color="cobalt" />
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
          </div>
          <button type="button" aria-label="Power button" className={styles.power} onClick={pressPower}>
            <PowerIcon width="36" height="36" />
          </button>
          <div ref={lightRef} className={styles.light} />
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
