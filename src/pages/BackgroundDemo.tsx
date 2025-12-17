import { useState } from 'react';
import styles from './BackgroundDemo.module.scss';

type BackgroundType =
  | 'gradiente-vivo'
  | 'grid-futurista'
  | 'particulas-inteligentes'
  | 'ondas-energeticas'
  | 'parallax-profundo';

export default function BackgroundDemo() {
  const [selectedBg, setSelectedBg] = useState<BackgroundType>('gradiente-vivo');

  const backgrounds: { id: BackgroundType; name: string; description: string }[] = [
    {
      id: 'gradiente-vivo',
      name: 'Gradiente Vivo',
      description: 'Minimalismo dominante con gradientes animados'
    },
    {
      id: 'grid-futurista',
      name: 'Grid Futurista',
      description: 'Orden geométrico con profundidad'
    },
    {
      id: 'particulas-inteligentes',
      name: 'Partículas Inteligentes',
      description: 'Sistema activo con movimiento direccional'
    },
    {
      id: 'ondas-energeticas',
      name: 'Ondas Energéticas',
      description: 'Poder silencioso con pulsos expansivos'
    },
    {
      id: 'parallax-profundo',
      name: 'Parallax Profundo',
      description: 'Dimensión y jerarquía con capas independientes'
    }
  ];

  return (
    <div className={`${styles.demo} ${styles[selectedBg]}`}>
      {/* Elementos adicionales según el diseño */}
      {selectedBg === 'gradiente-vivo' && (
        <div className="gradiente-vivo-glow"></div>
      )}

      {selectedBg === 'grid-futurista' && (
        <>
          <div className="grid-futurista-highlight"></div>
          <div className="grid-futurista-depth"></div>
        </>
      )}

      {selectedBg === 'particulas-inteligentes' && (
        <>
          <div className="particulas-inteligentes-node"></div>
          <div className="particulas-inteligentes-node-secondary"></div>
        </>
      )}

      {selectedBg === 'ondas-energeticas' && (
        <>
          <div className="ondas-energeticas-core"></div>
          <div className="ondas-energeticas-lines"></div>
        </>
      )}

      {selectedBg === 'parallax-profundo' && (
        <>
          <div className="parallax-profundo-near"></div>
          <div className="parallax-profundo-vignette"></div>
          <div className="parallax-profundo-particles"></div>
        </>
      )}

      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Arsenal de Fondos Tecnológicos</h1>
          <p className={styles.subtitle}>
            5 diseños profesionales para proyectos de alto impacto
          </p>
        </div>

        <div className={styles.controls}>
          {backgrounds.map((bg) => (
            <button
              key={bg.id}
              className={`${styles.bgButton} ${selectedBg === bg.id ? styles.active : ''}`}
              onClick={() => setSelectedBg(bg.id)}
            >
              <span className={styles.bgName}>{bg.name}</span>
              <span className={styles.bgDesc}>{bg.description}</span>
            </button>
          ))}
        </div>

        <div className={styles.info}>
          <div className={styles.infoCard}>
            <h3>Actual: {backgrounds.find(b => b.id === selectedBg)?.name}</h3>
            <p>{backgrounds.find(b => b.id === selectedBg)?.description}</p>
            <div className={styles.code}>
              <code>
                @include bg.{selectedBg.replace(/-/g, '-')}();
              </code>
            </div>
          </div>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>⚡️</div>
            <h4>CSS Puro</h4>
            <p>Sin JavaScript. Máximo rendimiento.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🎨</div>
            <h4>Parametrizable</h4>
            <p>Colores y velocidad personalizables.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📱</div>
            <h4>Responsive</h4>
            <p>Optimizado para todos los dispositivos.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
