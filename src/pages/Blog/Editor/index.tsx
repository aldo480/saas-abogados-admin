import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RichTextEditor from "./components/RichTextEditor";
//import type { BlogPost } from "../../../services/api";
import { api } from "../../../services/api";
import styles from "./index.module.css";

export default function BlogEditor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    url: "",
    title: "",
    content: "",
  });

  const [errors, setErrors] = useState({
    url: "",
    title: "",
    content: "",
  });

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Convertir a formato de URL amigable (slug)
    value = value
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    setFormData({ ...formData, url: value });
    setErrors({ ...errors, url: "" });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, title: e.target.value });
    setErrors({ ...errors, title: "" });
  };

  const handleContentChange = (html: string) => {
    setFormData({ ...formData, content: html });
    setErrors({ ...errors, content: "" });
  };

  const validateForm = (): boolean => {
    const newErrors = {
      url: "",
      title: "",
      content: "",
    };

    if (!formData.url.trim()) {
      newErrors.url = "La URL es obligatoria";
    }

    if (!formData.title.trim()) {
      newErrors.title = "El título es obligatorio";
    }

    if (!formData.content.trim() || formData.content === "<p></p>") {
      newErrors.content = "El contenido es obligatorio";
    }

    setErrors(newErrors);
    return !newErrors.url && !newErrors.title && !newErrors.content;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // TODO: Aquí integrarás la llamada a la API para guardar en la base de datos
    // console.log("Datos a guardar:", formData);
    try {
      await api.createBlogPost("/blog/create", formData);
    } catch (error) {
      console.error("error al crear blog", error);
    }

    navigate("/dashboard/blog");
  };

  const handleCancel = () => {
    if (formData.title || formData.content || formData.url) {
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
            <label htmlFor="url" className={styles.label}>
              URL del artículo <span className={styles.required}>*</span>
            </label>
            <div className={styles.urlInputWrapper}>
              <span className={styles.urlPrefix}>tu-sitio.com/blog/</span>
              <input
                type="text"
                id="url"
                value={formData.url}
                onChange={handleUrlChange}
                className={`${styles.input} ${styles.urlInput} ${
                  errors.url ? styles.inputError : ""
                }`}
                placeholder="introduccion-derecho-laboral-mexico"
              />
            </div>
            <p className={styles.hint}>
              La URL se genera automáticamente sin espacios, acentos ni
              caracteres especiales
            </p>
            {errors.url && (
              <span className={styles.errorMessage}>{errors.url}</span>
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
