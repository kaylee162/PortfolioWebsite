import { HalftoneDefs } from './components/HalftoneDefs'
import MenuBar from './components/MenuBar/MenuBar'
import { goToSection } from './lib/goToSection'
import StaticStory from './simple/StaticStory'
import { useActiveSection } from './simple/useActiveSection'

const SECTIONS = ['home', 'skills', 'projects', 'about', 'contact']

export default function App() {
  const active = useActiveSection(SECTIONS)

  return (
    <>
      <a href="#projects" className="skip-link">
        Skip to projects
      </a>
      <HalftoneDefs />
      <MenuBar active={active} onNavigate={goToSection} />
      <StaticStory onOpenProject={goToSection} />
    </>
  )
}
