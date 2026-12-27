import { lazy, Suspense, useState } from 'react'
import { HalftoneDefs } from './components/HalftoneDefs'
import MenuBar from './components/MenuBar/MenuBar'
import { ANCHORS } from './lib/choreography'
import { goToSection } from './lib/goToSection'
import { scrollToProgress } from './lib/scrollToProgress'
import { useStoryMode } from './lib/useStoryMode'
import StaticStory from './simple/StaticStory'

// Phones and reduced motion never download this, or anime.js.
const ScrollStory = lazy(() => import('./story/ScrollStory'))

export default function App() {
  const { mode, canChoose, toggleSimple } = useStoryMode()
  const [section, setSection] = useState('home')

  const goTo = (id) => (mode === 'scroll' ? scrollToProgress(ANCHORS[id]) : goToSection(id))

  return (
    <>
      <a
        href="#projects"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault()
          goTo('projects')
          // The next Tab should reach the first project, not the menu.
          document.getElementById('projects')?.focus({ preventScroll: true })
        }}
      >
        Skip to projects
      </a>
      <HalftoneDefs />
      <MenuBar
        active={section}
        onNavigate={goTo}
        viewToggle={canChoose && { label: mode === 'scroll' ? 'Simple view' : 'Full view', onClick: toggleSimple }}
      />
      {/* Each version opens at the section the other one was showing. */}
      {mode === 'scroll' ? (
        <Suspense fallback={<div className="h-[1700vh]" />}>
          <ScrollStory initialSection={section} onSectionChange={setSection} onNavigate={goTo} />
        </Suspense>
      ) : (
        <StaticStory initialSection={section} onSectionChange={setSection} onOpenProject={goTo} />
      )}
    </>
  )
}
