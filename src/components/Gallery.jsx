import { useState } from 'react'
import styles from './Gallery.module.css'

/**
 * A project's recording and screenshots: the chosen one large, all of them as small buttons underneath.
 * load: download the pictures. active: play the recording. Otherwise its first frame stands in.
 */
export default function Gallery({ items, load, active }) {
  const [index, setIndex] = useState(0)
  const { src, video, poster, alt } = items[index]
  if (!load) return null

  return (
    <div className={styles.gallery}>
      {video && active ? (
        <video
          key={video}
          className={styles.media}
          src={video}
          poster={poster}
          aria-label={alt}
          controls
          loop
          muted
          playsInline
          autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches}
        />
      ) : (
        <img className={styles.media} src={src ?? poster} alt={alt} loading="lazy" decoding="async" draggable="false" />
      )}
      <div className={styles.strip}>
        {items.map((item, i) => (
          <button key={item.caption} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            <img src={item.src ?? item.poster} alt="" loading="lazy" decoding="async" draggable="false" />
            <span>{item.caption}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
