import styles from './ConnectionError.module.css';

interface ConnectionErrorProps {
  onRetry: () => void;
  isRetrying?: boolean;
}

export default function ConnectionError({ onRetry, isRetrying = false }: ConnectionErrorProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.icon}>
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 className={styles.title}>No se pudo conectar con el servidor</h1>

        <p className={styles.message}>
          Verifica tu conexión a internet o intenta nuevamente en unos momentos.
        </p>

        <button
          className={styles.retryButton}
          onClick={onRetry}
          disabled={isRetrying}
        >
          {isRetrying ? (
            <>
              <span className={styles.spinner}></span>
              Reintentando...
            </>
          ) : (
            <>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Reintentar conexión
            </>
          )}
        </button>
      </div>
    </div>
  );
}
