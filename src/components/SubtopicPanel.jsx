import styles from './SubtopicPanel.module.css'

export default function SubtopicPanel({ subtopics, activeSubtopic, onSelect, unitColor }) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.headerLabel}>Subtitle</span>
      </div>
      <div className={styles.list}>
        {subtopics.map((sub) => (
          <button
            key={sub.id}
            className={`${styles.subBtn} ${activeSubtopic?.id === sub.id ? styles.active : ''}`}
            onClick={() => onSelect(sub)}
            style={activeSubtopic?.id === sub.id ? {
              background: unitColor,
              borderColor: unitColor,
              color: '#fff'
            } : {}}
          >
            {sub.subtitle}
          </button>
        ))}
      </div>
    </div>
  )
}
