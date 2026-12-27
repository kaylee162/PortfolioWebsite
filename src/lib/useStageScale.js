import { useLayoutEffect } from 'react'

export const STAGE_WIDTH = 1440
export const STAGE_HEIGHT = 900

/** Keeps --stage-scale on the viewport div, so the 1440 x 900 canvas fits any window. */
export function useStageScale(viewportRef) {
  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const update = () => {
      const scale = Math.min(viewport.clientWidth / STAGE_WIDTH, viewport.clientHeight / STAGE_HEIGHT)
      viewport.style.setProperty('--stage-scale', scale)
    }
    const observer = new ResizeObserver(update)
    observer.observe(viewport)
    update()
    return () => observer.disconnect()
  }, [viewportRef])
}
