/** Style for a flat rectangle centered on its part's origin, then moved by `transform`. */
export const plane = (width, height, transform, x = 0, y = 0) => ({
  position: 'absolute',
  left: x - width / 2,
  top: y - height / 2,
  width,
  height,
  transform,
})

export const atDepth = (z) => `translateZ(${z}px)`
