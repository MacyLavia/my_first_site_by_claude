import styles from './Projects.module.css'

const projects = [
  {
    title: 'Project Alpha',
    description: 'A full-stack web app built with React and Node.js. Features real-time updates and a responsive dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    demo: '#',
    source: '#',
  },
  {
    title: 'Project Beta',
    description: 'CLI tool that automates repetitive development tasks, saving hours of manual work per week.',
    tags: ['Python', 'CLI', 'Automation'],
    demo: null,
    source: '#',
  },
  {
    title: 'Project Gamma',
    description: 'Open-source component library with accessible, customizable UI primitives for React projects.',
    tags: ['React', 'TypeScript', 'CSS Modules'],
    demo: '#',
    source: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <h2 className={styles.heading}>Projects</h2>
      <p className={styles.sub}>Things I've built</p>
      <div className={styles.grid}>
        {projects.map(({ title, description, tags, demo, source }) => (
          <article key={title} className={styles.card}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.desc}>{description}</p>
            <div className={styles.tags}>
              {tags.map((t) => (
                <span key={t} className={styles.tag}>{t}</span>
              ))}
            </div>
            <div className={styles.links}>
              {demo && <a href={demo} className={styles.linkBtn}>Live Demo</a>}
              {source && <a href={source} className={styles.linkBtn}>Source</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
