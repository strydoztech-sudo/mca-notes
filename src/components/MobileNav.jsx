import styles from './MobileNav.module.css'

const TABS = [
  { id: 'units',     icon: '⊞', label: 'Units'    },
  { id: 'topics',    icon: '≡',  label: 'Topics'   },
  { id: 'subtopics', icon: '◎',  label: 'Subtopic' },
  { id: 'content',   icon: '✦',  label: 'Content'  },
]

export default function MobileNav({ mobileTab, onTabChange, activeUnit }) {
  return (
    <nav className={styles.nav} style={{ '--unit-color': activeUnit.color }}>
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`${styles.tab} ${mobileTab === tab.id ? styles.active : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className={styles.icon}>{tab.icon}</span>
          <span className={styles.label}>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
