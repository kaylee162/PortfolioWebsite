import { createDraggable, createSpring } from 'animejs'

/**
 * Lets each window be dragged by its title bar. With `raise`, grabbing one brings it to the front.
 * The timeline moves the outer elements, so only the [data-drag] element inside each one is dragged.
 * reset(i) puts window i back in its place and its original stacking order.
 */
export function createWindowDragging(windows, { raise }) {
  let top = 0

  const drags = windows.map((element) => {
    const bar = element.querySelector('[data-title-bar]')
    const draggable = createDraggable(element.querySelector('[data-drag]'), {
      trigger: bar,
      releaseEase: createSpring({ stiffness: 140, damping: 18 }),
      onGrab: () => {
        if (raise) element.style.zIndex = ++top
      },
    })
    // anime.js measures the stage's scale and the window's tilt only once, before the window has opened.
    // Measuring again on each press keeps the window under the pointer at any size.
    const measure = () => {
      const { transforms } = draggable
      transforms.inversedMatrix = transforms.getMatrix().inverse()
    }
    bar.addEventListener('pointerdown', measure)
    return { element, draggable, stop: () => bar.removeEventListener('pointerdown', measure) }
  })

  return {
    reset(i) {
      const { element, draggable } = drags[i]
      draggable.disable() // lets go, in case the window closes mid-drag
      draggable.reset()
      draggable.enable()
      element.style.zIndex = ''
    },
    stop: () => drags.forEach((drag) => drag.stop()),
  }
}
