import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RichTextEditor from "./components/RichTextEditor";
import { api } from "../../../services/api";
import styles from "./index.module.css";

export default function BlogEditor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    slug: "",
    title: "",
    description: "",
    content: "",
    displayDate: "",
    ctaText: "Leer más",
  });

  const [errors, setErrors] = useState({
    slug: "",
    title: "",
    description: "",
    content: "",
  });

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Convertir a formato de URL amigable (slug)
    value = value
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    setFormData({ ...formData, slug: value });
    setErrors({ ...errors, slug: "" });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, title: e.target.value });
    setErrors({ ...errors, title: "" });
  };

  const handleContentChange = (content: string) => {
    setFormData({ ...formData, content });
    setErrors({ ...errors, content: "" });
  };

  const validateForm = (): boolean => {
    const newErrors = {
      slug: "",
      title: "",
      description: "",
      content: "",
    };

    if (!formData.slug.trim()) {
      newErrors.slug = "El slug es obligatorio";
    }

    if (!formData.title.trim()) {
      newErrors.title = "El título es obligatorio";
    }

    if (formData.title.length > 200) {
      newErrors.title = "El título no puede superar los 200 caracteres";
    }

    if (!formData.description.trim()) {
      newErrors.description = "La descripción es obligatoria";
    }

    if (formData.description.length > 500) {
      newErrors.description = "La descripción no puede superar los 500 caracteres";
    }

    if (!formData.content || formData.content.trim() === "") {
      newErrors.content = "El contenido es obligatorio";
    }

    setErrors(newErrors);
    return !newErrors.slug && !newErrors.title && !newErrors.description && !newErrors.content;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await api.blog.upsert(formData);
    } catch (error) {
      console.error("error al crear blog", error);
    }

    navigate("/dashboard/blog");
  };

  const handleCancel = () => {
    if (formData.title || formData.content || formData.slug) {
      const confirmCancel = window.confirm(
        "¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados."
      );
      if (!confirmCancel) return;
    }
    navigate("/dashboard/blog");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <button onClick={handleCancel} className={styles.backButton}>
            ← Volver
          </button>
          <h1 className={styles.title}>Nuevo Artículo</h1>
          <p className={styles.subtitle}>
            Completa la información de tu artículo
          </p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            onClick={handleCancel}
            className={styles.cancelButton}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className={styles.saveButton}
          >
            Publicar Artículo
          </button>
        </div>
      </header>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formSection}>
          <div className={styles.formGroup}>
            <label htmlFor="title" className={styles.label}>
              Título del artículo <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={handleTitleChange}
              className={`${styles.input} ${
                errors.title ? styles.inputError : ""
              }`}
              placeholder="Ej: Introducción al Derecho Laboral en México"
            />
            {errors.title && (
              <span className={styles.errorMessage}>{errors.title}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="slug" className={styles.label}>
              URL del artículo <span className={styles.required}>*</span>
            </label>
            <div className={styles.urlInputWrapper}>
              <span className={styles.urlPrefix}>tu-sitio.com/blog/</span>
              <input
                type="text"
                id="slug"
                value={formData.slug}
                onChange={handleSlugChange}
                className={`${styles.input} ${styles.urlInput} ${
                  errors.slug ? styles.inputError : ""
                }`}
                placeholder="introduccion-derecho-laboral-mexico"
              />
            </div>
            <p className={styles.hint}>
              La URL se genera automáticamente sin espacios, acentos ni
              caracteres especiales
            </p>
            {errors.slug && (
              <span className={styles.errorMessage}>{errors.slug}</span>
            )}
          </div>
        </div>

        <div className={styles.formSection}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Contenido del artículo <span className={styles.required}>*</span>
            </label>
            <RichTextEditor
              content={formData.content}
              onChange={handleContentChange}
            />
            {errors.content && (
              <span className={styles.errorMessage}>{errors.content}</span>
            )}
          </div>
        </div>

        <div className={styles.formFooter}>
          <button
            type="button"
            onClick={handleCancel}
            className={styles.cancelButtonFooter}
          >
            Cancelar
          </button>
          <button type="submit" className={styles.saveButtonFooter}>
            Publicar Artículo
          </button>
        </div>
      </form>
    </div>
  );
}
