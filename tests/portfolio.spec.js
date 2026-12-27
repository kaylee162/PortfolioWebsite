import { test, expect } from '@playwright/test'

const PROJECTS = ['Beyond the Sky', 'Garmin Analyzer', 'BuzzedIn', 'GT Photography', 'Trail Tales', 'Sidequests']

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)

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

test('no console errors during a full scroll down and up', async ({ page }) => {
  const errors = []
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= height; y += 600) await page.evaluate((top) => scrollTo(0, top), y)
  for (let y = height; y >= 0; y -= 600) await page.evaluate((top) => scrollTo(0, top), y)
  expect(errors).toEqual([])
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
