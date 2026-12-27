import { useEffect, useRef, useState } from 'react'
import bubbleImg from './images/bubble.webp'
import bubblesImg from './images/bubbles.webp'
import oceanBackgroundImg from './images/ocean.webp'
import treasureImg from './images/treasure.webp'
import styles from './OceanScapeGame.module.css'
import { readNumber, saveNumber } from './savedNumber'

const leftAnimalImages = import.meta.glob('./images/left/*.webp', {
    eager: true,
    import: 'default',
})

const rightAnimalImages = import.meta.glob('./images/right/*.webp', {
    eager: true,
    import: 'default',
})

function getAnimalImage(name, direction) {
    const folder = direction === 'right' ? rightAnimalImages : leftAnimalImages
    return folder[`./images/${direction}/${name}.webp`]
}

const GAME_WIDTH = 760
const GAME_HEIGHT = 430

const fishNames = Array.from({ length: 14 }, (_, index) => `fish${index + 1}`)

const visitorNames = [
    'turtle',
    'dolphin',
    'shark',
]

function randomBetween(min, max) {
    return Math.random() * (max - min) + min
}

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)]
}

function makeSwimmer(kind = 'fish', gameWidth = GAME_WIDTH) {
    const movingRight = Math.random() > 0.5
    const direction = movingRight ? 'right' : 'left'
    const animalName = kind === 'fish' ? pickRandom(fishNames) : pickRandom(visitorNames)
    const size = kind === 'fish' ? randomBetween(48, 78) : randomBetween(118, 170)
    const y = kind === 'fish' ? randomBetween(85, 275) : randomBetween(115, 250)
    const speed = kind === 'fish' ? randomBetween(0.45, 1.25) : randomBetween(0.55, 0.9)
    const startPadding = kind === 'fish' ? size + 60 : size + 120

    return {
        id: `${kind}-${Date.now()}-${Math.random()}`,
        kind,
        animalName,
        direction,
        img: getAnimalImage(animalName, direction),
        x: movingRight ? -startPadding : gameWidth + startPadding,
        y,
        size,
        speed: movingRight ? speed : -speed,
        movingRight,
        turnCooldown: randomBetween(90, 180),
        delay: randomBetween(0, 1.5),
    }
}

function makeBubble(index, gameWidth = GAME_WIDTH) {
    const side = Math.random() > 0.5 ? 'left' : 'right'
    const x = side === 'left' ? randomBetween(10, 85) : randomBetween(gameWidth - 105, gameWidth - 35)

    return {
        id: `bubble-${index}-${Date.now()}-${Math.random()}`,
        img: Math.random() > 0.45 ? bubblesImg : bubbleImg,
        x,
        y: randomBetween(GAME_HEIGHT + 20, GAME_HEIGHT + 210),
        size: randomBetween(24, 54),
        speed: randomBetween(0.35, 0.85),
        drift: randomBetween(-0.25, 0.25),
    }
}

function makeStartingSwimmers(gameWidth = GAME_WIDTH) {
    return [
        { ...makeSwimmer('fish', gameWidth), x: gameWidth * 0.18 },
        { ...makeSwimmer('fish', gameWidth), x: gameWidth * 0.44 },
        { ...makeSwimmer('fish', gameWidth), x: gameWidth * 0.72 },
        makeSwimmer('visitor', gameWidth),
    ]
}

