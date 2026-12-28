# Kaylee Henry's portfolio

[![Kaylee Henry's name above a chunky yellow retro computer](public/og-image.png)](https://portfolio-website-delta-snowy-48.vercel.app)

**Live site:** [portfolio-website-delta-snowy-48.vercel.app](https://portfolio-website-delta-snowy-48.vercel.app)

A portfolio told by a retro computer. As you scroll, it comes apart to show my skills, snaps back together, and pulls you through its screen onto a desktop where each project opens from its own folder.

Press a letter of KAYLEE on the keyboard to jump straight to a project, or drag the windows around by their title bars. There's a hidden game too. Try the power button at the end.

## How it works

- **Scrolling drives everything.** One [anime.js](https://animejs.com) timeline, exactly 1000 units long, follows the scrollbar. Scrolling back up plays it all in reverse.
- **Each scroll goes to the next stop.** The scene glides to the next skill, project, or section and rests there. The scrollbar and menu still go anywhere.
- **Projects open in place.** Each window shows real screenshots, a short recording, or a demo. *Beyond the Sky* runs in the page on [mGBA](https://mgba.io) compiled to WebAssembly. Recordings wait until their window is on top, and the game until someone clicks to play.
- **The 3D is plain CSS.** The computer is made of regular page elements, not canvas or WebGL, so the text stays sharp, clickable, and readable by screen readers.
- **There are two versions with the same content.** Larger screens get the scroll story. Phones, small windows, and anyone who prefers reduced motion get a normal scrolling page that never downloads the animation code. On larger screens, a "Simple view" button in the menu bar switches between them.

## Built with

React 18, Vite 8, anime.js 5, CSS Modules, Tailwind CSS 3, mGBA (WebAssembly), and Playwright for tests. Deployed on Vercel from `main`.

## Run it locally

You need Node 20.19 or newer in the 20 line, or 22.12 and up.

```bash
git clone https://github.com/kaylee162/PortfolioWebsite.git
cd PortfolioWebsite
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server. Add `?at=472` to the address to jump to a scroll position, 0 to 1000 |
| `npm run build` | Builds for production |
| `npm run preview` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs the Playwright tests. Run `npx playwright install chromium` once first |
| `npm run check:content` | Fails if any placeholder text is left in `src/data` |

The tests include screenshot comparisons made on a Mac, so those ones need a Mac to run.

## Where things are

```
src/
  data/         all the words: projects, skills, about, links
  lib/          scroll timing (choreography.js) and shared helpers
  components/   pieces both versions use: menu bar, windows, icons, artwork
  story/        the scroll version
  simple/       the simple version
  games/        the hidden Flappy Duck game and the Game Boy player
  styles/       colors, fonts, and base styles
tests/          Playwright tests and their reference screenshots
scripts/        the placeholder check
```

To add or reorder projects, edit `src/data/projects.js`. Their screenshots and recordings are listed in `src/data/galleries.js`. Colors and letters follow the order.

## Contact

Kaylee Henry, Computational Media at Georgia Tech

- Email: kayleehenry162@gmail.com
- GitHub: [kaylee162](https://github.com/kaylee162)
- LinkedIn: [kaylee162](https://www.linkedin.com/in/kaylee162/)
