import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLandingPages } from "./hooks/useLandingPages";
import styles from "./LandingPages.module.scss";

export default function LandingPages() {
  const navigate = useNavigate();
  const {
    myLandingPages,
    loading,
    error,
    fetchMyLandingPages,
    deleteLandingPage,
  } = useLandingPages();

  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    fetchMyLandingPages();
  }, []);

  const handleCreate = () => {
    navigate("/dashboard/landing-pages/templates");
  };

  const handleEdit = (id: string) => {
    navigate(`/dashboard/landing-pages/edit/${id}`);
  };

  const handleDelete = async (id: string) => {
    if (deleteConfirm === id) {
      try {
        await deleteLandingPage(id);
        setDeleteConfirm(null);
      } catch (err) {
        console.error("Error al eliminar:", err);
      }
    } else {
      setDeleteConfirm(id);
    }
  };

  const handlePreview = (landingPage: any) => {
    // La ruta pública necesita subdomain + slug
    // Como estamos en el admin, no tenemos acceso directo al subdomain aquí
    // El usuario deberá ver su landing page en su sitio web público
    if (landingPage.websiteConfig?.subdomain) {
      const subdomain = landingPage.websiteConfig.subdomain;
      const previewUrl = `https://${subdomain}.tudominio.com/${landingPage.slug}`;
      window.open(previewUrl, "_blank");
    } else {
      alert(
        "No se puede previsualizar. Asegúrate de tener configurado tu subdominio en 'Mi Web'."
      );
    }
  };

  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  if (loading && myLandingPages.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Cargando landing pages...</div>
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
          <h1 className={styles.title}>Mis Landing Pages</h1>
          <p className={styles.subtitle}>
            Gestiona tus landing pages personalizadas
          </p>
        </div>
        <button className={styles.createButton} onClick={handleCreate}>
          <span className={styles.buttonIcon}>+</span> Crear Landing Page
        </button>
      </div>

      {myLandingPages.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📄</div>
          <h2>No tienes landing pages</h2>
          <p>Crea tu primera landing page seleccionando un template</p>
          <button className={styles.emptyButton} onClick={handleCreate}>
            Crear mi primera Landing Page
          </button>
        </div>
      ) : (
        <div className={styles.content}>
          <div className={styles.landingPagesGrid}>
            {myLandingPages.map((lp) => (
              <div key={lp.id} className={styles.landingCard}>
                <div className={styles.landingHeader}>
                  <div>
                    <h3 className={styles.landingTitle}>
                      {lp.template?.name || "Landing Page"}
                    </h3>
                    <p className={styles.landingSlug}>/{lp.slug}</p>
                  </div>
                  <div
                    className={`${styles.statusBadge} ${
                      lp.isPublished ? styles.published : styles.draft
                    }`}
                  >
                    {lp.isPublished ? "Publicada" : "Borrador"}
                  </div>
                </div>

                <div className={styles.landingMeta}>
                  <span>
                    Creada:{" "}
                    {new Date(lp.createdAt).toLocaleDateString("es-ES")}
                  </span>
                  {lp.updatedAt !== lp.createdAt && (
                    <span>
                      Actualizada:{" "}
                      {new Date(lp.updatedAt).toLocaleDateString("es-ES")}
                    </span>
                  )}
                </div>

                <div className={styles.landingActions}>
                  <button
                    className={styles.editButton}
                    onClick={() => handleEdit(lp.id)}
                  >
                    ✏️ Editar
                  </button>

                  {lp.isPublished && (
                    <button
                      className={styles.previewButton}
                      onClick={() => handlePreview(lp)}
                    >
                      👁️ Ver
                    </button>
                  )}

                  {deleteConfirm === lp.id ? (
                    <>
                      <button
                        className={styles.confirmDeleteButton}
                        onClick={() => handleDelete(lp.id)}
                        disabled={loading}
                      >
                        Confirmar
                      </button>
                      <button
                        className={styles.cancelButton}
                        onClick={cancelDelete}
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <button
                      className={styles.deleteButton}
                      onClick={() => handleDelete(lp.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
