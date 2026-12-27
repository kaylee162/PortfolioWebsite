import { skills } from '../data/skills'
import styles from './SkillCaptions.module.css'

export default function SkillCaptions() {
  return (
    <section>
      <h2 className="sr-only">Skills</h2>
      {skills.map((skill) => (
        <div key={skill.part} data-caption className={styles.caption}>
          <h3>{skill.title}</h3>
          <p>{skill.body}</p>
        </div>
      ))}
    </section>
  )
}
