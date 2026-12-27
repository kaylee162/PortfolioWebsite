import jpeg from '../assets/me.jpg'
import webp from '../assets/me.webp'

export default function Photo({ className }) {
  return (
    <picture>
      <source srcSet={webp} type="image/webp" />
      <img
        src={jpeg}
        width="780"
        height="704"
        loading="lazy"
        draggable="false"
        alt="Kaylee smiling at the camera with sunglasses on her head"
        className={className}
      />
    </picture>
  )
}
