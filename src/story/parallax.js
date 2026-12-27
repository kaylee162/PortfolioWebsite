import { createAnimatable } from 'animejs'
import { pointerTilt } from '../lib/choreography'

/** Leans the camera toward the mouse. The lean gets smaller as the story moves on. */
export function createParallax(viewport) {
  const settle = { duration: 600, ease: 'out(3)' }
  const camera = createAnimatable(viewport.querySelector('[data-camera="tilt"]'), { rotateX: settle, rotateY: settle })
  const title = createAnimatable(viewport.querySelector('[data-hero="nudge"]'), { translateX: settle })
  let pointer = { x: 0, y: 0 } // -1 to 1 from the center
  let tilt = pointerTilt(0)

  const lean = () => {
    camera.rotateX(pointer.y * -tilt.x)
    camera.rotateY(pointer.x * tilt.y)
  }

  const onMove = (event) => {
    if (event.pointerType === 'touch') return
    pointer = { x: (event.clientX / innerWidth) * 2 - 1, y: (event.clientY / innerHeight) * 2 - 1 }
    if (tilt.y) lean()
    title.translateX(pointer.x * -10)
  }
  addEventListener('pointermove', onMove, { passive: true })

  return {
    setPosition(position) {
      const next = pointerTilt(position)
      if (next.y === tilt.y) return
      tilt = next
      lean()
    },
    stop: () => removeEventListener('pointermove', onMove),
  }
}
