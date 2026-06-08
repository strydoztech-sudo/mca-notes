import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>⬡</span>
          <span className={styles.logoText}>MCA Notes</span>
        </div>
        <div className={styles.divider} />
        <span className={styles.subject}>Full Stack Web Development</span>
        <span className={styles.code}>MC25203</span>
      </div>
      <div className={styles.right}>
        <span className={styles.badge}>ACEW</span>
        <span className={styles.sem}>Sem III</span>
      </div>
    </header>
  )
}
