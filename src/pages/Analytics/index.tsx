import styles from './Analytics.module.scss';
import { svg } from '../../hooks/useSvg';

export default function Analytics() {
  const icon = svg();
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Analíticas</h1>
          <p className={styles.subtitle}>
            Monitorea el rendimiento de tu sitio web y toma decisiones informadas
          </p>
        </div>
        <div className={styles.dateSelector}>
          <button className={styles.dateButton}>Últimos 7 días</button>
          <button className={styles.dateButton}>Últimos 30 días</button>
          <button className={styles.dateButton}>Este año</button>
        </div>
      </header>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricIcon}><icon.client /></span>
            <span className={styles.metricLabel}>Visitantes</span>
          </div>
          <p className={styles.metricValue}>0</p>
          <p className={styles.metricChange}>--</p>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricIcon}><icon.pagina /></span>
            <span className={styles.metricLabel}>Vistas de página</span>
          </div>
          <p className={styles.metricValue}>0</p>
          <p className={styles.metricChange}>--</p>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricIcon}><icon.reloj2 /></span>
            <span className={styles.metricLabel}>Tiempo promedio</span>
          </div>
          <p className={styles.metricValue}>0:00</p>
          <p className={styles.metricChange}>--</p>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricIcon}><icon.consulta /></span>
            <span className={styles.metricLabel}>Consultas</span>
          </div>
          <p className={styles.metricValue}>0</p>
          <p className={styles.metricChange}>--</p>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Visitas en el tiempo</h3>
          <div className={styles.chartPlaceholder}>
            <p className={styles.placeholderText}>Gráfico en desarrollo</p>
            <p className={styles.placeholderSubtext}>
              Aquí verás las visitas a tu sitio web a lo largo del tiempo
            </p>
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Páginas más visitadas</h3>
          <div className={styles.chartPlaceholder}>
            <p className={styles.placeholderText}>Gráfico en desarrollo</p>
            <p className={styles.placeholderSubtext}>
              Aquí verás qué páginas de tu sitio reciben más visitas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
