import { useNavigate } from "react-router-dom";
import { usePermissions } from "../../context/PermissionContext";
import "./styles.scss";

export function GuideBanner() {
  const navigate = useNavigate();
  const {
    checklist,
    isConfigComplete,
    completionPercentage,
    showGuideBanner,
    setShowGuideBanner,
    getMissingRequirements,
  } = usePermissions();

  console.log("GuideBanner - showGuideBanner:", showGuideBanner);
  console.log("GuideBanner - isConfigComplete:", isConfigComplete);
  console.log("GuideBanner - completionPercentage:", completionPercentage);

  if (!showGuideBanner || isConfigComplete) {
    return null;
  }

  const missingItems = getMissingRequirements();
  const nextAction = missingItems[0];

  const handleClose = () => {
    setShowGuideBanner(false);
  };

  const handleAction = () => {
    if (nextAction?.action) {
      navigate(nextAction.action);
      // No ocultamos el banner, se ocultará automáticamente cuando isConfigComplete sea true
    }
  };

  return (
    <div className="guide-banner">
      <div className="guide-banner__content">
        <div className="guide-banner__icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="guide-banner__body">
          <div className="guide-banner__header">
            <h3 className="guide-banner__title">
              Completa la configuración de tu sitio web
            </h3>
            <button
              className="guide-banner__close"
              onClick={handleClose}
              aria-label="Cerrar banner"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 6l8 8m0-8l-8 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <p className="guide-banner__description">
            Te faltan {missingItems.length} paso{missingItems.length !== 1 ? "s" : ""} para
            activar todas las funcionalidades de tu panel de administración.
          </p>

          <div className="guide-banner__progress">
            <div className="guide-banner__progress-info">
              <span className="guide-banner__progress-label">Progreso</span>
              <span className="guide-banner__progress-percentage">
                {completionPercentage}%
              </span>
            </div>
            <div className="guide-banner__progress-bar">
              <div
                className="guide-banner__progress-fill"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          <div className="guide-banner__checklist">
            {checklist.map((item) => (
              <div
                key={item.id}
                className={`guide-banner__checklist-item ${
                  item.completed ? "guide-banner__checklist-item--completed" : ""
                }`}
              >
                <div
                  className={`guide-banner__checklist-icon ${
                    item.completed
                      ? "guide-banner__checklist-icon--completed"
                      : "guide-banner__checklist-icon--pending"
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
                      <circle
                        cx="8"
                        cy="8"
                        r="7"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  )}
                </div>
                <div className="guide-banner__checklist-content">
                  <span className="guide-banner__checklist-title">
                    {item.title}
                  </span>
                  {!item.completed && item.required && (
                    <span className="guide-banner__checklist-badge">
                      Requerido
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="guide-banner__actions">
            <button
              className="guide-banner__button guide-banner__button--primary"
              onClick={handleAction}
            >
              {nextAction?.title || "Configurar ahora"}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="guide-banner__button guide-banner__button--secondary"
              onClick={handleClose}
            >
              Recordar después
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
