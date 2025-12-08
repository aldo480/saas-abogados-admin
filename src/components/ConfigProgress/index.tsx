import { useNavigate } from "react-router-dom";
import { usePermissions } from "../../context/PermissionContext";
import "./styles.scss";

/**
 * Componente que muestra el progreso de configuración
 * Útil para mostrar en la página de WebConfig
 */
export function ConfigProgress() {
  const navigate = useNavigate();
  const { checklist, isConfigComplete, completionPercentage } = usePermissions();

  return (
    <div className="config-progress">
      <div className="config-progress__header">
        <h3 className="config-progress__title">Configuración del sitio</h3>
        {isConfigComplete ? (
          <span className="config-progress__badge config-progress__badge--success">
            Completo
          </span>
        ) : (
          <span className="config-progress__badge config-progress__badge--warning">
            En progreso
          </span>
        )}
      </div>

      <div className="config-progress__bar-container">
        <div className="config-progress__bar-info">
          <span className="config-progress__bar-label">Progreso general</span>
          <span className="config-progress__bar-percentage">
            {completionPercentage}%
          </span>
        </div>
        <div className="config-progress__bar">
          <div
            className="config-progress__bar-fill"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      <div className="config-progress__list">
        {checklist.map((item) => (
          <div
            key={item.id}
            className={`config-progress__item ${
              item.completed ? "config-progress__item--completed" : ""
            }`}
            onClick={() => !item.completed && navigate(item.action)}
            style={{ cursor: item.completed ? "default" : "pointer" }}
          >
            <div
              className={`config-progress__icon ${
                item.completed
                  ? "config-progress__icon--completed"
                  : "config-progress__icon--pending"
              }`}
            >
              {item.completed ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 4L6 11L3 8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" />
                </svg>
              )}
            </div>
            <div className="config-progress__content">
              <div className="config-progress__item-header">
                <span className="config-progress__item-title">{item.title}</span>
                {item.required && !item.completed && (
                  <span className="config-progress__item-badge">Requerido</span>
                )}
              </div>
              <p className="config-progress__item-description">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {isConfigComplete && (
        <div className="config-progress__success">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>¡Tu sitio está completamente configurado!</span>
        </div>
      )}
    </div>
  );
}
