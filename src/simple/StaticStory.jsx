import { useEffect, useRef } from 'react'
import { Halftone } from '../components/HalftoneDefs'
import { OffTheClock, OnCampus } from '../components/AboutCards'
import ContactLinks from '../components/ContactLinks'
import Disk from '../components/icons/Disk'
import PowerIcon from '../components/icons/PowerIcon'
import Photo from '../components/Photo'
import Window from '../components/Window/Window'
import { about } from '../data/about'
import { contact } from '../data/links'
import { COLORS, projects } from '../data/projects'
import { skills } from '../data/skills'
import { goToSection } from '../lib/goToSection'
import Keyboard from './Keyboard'
import { partArt } from './partArt'
import { FlatComputer } from './PartDrawings'
import ProjectWindow from './ProjectWindow'
import styles from './StaticStory.module.css'
import { useActiveSection } from './useActiveSection'

const SECTIONS = ['home', 'skills', 'projects', 'about', 'contact']

function Hero({ onOpenProject }) {
  return (
    <section id="home" tabIndex={-1} className={`${styles.section} ${styles.hero}`}>
      <Halftone color="pink" fade />
      <h1 className={styles.name}>
        <span>Kaylee</span> <span>Henry</span>
      </h1>
      <p className={styles.noteLeft}>Equal parts engineer and artist, building software that&apos;s fun to use.</p>
      <div className={styles.computer}>
        <FlatComputer className="mx-auto block w-[88%]" />
        <Keyboard onOpenProject={onOpenProject} />
      </div>
      <p className={styles.noteRight}>Press a key to jump to a project.</p>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" tabIndex={-1} className={`${styles.section} ${styles.skills}`}>
      <h2 className="sr-only">Skills</h2>
      {skills.map((skill) => {
        const Art = partArt[skill.part]
        return (
          <div key={skill.part} className={styles.skill}>
            <Art className={styles.skillArt} />
            <div>
              <h3>{skill.title}</h3>
              <p>{skill.body}</p>
            </div>
          </div>
        )
      })}
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" tabIndex={-1} className={`${styles.section} ${styles.projects}`}>
      <Halftone color="cobalt" />
      <h2 className="sr-only">Projects</h2>
      {projects.map((project, i) => (
        <ProjectWindow key={project.id} project={project} index={i} />
      ))}
    </section>
  )
}

function About() {
  return (
    <section id="about" tabIndex={-1} className={`${styles.section} ${styles.about}`}>
      <Halftone color="cobalt" />
      <Window title={about.heading} color={COLORS[1]} className={styles.aboutWindow}>
        <div className={styles.aboutBody}>
          <h2>{about.heading}</h2>
          <dl>
            {about.specs.map((spec) => (
              <div key={spec.label} className={styles.spec}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Window>
      <Window title={about.photo.title} color={{ bg: 'var(--pink)', text: 'var(--ink)' }} className={styles.photoWindow}>
        <Photo className="block w-full" />
      </Window>
      <Window title={about.offTheClock.title} color={COLORS[4]} className={styles.photoWindow}>
        <OffTheClock />
      </Window>
      <Window title={about.onCampus.title} color={COLORS[2]} className={styles.photoWindow}>
        <OnCampus />
      </Window>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" tabIndex={-1} className={`${styles.section} ${styles.contact}`}>
      <div className={styles.shell}>
        <div className={styles.bezel}>
          <div className={styles.screen}>
            <Halftone color="cobalt" />
            <h2>{contact.heading}</h2>
            <p>{contact.body}</p>
            <ContactLinks className={styles.contactLinks} />
          </div>
        </div>
        <div className={styles.controls} aria-hidden="true">
          <span className={styles.power}>
            <PowerIcon width="36" height="36" />
          </span>
          <span className={styles.led} />
          <div className={styles.drive}>
            <div className={styles.slot} />
            <div className={styles.ejected}>
              <Disk color="var(--orange)" label="hi!" className={styles.disk} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The normal scrolling version: phones, reduced motion, and Simple view. */
export default function StaticStory({ initialSection, onSectionChange, onOpenProject }) {
  const startRef = useRef(initialSection)

  useEffect(() => {
    if (startRef.current !== 'home') goToSection(startRef.current, 'instant')
  }, [])

  useActiveSection(SECTIONS, onSectionChange)

  return (
    <main className={styles.story}>
      <Hero onOpenProject={onOpenProject} />
      <Skills />
      <Projects />
      <About />
      <Contact />
    </main>
  )
}
