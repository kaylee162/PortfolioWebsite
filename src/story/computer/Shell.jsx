import { atDepth, plane } from './plane'

const WIDTH = 540
const HEIGHT = 480
const DEPTH = 340
const middle = atDepth(-DEPTH / 2)

function SideVents() {
  return Array.from({ length: 10 }, (_, i) => (
    <div
      key={i}
      style={{
        position: 'absolute',
        left: 30 + i * 24,
        top: 40,
        width: 11,
        height: 150,
        borderRadius: 6,
        background: 'var(--shell-dark)',
      }}
    />
  ))
}

/** A real box with an open front. */
export default function Shell() {
  return (
    <>
      <div style={{ ...plane(WIDTH, HEIGHT, atDepth(-DEPTH)), background: 'var(--shell-side)', borderRadius: 26 }} />
      <div style={{ ...plane(DEPTH, HEIGHT, `translateX(${-WIDTH / 2}px) ${middle} rotateY(-90deg)`), background: 'var(--shell-left)' }}>
        <SideVents />
      </div>
      <div style={{ ...plane(DEPTH, HEIGHT, `translateX(${WIDTH / 2}px) ${middle} rotateY(90deg)`), background: 'var(--shell-side)' }}>
        <SideVents />
      </div>
      <div style={{ ...plane(WIDTH, DEPTH, `translateY(${-HEIGHT / 2}px) ${middle} rotateX(90deg)`), background: 'var(--shell-top)' }}>
        {[60, 104].map((top) => (
          <div
            key={top}
            style={{ position: 'absolute', left: 150, top, width: 240, height: 24, borderRadius: 12, background: 'var(--shell-side)' }}
          />
        ))}
      </div>
      <div style={{ ...plane(WIDTH, DEPTH, `translateY(${HEIGHT / 2}px) ${middle} rotateX(-90deg)`), background: 'var(--shell-dark)' }} />
    </>
  )
}
