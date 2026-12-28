import { links } from '../data/links'
import styles from './ContactLinks.module.css'
import TextLink from './TextLink'

/** Each link says what it is, and turns into its address on hover or keyboard focus. */
export default function ContactLinks({ className = '' }) {
  return (
    <div className={`${styles.container} ${className}`}>
      <ul className={styles.links}>
        {links.map(({ label, href, address }) => (
          <li key={href}>
            <TextLink href={href} aria-label={label} className={styles.link}>
              <span className={styles.label}>{label}</span>
              <span className={styles.address}>{address}</span>
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