export default function OceanScapeGame() {
    const [coins, setCoins] = useState(() => readNumber('oceanCoins'))
    const [swimmers, setSwimmers] = useState(makeStartingSwimmers)
    const [bubbles, setBubbles] = useState(() => Array.from({ length: 10 }, (_, index) => makeBubble(index)))
    const [coinBursts, setCoinBursts] = useState([])
    const [sparkles, setSparkles] = useState([])
    const [mouseBubbles, setMouseBubbles] = useState([])

    const gameRef = useRef(null)
    const swimmersRef = useRef(swimmers)
    const bubblesRef = useRef(bubbles)
    const lastFishSpawnRef = useRef(0)
    const lastVisitorSpawnRef = useRef(0)
    const lastMouseBubbleRef = useRef(0)

    const awardCoins = (amount) => {
        setCoins((currentCoins) => {
            const nextCoins = currentCoins + amount
            saveNumber('oceanCoins', nextCoins)
            return nextCoins
        })
    }

    const getPointInGame = (event) => {
        const rect = gameRef.current.getBoundingClientRect()
        const scale = rect.width / gameRef.current.offsetWidth // the whole stage is scaled to fit the window
        let { clientX, clientY } = event

        // Pressed from the keyboard, so there is no pointer: use the middle of the button.
        if (event.type === 'click' && event.detail === 0) {
            const button = event.currentTarget.getBoundingClientRect()
            clientX = button.left + button.width / 2
            clientY = button.top + button.height / 2
        }

        return {
            x: (clientX - rect.left) / scale,
            y: (clientY - rect.top) / scale,
        }
    }

    const addCoinBurst = (amount, x, y) => {
        setCoinBursts((currentBursts) => [
            ...currentBursts,
            {
                id: `coin-${Date.now()}-${Math.random()}`,
                amount,
                x,
                y,
            },
        ])
    }

    const addSparkle = (x, y, text = 'pop!') => {
        setSparkles((currentSparkles) => [
            ...currentSparkles,
            {
                id: `sparkle-${Date.now()}-${Math.random()}`,
                x,
                y,
                text,
            },
        ])
    }

    const collectTreasure = (event) => {
        event.stopPropagation()

        const point = getPointInGame(event)
        const earnedCoins = Math.floor(randomBetween(3, 8))

        awardCoins(earnedCoins)
        addCoinBurst(earnedCoins, point.x, point.y)
        addSparkle(point.x - 10, point.y - 28, 'treasure!')
    }

    const tapSwimmer = (event, tappedSwimmer) => {
        event.stopPropagation()

        const point = getPointInGame(event)
        const earnedCoins = tappedSwimmer.kind === 'visitor'
            ? Math.floor(randomBetween(4, 9))
            : Math.floor(randomBetween(1, 4))

        awardCoins(earnedCoins)
        addCoinBurst(earnedCoins, point.x, point.y)
        addSparkle(point.x - 8, point.y - 24, tappedSwimmer.kind === 'visitor' ? 'hello!' : 'boop!')

        setSwimmers((currentSwimmers) => currentSwimmers.map((swimmer) => {
            if (swimmer.id !== tappedSwimmer.id) return swimmer

            const nextSpeed = swimmer.speed * -1.15
            const nextDirection = nextSpeed > 0 ? 'right' : 'left'

            return {
                ...swimmer,
                speed: nextSpeed,
                movingRight: nextSpeed > 0,
                direction: nextDirection,
                img: getAnimalImage(swimmer.animalName, nextDirection),
                turnCooldown: randomBetween(110, 180),
            }
        }))
    }

    const handleOceanPointerMove = (event) => {
        const now = event.timeStamp

        if (now - lastMouseBubbleRef.current < 70) return

        lastMouseBubbleRef.current = now

        const point = getPointInGame(event)

        setMouseBubbles((currentBubbles) => [
            ...currentBubbles.slice(-14),
            {
                id: `trail-${Date.now()}-${Math.random()}`,
                x: point.x,
                y: point.y,
                size: randomBetween(8, 18),
            },
        ])
    }

    useEffect(() => {
        swimmersRef.current = swimmers
    }, [swimmers])

    useEffect(() => {
        bubblesRef.current = bubbles
    }, [bubbles])

    useEffect(() => {
        let animationFrame
        let lastTime = performance.now()
        lastFishSpawnRef.current = lastTime
        lastVisitorSpawnRef.current = lastTime

        const tick = (time) => {
            const delta = Math.min((time - lastTime) / 16.67, 2)
            const gameWidth = gameRef.current?.clientWidth || GAME_WIDTH

            lastTime = time

            setSwimmers(() => {
                let nextSwimmers = swimmersRef.current
                    .map((swimmer) => {
                        let nextSpeed = swimmer.speed
                        let nextDirection = nextSpeed > 0 ? 'right' : 'left'
                        let nextTurnCooldown = swimmer.turnCooldown - delta

                        const safelyInsideFrame = swimmer.x > 80 && swimmer.x < gameWidth - swimmer.size - 80

                        if (swimmer.kind === 'fish' && safelyInsideFrame && nextTurnCooldown <= 0 && Math.random() > 0.992) {
                            nextSpeed *= -1
                            nextDirection = nextSpeed > 0 ? 'right' : 'left'
                            nextTurnCooldown = randomBetween(90, 180)
                        }

                        return {
                            ...swimmer,
                            x: swimmer.x + nextSpeed * delta,
                            speed: nextSpeed,
                            movingRight: nextSpeed > 0,
                            direction: nextDirection,
                            img: getAnimalImage(swimmer.animalName, nextDirection),
                            turnCooldown: nextTurnCooldown,
                        }
                    })
                    .filter((swimmer) => {
                        if (swimmer.movingRight) return swimmer.x < gameWidth + swimmer.size + 180
                        return swimmer.x > -swimmer.size - 180
                    })

                if (time - lastFishSpawnRef.current > randomBetween(1200, 2400) && nextSwimmers.filter((swimmer) => swimmer.kind === 'fish').length < 7) {
                    nextSwimmers = [...nextSwimmers, makeSwimmer('fish', gameWidth)]
                    lastFishSpawnRef.current = time
                }

                if (time - lastVisitorSpawnRef.current > randomBetween(8500, 14000) && !nextSwimmers.some((swimmer) => swimmer.kind === 'visitor')) {
                    nextSwimmers = [...nextSwimmers, makeSwimmer('visitor', gameWidth)]
                    lastVisitorSpawnRef.current = time
                }

                swimmersRef.current = nextSwimmers
                return nextSwimmers
            })

            setBubbles(() => {
                const nextBubbles = bubblesRef.current.map((bubble, index) => {
                    const nextY = bubble.y - bubble.speed * delta
                    const nextX = bubble.x + bubble.drift * delta

                    if (nextY < -120) {
                        return makeBubble(index, gameWidth)
                    }

                    return {
                        ...bubble,
                        x: nextX,
                        y: nextY,
                    }
                })

                bubblesRef.current = nextBubbles
                return nextBubbles
            })

            animationFrame = requestAnimationFrame(tick)
        }

        animationFrame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(animationFrame)
    }, [])

    useEffect(() => {
        if (coinBursts.length === 0) return undefined

        const timeout = setTimeout(() => {
            setCoinBursts((currentBursts) => currentBursts.slice(1))
        }, 900)

        return () => clearTimeout(timeout)
    }, [coinBursts])

    useEffect(() => {
        if (sparkles.length === 0) return undefined

        const timeout = setTimeout(() => {
            setSparkles((currentSparkles) => currentSparkles.slice(1))
        }, 900)

        return () => clearTimeout(timeout)
    }, [sparkles])

    useEffect(() => {
        if (mouseBubbles.length === 0) return undefined

        const timeout = setTimeout(() => {
            setMouseBubbles((currentBubbles) => currentBubbles.slice(1))
        }, 650)

        return () => clearTimeout(timeout)
    }, [mouseBubbles])

    return (
        <div
            ref={gameRef}
            className={styles.game}
            role="group"
            aria-label="Oceanscape"
            onPointerMove={handleOceanPointerMove}
        >
            <img src={oceanBackgroundImg} alt="" className={styles.background} />

            <div className={styles.hud}>
                <span>coins: {coins}</span>
                <small>click the fish, open the treasure</small>
            </div>

            {mouseBubbles.map((bubble) => (
                <span
                    key={bubble.id}
                    className={styles.trail}
                    style={{
                        left: `${bubble.x}px`,
                        top: `${bubble.y}px`,
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                    }}
                />
            ))}

            {bubbles.map((bubble) => (
                <img
                    key={bubble.id}
                    src={bubble.img}
                    alt=""
                    className={styles.bubble}
                    style={{
                        left: `${bubble.x}px`,
                        top: `${bubble.y}px`,
                        width: `${bubble.size}px`,
                    }}
                />
            ))}

            {swimmers.map((swimmer) => (
                <button
                    key={swimmer.id}
                    type="button"
                    tabIndex={-1} // they swim out of view, so the keyboard gets the treasure chest instead
                    className={`${styles.swimmer} ${swimmer.kind === 'visitor' ? styles.visitor : ''}`}
                    style={{
                        left: `${swimmer.x}px`,
                        top: `${swimmer.y}px`,
                        width: `${swimmer.size}px`,
                        animationDelay: `${swimmer.delay}s`,
                    }}
                    onClick={(event) => tapSwimmer(event, swimmer)}
                    aria-label={`Tap ${swimmer.animalName}`}
                >
                    <img src={swimmer.img} alt="" />
                </button>
            ))}

            <button
                type="button"
                className={styles.treasure}
                onClick={collectTreasure}
                aria-label="Open treasure chest and collect coins"
            >
                <img src={treasureImg} width="386" height="396" alt="" />
            </button>

            {coinBursts.map((burst) => (
                <span
                    key={burst.id}
                    className={styles.coins}
                    style={{
                        left: `${burst.x}px`,
                        top: `${burst.y}px`,
                    }}
                >
                    +{burst.amount}
                </span>
            ))}

            {sparkles.map((sparkle) => (
                <span
                    key={sparkle.id}
                    className={styles.word}
                    style={{
                        left: `${sparkle.x}px`,
                        top: `${sparkle.y}px`,
                    }}
                >
                    {sparkle.text}
                </span>
            ))}
        </div>
    )
}
