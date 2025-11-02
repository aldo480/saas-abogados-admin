import styles from './Appointments.module.css';

export default function Appointments() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Citas</h1>
          <p className={styles.subtitle}>
            Gestiona las reuniones y consultas con tus clientes
          </p>
        </div>
        <button className={styles.primaryButton}>
          <span className={styles.buttonIcon}>➕</span>
          Nueva Cita
        </button>
      </header>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📅</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Citas de Hoy</p>
            <p className={styles.statValue}>0</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>⏰</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Pendientes</p>
            <p className={styles.statValue}>0</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>✅</div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Completadas</p>
            <p className={styles.statValue}>0</p>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📅</div>
          <h2>No tienes citas programadas</h2>
          <p>Agenda tu primera reunión con un cliente</p>
          <button className={styles.secondaryButton}>Agendar primera cita</button>
        </div>
      </div>
    </div>
  );
}
