import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLandingPages } from "../hooks/useLandingPages";
import styles from "./styles.module.scss";

export default function TemplateGallery() {
  const navigate = useNavigate();
  const { templates, loading, error, fetchTemplates } = useLandingPages();

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleSelectTemplate = (templateId: string) => {
    navigate(`/dashboard/landing-pages/create?templateId=${templateId}`);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Cargando templates...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Elige un Template</h1>
          <p className={styles.subtitle}>
            Selecciona un template para crear tu landing page
          </p>
        </div>
        <button
          className={styles.backButton}
          onClick={() => navigate("/dashboard/landing-pages")}
        >
          ← Volver
        </button>
      </div>

      {templates.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📄</div>
          <h2>No hay templates disponibles</h2>
          <p>Actualmente no hay templates de landing pages disponibles.</p>
        </div>
      ) : (
        <div className={styles.templatesGrid}>
          {templates.map((template) => (
            <div
              key={template.id}
              className={styles.templateCard}
              onClick={() => handleSelectTemplate(template.id)}
            >
              {template.thumbnail && (
                <div className={styles.templateThumbnail}>
                  <img src={template.thumbnail} alt={template.name} />
                </div>
              )}

              <div className={styles.templateInfo}>
                <h3 className={styles.templateName}>{template.name}</h3>
                {template.description && (
                  <p className={styles.templateDescription}>
                    {template.description}
                  </p>
                )}
                <div className={styles.templateFields}>
                  {template.schema.fields.length} campos
                </div>
              </div>

              <button className={styles.selectButton}>
                Usar este template →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
