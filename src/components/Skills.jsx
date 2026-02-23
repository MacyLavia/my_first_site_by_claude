import styles from './Skills.module.css'

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'HTML / CSS', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Python', 'REST APIs', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Tools & Others',
    skills: ['Git', 'Docker', 'Linux', 'CI/CD', 'Figma'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <h2 className={styles.heading}>Skills</h2>
      <p className={styles.sub}>Technologies I work with</p>
      <div className={styles.groups}>
        {skillGroups.map(({ category, skills }) => (
          <div key={category} className={styles.group}>
            <h3 className={styles.category}>{category}</h3>
            <div className={styles.tags}>
              {skills.map((skill) => (
                <span key={skill} className={styles.tag}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
