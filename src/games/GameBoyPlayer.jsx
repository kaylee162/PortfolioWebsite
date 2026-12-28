import MgbaSDK from '@wasm-gaming/mgba-wasm'
import { useEffect, useRef, useState } from 'react'
// By path, because the package does not export these two files. The bundler has to know about them to ship them.
import engineUrl from '../../node_modules/@wasm-gaming/mgba-wasm/dist/mgba/mgba.js?url'
import wasmUrl from '../../node_modules/@wasm-gaming/mgba-wasm/dist/mgba/mgba.wasm?url'
import titleScreen from '../assets/projects/beyond-the-sky.png'
import styles from './GameBoyScreen.module.css'
import romUrl from './roms/beyond-the-sky.zip?url'

const VOLUME = 0.4
const CONTROLS = ['up', 'down', 'left', 'right', 'a', 'b', 'l', 'r', 'start', 'select']
/** The emulator listens to the whole page. Away from the game, its keys point at nothing, so the page gets them back. */
const NO_KEYS = { keys: Object.fromEntries(CONTROLS.map((control) => [control, 'none'])) }

async function fetchRom() {
  const response = await fetch(romUrl)
  if (!response.ok) throw new Error(`The game file returned ${response.status}`)
  return new Uint8Array(await response.arrayBuffer())
}

/** Runs Beyond the Sky. It only runs, and only takes keys, while it has focus. */
export default function GameBoyPlayer({ title }) {
  const screenRef = useRef(null)
  const canvasRef = useRef(null)
  const playRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [focused, setFocused] = useState(false)
  const [sound, setSound] = useState(true)

  useEffect(() => {
    let closed = false
    let play
    screenRef.current.focus({ preventScroll: true })

    const start = async () => {
      const rom = await fetchRom()
      if (closed) return
      play = await new MgbaSDK()
        .config({ jsUrl: engineUrl, wasmUrl })
        .options({ volume: VOLUME })
        .assets({ rom })
        .storage({ namespace: 'beyond-the-sky', persist: null })
        .mount(canvasRef.current)
        .start()
      if (closed) {
        play.destroy()
        return
      }
      canvasRef.current.tabIndex = -1 // the screen around it takes focus
      playRef.current = play
      setStatus('ready')
    }
    start().catch((error) => {
      if (closed) return
      console.warn(error)
      setStatus('failed')
    })

    return () => {
      closed = true
      playRef.current = null
      play?.destroy()
    }
  }, [])

  useEffect(() => {
    const play = playRef.current
    if (status !== 'ready' || !play) return
    if (focused) {
      play.setControls({})
      play.resume('focus')
    } else {
      play.setControls(NO_KEYS)
      play.pause('focus')
    }
  }, [status, focused])

  const toggleSound = () => {
    playRef.current?.settings.write('volume', sound ? 0 : VOLUME)
    setSound(!sound)
    screenRef.current.focus({ preventScroll: true })
  }

  const message = {
    loading: 'Loading the game',
    failed: "The game couldn't load. The Play it link still works.",
    ready: focused ? null : 'Click to keep playing',
  }[status]

  return (
    <div className={styles.player}>
      <div
        ref={screenRef}
        role="application"
        aria-label={`${title}, a Game Boy Advance game`}
        tabIndex={0}
        className={styles.screen}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onPointerDown={() => screenRef.current.focus({ preventScroll: true })}
        onKeyDown={(event) => {
          // Tab still leaves the game. Everything else would scroll the page.
          if (event.key !== 'Tab' && !event.metaKey && !event.ctrlKey && !event.altKey) event.preventDefault()
        }}
      >
        {/* Our own canvas, sized by CSS. Left to make one, the emulator gets its size wrong whenever the stage is scaled. */}
        <canvas ref={canvasRef} className={styles.picture} data-game-status={status} />
        {status !== 'ready' && <img className={styles.picture} src={titleScreen} alt="" draggable="false" />}
        {message && <p role="status" className={styles.message}>{message}</p>}
      </div>
      <div className={styles.bar}>
        <p>Arrows: move and jump. X: select. Z: back or plant. Enter: start.</p>
        <button type="button" onClick={toggleSound}>{sound ? 'Mute' : 'Unmute'}</button>
      </div>
    </div>
  )
}
