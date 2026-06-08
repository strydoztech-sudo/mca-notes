import styles from './TopicPanel.module.css'

export default function TopicPanel({ allTopics, activeTopic, onTopicSelect, unitColor }) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.headerLabel}>Title</span>
      </div>
      <div className={styles.list}>
        {allTopics.map((topic) => (
          <button
            key={topic.id}
            className={`${styles.topicBtn} ${activeTopic?.id === topic.id ? styles.active : ''}`}
            onClick={() => onTopicSelect(topic)}
            style={activeTopic?.id === topic.id ? {
              borderColor: unitColor,
              color: unitColor,
              background: `${unitColor}12`
            } : {}}
          >
            {topic.title}
          </button>
        ))}
      </div>
    </div>
  )
}
