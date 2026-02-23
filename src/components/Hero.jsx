import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.avatar}>
        <span className={styles.avatarInitial}>Y</span>
      </div>
      <h1 className={styles.name}>Your Name</h1>
      <p className={styles.tagline}>
        Full-Stack Developer &amp; Open Source Enthusiast
      </p>
      <p className={styles.bio}>
        I build fast, accessible, and beautiful web experiences.
        Passionate about clean code and solving real problems.
      </p>
      <div className={styles.cta}>
        <a href="#projects" className={styles.btnPrimary}>View My Work</a>
        <a href="#contact" className={styles.btnSecondary}>Get In Touch</a>
      </div>
    </section>
  )
}
