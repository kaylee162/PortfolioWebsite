import { about } from '../data/about'
import styles from './AboutCards.module.css'
import TextLink from './TextLink'

export function OnCampus() {
  return (
    <dl className={styles.campus}>
      {about.onCampus.roles.map(({ club, role }) => (
        <div key={club}>
          <dt>{club}</dt>
          <dd>{role}</dd>
        </div>
      ))}
    </dl>
  )
}

export function OffTheClock() {
  const { photos, link } = about.offTheClock
  return (
    <div className={styles.photos}>
      <ul>
        {photos.map(({ caption, src, alt }) => (
          <li key={caption}>
            <figure>
              <img src={src} width="640" height="640" alt={alt} loading="lazy" draggable="false" className={styles.photo} />
              <figcaption>{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <TextLink href={link.href} aria-label={`${link.label} on Instagram`} className={styles.link}>
        {link.label}
      </TextLink>
    </div>
  )
}
