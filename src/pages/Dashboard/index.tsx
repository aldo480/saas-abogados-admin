import { useAuth } from '../../context/AuthContext';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>
            Bienvenido, {user?.name?.split(' ')[0] || 'Usuario'}
          </h1>
          <p className={styles.subtitle}>
            Aquí tienes un resumen de tu actividad y próximas tareas
          </p>
        </div>
      </header>

      <div className={styles.quickStats}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📝</div>
          <div className={styles.statContent}>
            <p className={styles.statValue}>0</p>
            <p className={styles.statLabel}>Artículos publicados</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📅</div>
          <div className={styles.statContent}>
            <p className={styles.statValue}>0</p>
            <p className={styles.statLabel}>Citas esta semana</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statContent}>
            <p className={styles.statValue}>0</p>
            <p className={styles.statLabel}>Visitantes del mes</p>
          </div>
        </div>
      </div>

      <div className={styles.sectionsGrid}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Próximas citas</h2>
          <div className={styles.emptySection}>
            <p>No tienes citas programadas</p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Artículos recientes</h2>
          <div className={styles.emptySection}>
            <p>No has publicado artículos aún</p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Acciones rápidas</h2>
          <div className={styles.quickActions}>
            <button className={styles.actionButton}>
              <span className={styles.actionIcon}>✍️</span>
              <span>Escribir artículo</span>
            </button>
            <button className={styles.actionButton}>
              <span className={styles.actionIcon}>📅</span>
              <span>Agendar cita</span>
            </button>
            <button className={styles.actionButton}>
              <span className={styles.actionIcon}>📊</span>
              <span>Ver analíticas</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
