import styles from './MetricCard.module.css';

export default function MetricCard({ label, value, color, icon, sub }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.value} style={{ color }}>
        {value}
      </div>
      {sub && <div className={styles.sub}>{sub}</div>}
      <div className={styles.accent} style={{ background: color }} />
    </div>
  );
}
