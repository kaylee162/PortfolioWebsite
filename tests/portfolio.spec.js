import { test, expect } from '@playwright/test'

const PROJECTS = ['Beyond the Sky', 'Garmin Analyzer', 'BuzzedIn', 'GT Photography', 'Trail Tales', 'Sidequests']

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
    await expect(links).toHaveCount(10)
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
    const colors = ['238, 75, 43', '255, 194, 46', '245, 141, 184', '20, 114, 74', '124, 203, 240', '132, 71, 201']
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
    for (const [at, title] of [[135, 'screen'], [180, 'keyboard'], [225, 'tube'], [270, 'board'], [315, 'disks']]) {
      await open(page, `/?at=${at}`)
      await expect.poll(async () => Math.abs((await timeline(page)) - at)).toBeLessThan(1)
      const visible = page.locator('[data-caption]').filter({ visible: true })
      await expect(visible).toHaveCount(1)
      await expect(visible).toContainText(title)
    }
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
