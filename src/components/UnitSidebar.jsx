import styles from './UnitSidebar.module.css'

export default function UnitSidebar({ units, activeUnit, onSelect }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.headerLabel}>Syllabus</span>
      </div>
      <div className={styles.list}>
        {units.map((unit) => (
          <button
            key={unit.id}
            className={`${styles.unitBtn} ${activeUnit.id === unit.id ? styles.active : ''}`}
            onClick={() => onSelect(unit)}
            style={activeUnit.id === unit.id ? { background: unit.color, borderColor: unit.color } : {}}
          >
            <span className={styles.unitLabel}>{unit.unit}</span>
            <span className={styles.unitSub}>{unit.subtitle}</span>
          </button>
        ))}
      </div>
    </aside>
  )
}
