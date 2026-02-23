import styles from './Contact.module.css'

const contactLinks = [
  {
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
    icon: '✉',
  },
  {
    label: 'GitHub',
    value: 'github.com/yourusername',
    href: 'https://github.com/yourusername',
    icon: '⌥',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/yourusername',
    href: 'https://linkedin.com/in/yourusername',
    icon: '🔗',
  },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <h2 className={styles.heading}>Contact</h2>
      <p className={styles.sub}>Let's work together or just say hi</p>
      <div className={styles.cards}>
        {contactLinks.map(({ label, value, href, icon }) => (
          <a key={label} href={href} className={styles.card} target="_blank" rel="noopener noreferrer">
            <span className={styles.icon}>{icon}</span>
            <div>
              <div className={styles.label}>{label}</div>
              <div className={styles.value}>{value}</div>
            </div>
          </a>
        ))}
      </div>
      <p className={styles.footer}>
        &copy; {new Date().getFullYear()} Your Name. Built with React + Vite.
      </p>
    </section>
  )
}
