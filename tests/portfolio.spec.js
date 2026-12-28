import { test, expect } from '@playwright/test'
import { skills } from '../src/data/skills.js'

const PROJECTS = ['Beyond the Sky', 'Garmin Analyzer', 'BuzzedIn', 'Photography GT', 'Trail Tales', 'Sidequests']

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)

/** The simple version at any window size, as if the visitor had chosen it. */
const chooseSimple = (page) => page.addInitScript(() => localStorage.setItem('simple-view', 'true'))

test.describe('simple version', () => {
  test.beforeEach(({ page }) => chooseSimple(page))

  test('projects render in order', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#projects h3')).toHaveText(PROJECTS)
  })

  for (const width of [320, 375, 768, 1440]) {
    test(`no sideways scrolling at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      expect(await overflow(page)).toBe(0)
    })
  }

  test('external links open safely in a new tab', async ({ page }) => {
    await page.goto('/')
    const links = page.locator('a[href^="http"]')
    await expect(links).toHaveCount(12)
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', /^https:\/\/[^/]+\.[a-z]+/)
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })

  test('the Sidequests prototype loads only when asked for', async ({ page }) => {
    let requests = 0
    await page.route('https://embed.figma.com/**', (route) => {
      requests++
      return route.fulfill({ contentType: 'text/html', body: 'prototype' })
    })
    await page.goto('/')
    const project = page.locator('#sidequests')
    await project.scrollIntoViewIfNeeded()
    expect(requests).toBe(0)
    await project.getByRole('button', { name: 'Try it here' }).click()
    await expect(project.frameLocator('iframe').getByText('prototype')).toBeVisible()
    await project.getByRole('button', { name: 'Close demo' }).click()
    await expect(project.locator('iframe')).toHaveCount(0)
  })

  for (const width of [375, 1440]) {
    test(`menu reaches every section at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      const menu = page.getByRole('navigation')
      for (const name of ['Skills', 'Projects', 'About', 'Contact']) {
        if (width < 720) await menu.getByRole('button', { name: 'Menu' }).click()
        await menu.getByRole('button', { name }).click()
        await expect(menu.locator('[aria-current="true"]')).toHaveText(name)
        await expect(page.locator(`#${name.toLowerCase()}`)).toBeInViewport()
      }
    })
  }

  test('Escape closes the phone menu and returns to its button', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Menu' })
    await button.press('Enter')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Skills' })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
    await expect(page.getByRole('button', { name: 'Skills' })).toBeHidden()
  })

  test('each KAYLEE key jumps to its project and is big enough to tap', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    for (let i = 0; i < PROJECTS.length; i++) {
      const key = page.getByTestId('kaylee-key').nth(i)
      const box = await key.boundingBox()
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44)
      await key.click()
      const project = page.locator('article').nth(i)
      await expect(project.getByRole('heading')).toHaveText(PROJECTS[i])
      await expect.poll(async () => Math.round((await project.boundingBox()).y)).toBe(68)
    }
  })

  for (const width of [375, 960, 1440]) {
    test(`project text is never cut off at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      const cutOff = await page.locator('article > div').evaluateAll((windows) =>
        windows.filter((el) => el.scrollHeight > el.clientHeight).length)
      expect(cutOff).toBe(0)
    })
  }
})

test.describe('scroll version', () => {
  const ANCHORS = [['Skills', 135], ['Projects', 472.5], ['About', 865], ['Contact', 1000], ['Kaylee Henry', 0]]

  const position = (page) =>
    page.evaluate(() => (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 1000)
  const timeline = (page) => page.evaluate(() => window.__tl.progress * 1000)
  const open = async (page, path = '/') => {
    await page.goto(path)
    // !! matters: timelines have a .then, so returning one waits for the animation to finish.
    await page.waitForFunction(() => !!window.__tl)
  }

  test.beforeEach(({ page }) => page.setViewportSize({ width: 1440, height: 900 }))

  test('timeline is exactly 1000 units and ends exactly at the bottom', async ({ page }) => {
    await open(page)
    expect(await page.evaluate(() => window.__tl.duration)).toBe(1000)
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
    await expect.poll(() => timeline(page)).toBe(1000)
    await page.evaluate(() => scrollTo(0, 0))
    await expect.poll(() => timeline(page)).toBe(0)
  })

  test('each menu item lands on its anchor and lights up', async ({ page }) => {
    await open(page)
    const menu = page.getByRole('navigation')
    for (const [name, target] of ANCHORS) {
      await menu.getByRole('button', { name }).click()
      await expect.poll(async () => Math.abs((await position(page)) - target), { timeout: 8000 }).toBeLessThan(2)
      await expect.poll(async () => Math.abs((await timeline(page)) - target)).toBeLessThan(2)
      if (target > 0) await expect(menu.locator('[aria-current="true"]')).toHaveText(name)
      else await expect(menu.locator('[aria-current="true"]')).toHaveCount(0)
    }
  })

  const CHECKPOINTS = [0, 135, 179, 223, 267, 311, 380, 472.5, 527.5, 582.5, 637.5, 692.5, 747.5, 865, 965, 1000]
  const expectRestAt = async (page, target) => {
    await expect.poll(async () => Math.abs((await timeline(page)) - target), { message: `stop ${target}` }).toBeLessThan(0.1)
    await page.waitForTimeout(250) // long enough to notice it moving on, and to count as a pause
    expect(Math.abs((await timeline(page)) - target), `stop ${target}`).toBeLessThan(0.1)
  }

  for (const [name, move] of [
    ['scroll', (page, direction) => page.mouse.wheel(0, direction * 100)],
    ['key press', (page, direction) => page.keyboard.press(direction > 0 ? 'ArrowDown' : 'ArrowUp')],
  ]) {
    for (const [way, direction, stops] of [['down', 1, CHECKPOINTS], ['up', -1, CHECKPOINTS.toReversed()]]) {
      test(`one ${name} ${way} moves one checkpoint`, async ({ page }) => {
        test.setTimeout(60_000)
        await open(page, `/?at=${stops[0]}`)
        await expectRestAt(page, stops[0])
        for (const target of stops.slice(1)) {
          await move(page, direction)
          await expectRestAt(page, target)
        }
      })
    }
  }

  test('leftover trackpad momentum does not skip a checkpoint, but a new swipe moves on', async ({ page }) => {
    await open(page, '/?at=135')
    // 2.4 seconds of fading events, well past the end of the glide.
    const swipe = (length) =>
      page.evaluate(async (length) => {
        for (let time = 0; time < length; time += 16) {
          const deltaY = Math.max(1, Math.round(120 * Math.exp(-time / 500)))
          document.body.dispatchEvent(new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true }))
          await new Promise((resolve) => setTimeout(resolve, 16))
        }
      }, length)
    await swipe(2400)
    expect(Math.abs((await timeline(page)) - 179)).toBeLessThan(0.1)
    await swipe(300) // no pause first: it interrupts the last of the momentum
    await expectRestAt(page, 223)
  })

  test('from between checkpoints, one scroll goes to the nearest one ahead', async ({ page }) => {
    for (const [delta, target] of [[100, 472.5], [-100, 380]]) {
      await open(page, '/?at=400')
      await scrollToPosition(page, 400)
      await page.mouse.wheel(0, delta)
      await expectRestAt(page, target)
    }
  })

  test('the hi disk waits at the contact stop, then the last scroll brings it out', async ({ page }) => {
    const disk = page.locator('[data-contact-disk]')
    const height = () => disk.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42)
    await open(page, '/?at=865')
    await page.mouse.wheel(0, 100)
    await expectRestAt(page, 965)
    expect(await height()).toBeCloseTo(-267, 0)
    await page.mouse.wheel(0, 100)
    await expectRestAt(page, 1000)
    expect(await height()).toBeCloseTo(-52, 0)
  })

  test('the menu takes over in the middle of a glide', async ({ page }) => {
    await open(page)
    await page.mouse.wheel(0, 100)
    await page.waitForTimeout(300)
    await page.getByRole('navigation').getByRole('button', { name: 'About' }).click()
    await expectRestAt(page, 865)
  })

  test('a touch scroll finishes at the next checkpoint', async ({ page }) => {
    await open(page, '/?at=135')
    const touch = (type) =>
      page.evaluate((type) => {
        const event = new Event(type, { bubbles: true })
        event.touches = type === 'touchstart' ? [{}] : []
        document.body.dispatchEvent(event)
      }, type)
    await touch('touchstart')
    await scrollToPosition(page, 150)
    await touch('touchend')
    await expectRestAt(page, 179)
  })

  test('resizing keeps the scene fitted and in sync', async ({ page }) => {
    await open(page, '/?at=865')
    for (const [width, height] of [[1000, 600], [1920, 1080], [1440, 700]]) {
      await page.setViewportSize({ width, height })
      expect(await overflow(page)).toBe(0)
      await expect
        .poll(() => page.getByTestId('viewport').evaluate((el) => Number(el.style.getPropertyValue('--stage-scale'))))
        .toBeCloseTo(Math.min(width / 1440, height / 900), 4)
      await expect.poll(async () => Math.abs((await timeline(page)) - (await position(page)))).toBeLessThan(1)
    }
  })

  test('switches live between versions and keeps your place', async ({ page }) => {
    await open(page, '/?at=865')
    const menu = page.getByRole('navigation')
    await expect(menu.locator('[aria-current="true"]')).toHaveText('About')
    await menu.getByRole('button', { name: 'Simple view' }).click()
    await expect(page.locator('#about')).toBeInViewport()
    await page.reload()
    await expect(page.locator('#home')).toBeAttached()
    await menu.getByRole('button', { name: 'Full view' }).click()
    await expect(page.getByTestId('viewport')).toBeVisible()
    await page.setViewportSize({ width: 800, height: 900 })
    await expect(page.locator('#home')).toBeAttached()
    await expect(menu.getByRole('button', { name: /view/ })).toHaveCount(0)
  })

  test('KAYLEE keys are in order, colored k1 to k6', async ({ page }) => {
    await open(page)
    const keys = page.getByTestId('kaylee-key')
    await expect(keys).toHaveText(['K', 'A', 'Y', 'L', 'E', 'E'])
    const colors = ['245, 141, 184', '238, 75, 43', '255, 194, 46', '20, 114, 74', '124, 203, 240', '184, 35, 143']
    for (const [i, color] of colors.entries()) {
      await expect(keys.nth(i)).toHaveCSS('background-color', `rgb(${color})`)
    }
  })

  for (const [i, title] of PROJECTS.entries()) {
    test(`key ${i + 1} opens ${title} by mouse and keyboard`, async ({ page }) => {
      const key = page.getByRole('button', { name: `Open ${title}` })
      const expectProject = () =>
        expect.poll(async () => Math.abs((await position(page)) - (472.5 + i * 55)), { timeout: 8000 }).toBeLessThan(2)
      await open(page)
      await key.click()
      await expectProject()
      await page.evaluate(() => scrollTo(0, 0))
      await expect.poll(() => timeline(page)).toBe(0)
      await key.press('Enter')
      await expectProject()
    })
  }

  test('the folders on the computer screen can be clicked', async ({ page }) => {
    for (const [name, target] of [['Skills', 135], ['Projects', 472.5], ['About', 865]]) {
      await open(page)
      await page.locator('[data-part="glass"]').getByRole('button', { name }).click()
      await expect.poll(async () => Math.abs((await position(page)) - target), { timeout: 8000 }).toBeLessThan(2)
    }
  })

  test('focusing a key never scrolls the stage', async ({ page }) => {
    await open(page)
    const keys = page.getByTestId('kaylee-key')
    for (let i = 0; i < 6; i++) {
      await keys.nth(i).focus()
      expect(await page.getByTestId('viewport').evaluate((el) => [el.scrollTop, el.scrollLeft, scrollY])).toEqual([0, 0, 0])
    }
  })

  test('scrolling to the bottom and back puts every part back exactly', async ({ page }) => {
    const transforms = () =>
      page.locator('[data-camera], [data-part], [data-disk], [data-hero="title"]').evaluateAll((elements) =>
        elements.map((el) => getComputedStyle(el).transform))
    await open(page)
    const before = await transforms()
    expect(new Set(before).size).toBeGreaterThan(8)
    for (const target of [1000, 270, 1000, 0]) {
      await page.evaluate((to) => scrollTo(0, (to / 1000) * (document.documentElement.scrollHeight - innerHeight)), target)
      await expect.poll(async () => Math.abs((await timeline(page)) - target)).toBeLessThan(0.5)
    }
    await expect.poll(() => timeline(page)).toBe(0)
    expect(await transforms()).toEqual(before)
  })

  test('the background never flashes through as the computer hands over to the desktop', async ({ page }) => {
    await open(page, '/?at=400')
    for (let at = 400; at <= 440; at += 2) {
      await page.evaluate((to) => scrollTo(0, (to / 1000) * (document.documentElement.scrollHeight - innerHeight)), at)
      await expect.poll(async () => Math.abs((await timeline(page)) - at)).toBeLessThan(0.05)
      const [computer, desktop] = await page.evaluate(() => [
        getComputedStyle(document.querySelector('[data-camera="move"]')).visibility,
        Number(getComputedStyle(document.querySelector('[data-desktop]')).opacity),
      ])
      if (computer === 'hidden') expect(desktop).toBe(1)
    }
    await expect(page.locator('[data-folder]').filter({ visible: true })).toHaveCount(6)
  })

  test('only one skill caption shows at a time, with its own part', async ({ page }) => {
    for (const [i, at] of [135, 180, 225, 270, 315].entries()) {
      await open(page, `/?at=${at}`)
      await expect.poll(async () => Math.abs((await timeline(page)) - at)).toBeLessThan(1)
      const visible = page.locator('[data-caption]').filter({ visible: true })
      await expect(visible).toHaveCount(1)
      await expect(visible).toContainText(skills[i].title)
    }
  })

  const scrollToPosition = async (page, target) => {
    await page.evaluate((to) => scrollTo(0, (to / 1000) * (document.documentElement.scrollHeight - innerHeight)), target)
    await expect.poll(async () => Math.abs((await timeline(page)) - target), { intervals: [50] }).toBeLessThan(0.001)
  }

  // Baselines are Kaylee's approved look. After an approved change: npx playwright test -g "approved look" -u
  for (const at of [0, 135, 270, 380, 472.5, 747.5, 865, 1000]) {
    test(`position ${at} matches the approved look`, async ({ page }) => {
      await open(page, `/?at=${at}`)
      await scrollToPosition(page, at)
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map((image) => image.decode()))
      })
      await expect(page).toHaveScreenshot(`at-${at}.png`, { maxDiffPixelRatio: 0.01 })
    })
  }

  test('about and contact look the same scrolling down and back up', async ({ page }) => {
    const looks = () =>
      page.locator('[data-about-window], [data-contact], [data-contact-computer], [data-contact-disk]').evaluateAll(
        (elements) => elements.map((el) => {
          const { visibility, transform, clipPath } = getComputedStyle(el)
          return { state: [visibility, el.inert], numbers: `${transform} ${clipPath}`.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [] }
        }))
    const stops = [780, 810, 865, 910, 940, 980]
    await open(page, '/?at=700')
    const down = []
    for (const at of stops) {
      await scrollToPosition(page, at)
      down.push(await looks())
    }
    await scrollToPosition(page, 1000)
    for (const at of stops.toReversed()) {
      await scrollToPosition(page, at)
      const before = down.pop()
      for (const [i, { state, numbers }] of (await looks()).entries()) {
        expect(state, `at ${at}`).toEqual(before[i].state)
        expect(numbers.length).toBe(before[i].numbers.length)
        numbers.forEach((n, k) => expect(Math.abs(n - before[i].numbers[k]), `at ${at}`).toBeLessThan(0.5))
      }
    }
  })

  test('dragging moves an about window with the pointer at any window size, then closing puts it back', async ({ page }) => {
    await open(page, '/?at=865')
    const windows = page.locator('[data-about-window]')
    await expect.poll(async () => Math.abs((await timeline(page)) - 865)).toBeLessThan(0.01)
    // Resized after loading, so the scale is not the one anime.js first measured.
    for (const [width, height] of [[1440, 900], [960, 600]]) {
      await page.setViewportSize({ width, height })
      // Away and back: right after a resize the timeline still reads 865, before it has caught up.
      await scrollToPosition(page, 1000)
      await scrollToPosition(page, 865)
      // Front to back, so a dragged window never covers the next title bar.
      for (const j of [3, 2, 1, 0]) {
        const element = windows.nth(j).locator('[data-drag]')
        const bar = await element.locator('[data-title-bar]').boundingBox()
        const before = await element.boundingBox()
        const [x, y] = [bar.x + bar.width / 2, bar.y + bar.height / 2]
        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x + 100, y + 80, { steps: 5 })
        await page.waitForTimeout(150) // hold still, so letting go does not throw it
        await page.mouse.up()
        await page.waitForTimeout(100)
        const after = await element.boundingBox()
        expect(Math.abs(after.x - before.x - 100)).toBeLessThan(2)
        expect(Math.abs(after.y - before.y - 80)).toBeLessThan(2)
        const layers = await windows.evaluateAll((all) => all.map((el) => Number(el.style.zIndex)))
        expect(layers.indexOf(Math.max(...layers))).toBe(j)
      }
      await scrollToPosition(page, 960)
      await scrollToPosition(page, 865)
      const states = await windows.evaluateAll((all) =>
        all.map((el) => [el.style.zIndex, new DOMMatrix(getComputedStyle(el.firstElementChild).transform).isIdentity]))
      expect(states).toEqual(Array(4).fill(['', true]))
    }
  })

  for (const [i, title] of PROJECTS.entries()) {
    test(`the ${title} window comes out of its own folder, which lights up`, async ({ page }) => {
      const windows = page.locator('[data-project-window]')
      const center = ({ x, y, width, height }) => [x + width / 2, y + height / 2]
      await open(page, `/?at=${437.5 + i * 55}`)
      await scrollToPosition(page, 437.5 + i * 55)
      const folder = center(await page.locator('[data-folder]').nth(i).locator('svg').boundingBox())
      const start = center(await windows.nth(i).boundingBox())
      expect(Math.hypot(folder[0] - start[0], folder[1] - start[1])).toBeLessThan(15)
      await scrollToPosition(page, 472.5 + i * 55)
      await expect(windows.filter({ visible: true })).toHaveCount(i + 1)
      await expect(windows.nth(i).getByRole('heading', { level: 3 })).toHaveText(title)
      await expect(page.locator('[data-folder][aria-current]')).toHaveText(new RegExp(title))
    })
  }

  test('every project window is put away before the about section', async ({ page }) => {
    await open(page, '/?at=747.5')
    await scrollToPosition(page, 790)
    await expect(page.locator('[data-folder][aria-current]')).toHaveCount(0)
    await scrollToPosition(page, 805)
    await expect(page.locator('[data-project-window]').filter({ visible: true })).toHaveCount(0)
  })

  test('clicking a folder scrolls to its project', async ({ page }) => {
    await open(page, '/?at=472.5')
    await expect.poll(async () => Math.abs((await timeline(page)) - 472.5)).toBeLessThan(0.01)
    for (const i of [5, 2, 0]) {
      await page.locator('[data-folder]').nth(i).click()
      await expect.poll(async () => Math.abs((await position(page)) - (472.5 + i * 55)), { timeout: 8000 }).toBeLessThan(2)
    }
  })

  test('project text is never cut off in the scroll version', async ({ page }) => {
    for (const width of [900, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await open(page, '/?at=747.5')
      await page.evaluate(() => document.fonts.ready)
      const sizes = await page.locator('[data-project-window] [data-drag] > div').evaluateAll((all) =>
        all.map((el) => [el.scrollHeight - el.clientHeight, el.offsetWidth, el.offsetHeight]))
      expect(sizes).toEqual([[0, 1100, 586], ...Array(5).fill([0, 1100, 560])])
    }
  })

  test('dragging a project window follows the pointer, keeps the stacking order, and resets on close', async ({ page }) => {
    await open(page, '/?at=747.5')
    const windows = page.locator('[data-project-window]')
    for (const [width, height] of [[1440, 900], [960, 600]]) {
      await page.setViewportSize({ width, height })
      await scrollToPosition(page, 1000)
      await scrollToPosition(page, 747.5)
      const element = windows.nth(5).locator('[data-drag]')
      const bar = await element.locator('[data-title-bar]').boundingBox()
      const before = await element.boundingBox()
      const [x, y] = [bar.x + bar.width / 2, bar.y + bar.height / 2]
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x + 100, y + 80, { steps: 5 })
      await page.waitForTimeout(150) // hold still, so letting go does not throw it
      await page.mouse.up()
      await page.waitForTimeout(100)
      const after = await element.boundingBox()
      expect(Math.abs(after.x - before.x - 100)).toBeLessThan(2)
      expect(Math.abs(after.y - before.y - 80)).toBeLessThan(2)
      expect(await windows.evaluateAll((all) => all.map((el) => el.style.zIndex))).toEqual(Array(6).fill(''))
      await scrollToPosition(page, 1000)
      await scrollToPosition(page, 747.5)
      const reset = await element.boundingBox()
      expect(Math.abs(reset.x - before.x)).toBeLessThan(1)
      expect(Math.abs(reset.y - before.y)).toBeLessThan(1)
    }
  })

  test('the Sidequests demo runs in its window, survives a fast drag, and stops when the window closes', async ({ page }) => {
    await page.route('https://embed.figma.com/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: 'prototype' }))
    await open(page, '/?at=747.5')
    await expect.poll(async () => Math.abs((await timeline(page)) - 747.5)).toBeLessThan(0.01)
    const project = page.locator('[data-project-window]').nth(5)
    await expect(project.locator('iframe')).toHaveCount(0)
    await project.getByRole('button', { name: 'Try it here' }).click()
    await expect(project.frameLocator('iframe').getByText('prototype')).toBeVisible()
    const before = await project.locator('[data-drag]').boundingBox()
    await page.mouse.move(before.x + 300, before.y + 30)
    await page.mouse.down()
    await page.mouse.move(before.x + 340, before.y + 180) // one jump, landing over the demo
    await page.waitForTimeout(150)
    await page.mouse.up()
    expect((await project.locator('[data-drag]').boundingBox()).y - before.y).toBeGreaterThan(100)
    await scrollToPosition(page, 865)
    await expect(project.locator('iframe')).toHaveCount(0)
  })

  test('project pictures wait for the first scroll, and only the top recording downloads and plays', async ({ page }) => {
    const files = []
    page.on('request', (request) => /garmin-|buzzedin-|gt-photography-|trail-tales-/.test(request.url()) && files.push(request.url()))
    await open(page)
    await page.waitForLoadState('networkidle')
    expect(files).toEqual([])
    const videos = page.locator('[data-project-window] video')
    await scrollToPosition(page, 527.5)
    await expect.poll(() => files.length).toBeGreaterThan(0)
    await page.waitForTimeout(700)
    expect(files.filter((url) => url.includes('.mp4'))).toEqual([])
    for (const [at, name] of [[637.5, 'gt-photography-demo'], [692.5, 'trail-tales-demo']]) {
      await scrollToPosition(page, at)
      await expect(videos).toHaveCount(1)
      await expect(videos).toHaveAttribute('src', new RegExp(name))
      await expect.poll(() => videos.evaluate((video) => !video.paused && video.currentTime > 0)).toBe(true)
    }
    await scrollToPosition(page, 865)
    await expect(videos).toHaveCount(0)
  })

  for (const [i, count] of [[1, 3], [2, 3], [3, 2], [4, 3]]) {
    test(`every picture of ${PROJECTS[i]} can be shown`, async ({ page }) => {
      const at = 472.5 + i * 55
      await open(page, `/?at=${at}`)
      await scrollToPosition(page, at)
      const buttons = page.locator('[data-project-window]').nth(i).locator('button[aria-pressed]')
      await expect(buttons).toHaveCount(count)
      for (const button of await buttons.all()) {
        await button.click()
        await expect(button).toHaveAttribute('aria-pressed', 'true')
        await expect.poll(() => button.locator('img').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true)
      }
    })
  }

  test('Beyond the Sky runs in its window, only while it has focus, and stops when the next window covers it', async ({ page }) => {
    const files = []
    page.on('request', (request) => /mgba|beyond-the-sky.*zip|GameBoyPlayer/.test(request.url()) && files.push(request.url()))
    await open(page, '/?at=472.5')
    await scrollToPosition(page, 472.5)
    expect(files).toEqual([])
    const project = page.locator('[data-project-window]').first()
    await project.getByRole('button', { name: 'Click to play' }).click()
    const game = project.getByRole('application')
    await expect(game.locator('canvas[data-game-status="ready"]')).toBeVisible()
    await expect(game).toBeFocused()
    const picture = () => game.locator('canvas').evaluate((canvas) => canvas.toDataURL())
    expect(await game.locator('canvas').evaluate((el) => [el.clientWidth, el.clientHeight])).toEqual([720, 480])
    const first = await picture()
    await expect.poll(async () => (await picture()) !== first).toBe(true)

    await page.keyboard.press('ArrowDown', { delay: 100 })
    await page.waitForTimeout(300)
    expect(Math.abs((await timeline(page)) - 472.5)).toBeLessThan(0.1)

    await project.getByRole('heading', { name: 'Beyond the Sky' }).click()
    await expect(game.getByText('Click to keep playing')).toBeVisible()
    await page.waitForTimeout(100)
    const paused = await picture()
    await page.waitForTimeout(400)
    expect(await picture()).toBe(paused)

    await page.keyboard.press('ArrowDown') // the page has its keys back
    await expectRestAt(page, 527.5)
    await expect(game).toHaveCount(0)
  })

  for (const [width, height] of [[1000, 600], [1440, 900], [1920, 1080], [2560, 1440]]) {
    test(`the running game exactly fills its screen in a ${width} x ${height} window`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await open(page, '/?at=472.5')
      await expect.poll(async () => Math.abs((await timeline(page)) - 472.5)).toBeLessThan(0.1)
      await page.getByRole('button', { name: 'Click to play' }).click()
      const canvas = page.locator('canvas[data-game-status="ready"]')
      await expect(canvas).toBeVisible()
      const fits = async () => {
        const [game, screen] = [await canvas.boundingBox(), await page.getByRole('application').boundingBox()]
        for (const side of ['x', 'y', 'width', 'height']) expect(Math.abs(game[side] - screen[side]), side).toBeLessThan(1)
      }
      await fits()
      await page.setViewportSize({ width: width - 60, height: height - 30 }) // resized while playing
      await page.waitForTimeout(300)
      await fits()
    })
  }

  test('a window that closes mid-drag can be dragged again', async ({ page }) => {
    await open(page, '/?at=865')
    await expect.poll(async () => Math.abs((await timeline(page)) - 865)).toBeLessThan(0.01)
    const element = page.locator('[data-about-window] [data-drag]').first()
    const bar = await element.locator('[data-title-bar]').boundingBox()
    const drag = async () => {
      await page.mouse.move(bar.x + 400, bar.y + 30)
      await page.mouse.down()
      await page.mouse.move(bar.x + 460, bar.y + 90, { steps: 5 })
      await page.waitForTimeout(100)
    }
    await drag()
    await scrollToPosition(page, 960)
    await page.mouse.up()
    await scrollToPosition(page, 865)
    const before = await element.boundingBox()
    await drag()
    await page.mouse.up()
    expect((await element.boundingBox()).x - before.x).toBeGreaterThan(50)
  })

  const openContact = async (page) => {
    await open(page, '/?at=1000')
    await expect.poll(() => timeline(page)).toBe(1000)
    const screen = page.locator('[data-contact-screen]')
    const power = page.getByRole('button', { name: 'Power button' })
    const shows = async (channel) => {
      await expect(screen).toHaveAttribute('data-contact-screen', channel)
      await expect.poll(() => screen.evaluate((el) => el.getAnimations().length)).toBe(0)
    }
    return { screen, power, shows }
  }
  const expectContactLinks = async (screen) => {
    for (const name of ['Email', 'GitHub', 'LinkedIn']) {
      await expect(screen.getByRole('link', { name })).toBeInViewport({ ratio: 1 })
    }
  }

  test('the power button goes contact, off, Flappy Duck, off, contact', async ({ page }) => {
    const requests = []
    page.on('request', (request) => requests.push(request.url()))
    const { screen, power, shows } = await openContact(page)
    await expectContactLinks(screen)
    expect(requests.filter((url) => /Flappy|\/duck|\/sky/.test(url))).toEqual([])
    await power.click()
    await shows('off')
    await expect(screen).toBeHidden()
    await expect(power).toHaveAttribute('aria-pressed', 'false')
    await power.click()
    await shows('game')
    await expect(screen.getByRole('application')).toBeInViewport({ ratio: 0.99 })
    await expect(screen.getByRole('link')).toHaveCount(0)
    await power.click()
    await shows('off')
    await expect(screen.getByRole('application')).toHaveCount(0)
    await power.click()
    await shows('contact')
    await expectContactLinks(screen)
  })

  test('contact links turn into their address on hover, and nothing else moves', async ({ page }) => {
    const { screen } = await openContact(page)
    const links = screen.getByRole('link')
    const corners = () => links.evaluateAll((all) => all.map((el) => [el.getBoundingClientRect().x, el.getBoundingClientRect().y]))
    const before = await corners()
    expect(new Set(before.map(([, y]) => y)).size).toBe(1) // one line
    for (const [name, address] of [
      ['Email', 'kayleehenry162@gmail.com'],
      ['GitHub', 'github.com/kaylee162'],
      ['LinkedIn', 'linkedin.com/in/kaylee162'],
    ]) {
      const link = screen.getByRole('link', { name })
      expect(await link.innerText()).toBe(name)
      await link.hover()
      expect(await link.innerText()).toBe(address)
      expect(await corners()).toEqual(before)
      const text = await link.getByText(address, { exact: true }).evaluate((el) => {
        const range = document.createRange()
        range.selectNodeContents(el)
        return [range.getBoundingClientRect().width, el.closest('li').getBoundingClientRect().width]
      })
      expect(text[0]).toBeLessThan(text[1])
      await expect(link).toBeInViewport({ ratio: 1 })
    }
  })

  test('the power button asks to be pressed until it has been', async ({ page }) => {
    const { power, shows } = await openContact(page)
    const animation = () => power.evaluate((el) => getComputedStyle(el).animationName)
    expect(await animation()).not.toBe('none')
    await power.click()
    await shows('off')
    await page.mouse.move(0, 0)
    expect(await animation()).toBe('none')
  })

  test('pressing the power button twice quickly counts once', async ({ page }) => {
    const { power, shows } = await openContact(page)
    await power.dblclick()
    await shows('off')
    await page.waitForTimeout(700)
    await shows('off')
  })

  test('Flappy Duck fills the TV and plays from the keyboard without scrolling the page', async ({ page }) => {
    const { screen, power, shows } = await openContact(page)
    await power.press('Enter')
    await shows('off')
    await power.press('Enter')
    await shows('game')
    const game = screen.getByRole('application')
    await expect(game).toBeFocused()
    const [outer, inner] = [await screen.boundingBox(), await game.boundingBox()]
    for (const side of ['x', 'y', 'width', 'height']) expect(Math.abs(outer[side] - inner[side])).toBeLessThan(1)
    const hint = game.getByText('Press Space or click to fly')
    await expect(hint).toHaveCSS('color', 'rgb(35, 25, 66)') // not the contact screen's white, on a white card
    await page.keyboard.press('Space')
    await expect(hint).toHaveCount(0)
    await expect(game.getByRole('heading', { name: 'Game over' })).toBeVisible()
    await game.getByRole('button', { name: 'Restart' }).click()
    await expect(hint).toBeVisible()
    await game.click({ position: { x: 700, y: 60 } })
    await expect(hint).toHaveCount(0)
    expect(await timeline(page)).toBe(1000)
  })

  test('scrolling away turns the TV back to the contact screen', async ({ page }) => {
    const { screen, power, shows } = await openContact(page)
    const leaveAndReturn = async () => {
      await scrollToPosition(page, 865)
      await scrollToPosition(page, 1000)
      await shows('contact')
      await expectContactLinks(screen)
    }
    await power.click()
    await shows('off')
    await leaveAndReturn()
    await power.click()
    await shows('off')
    await power.click()
    await shows('game')
    await leaveAndReturn()
  })

  /** Whether the focused element is inside the window and nothing covers its middle. */
  const focusIsShowing = (page) =>
    page.evaluate(() => {
      const element = document.activeElement
      const { x, y, width, height } = element.getBoundingClientRect()
      return element.contains(document.elementFromPoint(x + width / 2, y + height / 2))
    })

  for (const at of [0, 60, 270, 400, 472.5, 747.5, 780, 865, 940, 1000]) {
    test(`Tab never lands on anything out of sight, starting at ${at}`, async ({ page }) => {
      await open(page, `/?at=${at}`)
      await expect.poll(async () => Math.abs((await timeline(page)) - at)).toBeLessThan(0.1)
      await page.evaluate(() => {
        document.querySelector('main').tabIndex = -1
        document.querySelector('main').focus({ preventScroll: true })
      })
      let stops = 0
      for (; stops < 70; stops++) {
        await page.keyboard.press('Tab')
        if (await page.evaluate(() => !document.activeElement.closest('main'))) break
        await expect.poll(() => focusIsShowing(page), { message: `stop ${stops}` }).toBe(true)
        expect(await page.getByTestId('viewport').evaluate((el) => [el.scrollTop, el.scrollLeft])).toEqual([0, 0])
      }
      expect(stops).toBeGreaterThan(0)
      expect(stops).toBeLessThan(70)
    })
  }

  test('the skip link is first and leads to the first project', async ({ page }) => {
    await open(page)
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to projects' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect.poll(async () => Math.abs((await timeline(page)) - 472.5), { timeout: 8000 }).toBeLessThan(2)
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Click to play Beyond the Sky' })).toBeFocused()
  })

  for (const [name, setUp] of [
    ['reduced motion', (page) => page.emulateMedia({ reducedMotion: 'reduce' })],
    ['a phone', (page) => page.setViewportSize({ width: 375, height: 740 })],
  ]) {
    test(`${name} gets the simple version and never downloads the scroll code`, async ({ page }) => {
      const scripts = []
      page.on('request', (request) => request.resourceType() === 'script' && scripts.push(request.url()))
      await setUp(page)
      await page.goto('/')
      await expect(page.locator('#home')).toBeVisible()
      await page.waitForLoadState('networkidle')
      expect(scripts.filter((url) => /ScrollStory/.test(url))).toEqual([])
    })
  }
})

for (const version of ['simple', 'scroll']) {
  test(`no console errors in the ${version} version during a full scroll down and up`, async ({ page }) => {
    const errors = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    page.on('pageerror', (error) => errors.push(error.message))
    if (version === 'simple') await chooseSimple(page)
    await page.goto('/')
    await page.locator(version === 'simple' ? '#contact' : '[data-testid=viewport]').waitFor()
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y <= height; y += 600) await page.evaluate((top) => scrollTo(0, top), y)
    for (let y = height; y >= 0; y -= 600) await page.evaluate((top) => scrollTo(0, top), y)
    expect(errors).toEqual([])
  })
}
