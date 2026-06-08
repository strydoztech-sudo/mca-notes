import styles from './ContentPanel.module.css'

export default function ContentPanel({ content, unitColor }) {
  if (!content) {
    return (
      <div className={styles.panel}>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>◈</div>
          <p>Select a topic to view content</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.headerLabel}>Content</span>
      </div>
      <div className={styles.body}>
        <div className={styles.card} style={{ borderTopColor: unitColor }}>
          <h2 className={styles.heading} style={{ color: unitColor }}>
            {content.heading}
          </h2>
          {content.definition && (
            <p className={styles.definition}>
              <span className={styles.defLabel}>Definition: </span>
              {content.definition}
            </p>
          )}
          <ul className={styles.points}>
            {content.points.map((point, i) => (
              <li key={i} className={styles.point}>
                <span className={styles.bullet} style={{ background: unitColor }} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
