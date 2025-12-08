import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Services.module.scss";
import { svg } from "../../hooks/useSvg";
import type { Service } from "../../types/Service/Service.model";
import { api } from "../../services/api";

export default function Services() {
  const navigate = useNavigate();
  const icon = svg();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await api.services.getAll();
      console.log("fetchServices response", response.data);

      setServices(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching services:", err);
      setError("Error al cargar los servicios");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este servicio?")) {
      return;
    }

    try {
      await api.services.delete(id);
      setServices(services.filter((service) => service.id !== id));
    } catch (err) {
      console.error("Error deleting service:", err);
      alert("Error al eliminar el servicio");
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/dashboard/services/edit/${id}`);
  };

  const handleCreate = () => {
    navigate("/dashboard/services/create");
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <p>Cargando servicios...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Servicios</h1>
          <p className={styles.subtitle}>
            Administra los servicios que ofreces en tu sitio web
          </p>
        </div>
        <button className={styles.primaryButton} onClick={handleCreate}>
          <icon.add className={styles.buttonIcon} />
          Nuevo Servicio
        </button>
      </header>

      {error && (
        <div
          style={{
            color: "var(--color-error)",
            marginBottom: "var(--spacing-lg)",
          }}
        >
          {error}
        </div>
      )}

      <div className={styles.content}>
        {services.length === 0 ? (
          <div className={styles.emptyState}>
            <icon.balanza className={styles.emptyIcon} />
            <h2>No hay servicios</h2>
            <p>
              Comienza creando tu primer servicio para mostrar en tu sitio web
            </p>
            <button className={styles.primaryButton} onClick={handleCreate}>
              <icon.add />
              Crear primer servicio
            </button>
          </div>
        ) : (
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <div className={styles.serviceHeader}>
                  <div
                    className={styles.serviceIcon}
                    dangerouslySetInnerHTML={{ __html: service.svg }}
                  />
                  <div className={styles.serviceInfo}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceDescription}>
                      {service.description}
                    </p>
                    {service.cta && (
                      <p className={styles.serviceCta}>CTA: "{service.cta}"</p>
                    )}
                  </div>
                </div>
                <div className={styles.serviceActions}>
                  <button
                    className={styles.editButton}
                    onClick={() => handleEdit(service.id)}
                  >
                    Editar
                  </button>
                  <button
                    className={styles.deleteButton}
                    onClick={() => handleDelete(service.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
