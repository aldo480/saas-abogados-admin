import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./ServiceForm.module.scss";
import type { CreateServiceDTO } from "../../types/Service/Service.model";
import { api } from "../../services/api";

export default function ServiceForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;

  const [formData, setFormData] = useState<CreateServiceDTO>({
    title: "",
    description: "",
    svg: "",
    cta: "Más información",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [fetchingService, setFetchingService] = useState(false);

  useEffect(() => {
    if (isEditing && id) {
      fetchService(id);
    }
  }, [id, isEditing]);

  const fetchService = async (serviceId: string) => {
    try {
      setFetchingService(true);
      const response = await api.services.getById(serviceId);
      setFormData({
        title: response.data.title,
        description: response.data.description,
        svg: response.data.svg,
        cta: response.data.cta,
      });
    } catch (err) {
      console.error("Error fetching service:", err);
      alert("Error al cargar el servicio");
      navigate("/dashboard/services");
    } finally {
      setFetchingService(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "El título es requerido";
    }

    if (!formData.description.trim()) {
      newErrors.description = "La descripción es requerida";
    }

    if (!formData.svg.trim()) {
      newErrors.svg = "El código SVG es requerido";
    } else if (!formData.svg.includes("<svg")) {
      newErrors.svg = "Debe ser un código SVG válido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      if (isEditing && id) {
        await api.services.update(id, formData);
      } else {
        await api.services.create(formData);
      }

      navigate("/dashboard/services");
    } catch (err: any) {
      console.error("Error saving service:", err);
      alert(
        err.response?.data?.error ||
          `Error al ${isEditing ? "actualizar" : "crear"} el servicio`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCancel = () => {
    navigate("/dashboard/services");
  };

  if (fetchingService) {
    return (
      <div className={styles.container}>
        <p>Cargando servicio...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <button className={styles.backButton} onClick={handleCancel}>
            ← Volver
          </button>
          <h1 className={styles.title}>
            {isEditing ? "Editar Servicio" : "Nuevo Servicio"}
          </h1>
          <p className={styles.subtitle}>
            {isEditing
              ? "Actualiza la información del servicio"
              : "Completa el formulario para crear un nuevo servicio"}
          </p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={handleCancel}
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="service-form"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? "Guardando..." : isEditing ? "Actualizar" : "Crear"}
          </button>
        </div>
      </header>

      <form id="service-form" className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formSection}>
          <div className={styles.formGroup}>
            <label htmlFor="title" className={styles.label}>
              Título <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className={`${styles.input} ${
                errors.title ? styles.inputError : ""
              }`}
              value={formData.title}
              onChange={handleChange}
              placeholder="Ej: Derecho Civil"
            />
            {errors.title && (
              <span className={styles.errorMessage}>{errors.title}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description" className={styles.label}>
              Descripción <span className={styles.required}>*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className={`${styles.textarea} ${
                errors.description ? styles.inputError : ""
              }`}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe brevemente este servicio"
            />
            {errors.description && (
              <span className={styles.errorMessage}>{errors.description}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="svg" className={styles.label}>
              Código SVG <span className={styles.required}>*</span>
            </label>
            <textarea
              id="svg"
              name="svg"
              className={`${styles.textarea} ${
                errors.svg ? styles.inputError : ""
              }`}
              value={formData.svg}
              onChange={handleChange}
              placeholder='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">...</svg>'
            />
            {errors.svg && (
              <span className={styles.errorMessage}>{errors.svg}</span>
            )}
            <span className={styles.hint}>
              Pega aquí el código SVG completo del ícono del servicio
            </span>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="cta" className={styles.label}>
              Call to Action (CTA)
            </label>
            <input
              type="text"
              id="cta"
              name="cta"
              className={styles.input}
              value={formData.cta}
              onChange={handleChange}
              placeholder="Ej: Más información, Consultar ahora"
            />
            <span className={styles.hint}>
              Texto del botón de acción (por defecto: "Más información")
            </span>
          </div>
        </div>

        <div className={styles.previewSection}>
          <h2 className={styles.previewTitle}>Vista Previa</h2>
          {formData.title || formData.description || formData.svg ? (
            <div className={styles.servicePreview}>
              {formData.svg && (
                <div
                  className={styles.previewIcon}
                  dangerouslySetInnerHTML={{ __html: formData.svg }}
                />
              )}
              <div className={styles.previewContent}>
                {formData.title && (
                  <h3 className={styles.previewServiceTitle}>
                    {formData.title}
                  </h3>
                )}
                {formData.description && (
                  <p className={styles.previewDescription}>
                    {formData.description}
                  </p>
                )}
                {formData.cta && (
                  <p className={styles.previewCta}>CTA: "{formData.cta}"</p>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.emptyPreview}>
              Completa el formulario para ver la vista previa
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
