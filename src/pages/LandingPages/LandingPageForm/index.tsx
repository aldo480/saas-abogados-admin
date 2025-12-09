import { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { DynamicForm } from "../../../components/DynamicFormComponents/DynamicForm";
import { useLandingPages } from "../hooks/useLandingPages";
import type {
  LandingPageTemplate,
  LandingPage,
} from "../../../types/LandingPage/LandingPage.model";
import type { FormValue } from "../../../components/DynamicFormComponents/types";
import styles from "./styles.module.scss";

export default function LandingPageForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get("templateId");

  const {
    loading,
    error,
    createLandingPage,
    updateLandingPage,
    getLandingPageById,
    getTemplateById,
  } = useLandingPages();

  const [template, setTemplate] = useState<LandingPageTemplate | null>(null);
  const [landingPage, setLandingPage] = useState<LandingPage | null>(null);
  const [slug, setSlug] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  const isEditMode = !!id;

  // Cargar datos iniciales
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoadingData(true);

        if (isEditMode && id) {
          // Modo edición: cargar landing page existente
          const lp = await getLandingPageById(id);
          setLandingPage(lp);
          setSlug(lp.slug);
          setIsPublished(lp.isPublished);

          // El template viene en el join del backend
          if (lp.template) {
            setTemplate(lp.template);
          } else {
            setFormError("No se pudo cargar el template de la landing page");
          }
        } else if (templateId) {
          // Modo creación: cargar template seleccionado por ID
          const tmpl = await getTemplateById(templateId);
          setTemplate(tmpl);
        } else {
          setFormError("No se especificó un template");
        }
      } catch (err: any) {
        setFormError(err.message || "Error al cargar los datos");
      } finally {
        setIsLoadingData(false);
      }
    };

    loadData();
  }, [id, templateId, isEditMode]);

  const handleSubmit = async (formData: Record<string, FormValue>) => {
    try {
      setFormError(null);

      // Validar slug
      if (!slug.trim()) {
        setFormError("El slug es obligatorio");
        return;
      }

      // Validar formato de slug (kebab-case)
      const slugRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
      if (!slugRegex.test(slug)) {
        setFormError(
          "El slug debe estar en formato kebab-case (ej: mi-landing-page)"
        );
        return;
      }

      if (isEditMode && landingPage) {
        // Actualizar landing page existente
        await updateLandingPage(landingPage.id, {
          slug,
          content: formData,
          isPublished,
        });
        alert("Landing page actualizada exitosamente");
        navigate("/dashboard/landing-pages");
      } else if (template) {
        // Crear nueva landing page
        await createLandingPage({
          templateId: template.id,
          slug,
          content: formData,
          isPublished,
        });
        alert("Landing page creada exitosamente");
        navigate("/dashboard/landing-pages");
      }
    } catch (err: any) {
      setFormError(err.response?.data?.message || "Error al guardar");
    }
  };

  const handleCancel = () => {
    navigate("/dashboard/landing-pages");
  };

  if (isLoadingData) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Cargando...</div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          {formError || "No se pudo cargar el template"}
        </div>
        <button className={styles.backButton} onClick={handleCancel}>
          ← Volver
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            {isEditMode ? "Editar Landing Page" : "Crear Landing Page"}
          </h1>
          <p className={styles.subtitle}>Template: {template.name}</p>
        </div>
      </div>

      <div className={styles.content}>
        {formError && <div className={styles.errorMessage}>{formError}</div>}
        {error && <div className={styles.errorMessage}>{error}</div>}

        {/* Configuración básica */}
        <div className={styles.basicConfig}>
          <div className={styles.formGroup}>
            <label htmlFor="slug" className={styles.label}>
              Slug <span className={styles.required}>*</span>
            </label>
            <div className={styles.slugWrapper}>
              <span className={styles.slugPrefix}>/</span>
              <input
                id="slug"
                type="text"
                className={styles.slugInput}
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase())}
                placeholder="mi-landing-page"
              />
            </div>
            <p className={styles.hint}>
              URL única para tu landing page. Solo letras minúsculas, números y
              guiones.
            </p>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
              />
              <span>Publicar inmediatamente</span>
            </label>
            <p className={styles.hint}>
              {isPublished
                ? "Tu landing page será visible públicamente"
                : "Se guardará como borrador"}
            </p>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* Formulario dinámico */}
        <div className={styles.dynamicFormWrapper}>
          <h2 className={styles.sectionTitle}>Contenido de la Landing Page</h2>
          <DynamicForm
            schema={template.schema}
            initialValues={landingPage?.content}
            onSubmit={handleSubmit}
            hideSubmitButton={true}
          />
        </div>

        {/* Botones de acción */}
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={handleCancel}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="dynamic-form"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading
              ? "Guardando..."
              : isEditMode
              ? "Actualizar"
              : "Crear Landing Page"}
          </button>
        </div>
      </div>
    </div>
  );
}
