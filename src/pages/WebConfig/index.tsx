import { useWebConfig } from "./hooks/useWebConfig";
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import styles from "./WebConfig.module.scss";
import FormIA from "../../components/FormIA";
import { useFormIA } from "../../components/FormIA/hooks/useFormIA";
const WebConfigPage = () => {
  const {
    config,
    loading,
    error,
    success,
    subdomainAvailable,
    checkingSubdomain,
    handleInputChange,
    handlePermissionChange,
    handlePublishToggle,
    handleSubmit,
    getWebUrl,
    originalSubdomain,
    handlePhoneInputChange,
    phoneValid,
    phoneTouched,
    handlePhoneBlur
  } = useWebConfig();
  const {
    formData,
    setFormData,
    handleServicioNombreChange,
    handleServicioDescripcionChange,
    handleBeneficioChange,
    handleLeyUniversalChange,
    agregarServicio,
    eliminarServicio,
    handleSubmit2,
    toggleFormularioVisible,
    defaultIndustries,
    necesidadesLabels,
    formularioVisible,
    servicioActual
    } = useFormIA();
  console.log("config WebConfigPage", config);
  console.log("originalSubdomain", originalSubdomain);

  // Asegurar que permissions siempre tenga un valor por defecto
  const permissions = config.permissions || {
    enableWhatsapp: true,
    enableEmail: false,
    enableAppointments: false,
    enableConsultations: false,
  };

  return (
    <div className={styles.webConfigContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Configuración de tu Web</h1>
        <p className={styles.subtitle}>
          Crea y personaliza tu página web gratuita para que tus clientes puedan
          contactarte
        </p>
      </div>

      <div className={styles.mainContent}>
        {/* Panel de configuración a la izquierda */}
        <div className={styles.configPanel}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Información del subdominio */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Información de tu Web</h2>

              <div className={styles.formGroup}>
                <label htmlFor="subdomain" className={styles.label}>
                  Subdominio de tu web *
                </label>
                <p className={styles.helpText}>
                  Elige un nombre único para tu web. Tus clientes podrán
                  encontrarte en:{" "}
                  <strong>{config.subdomain || "tu-nombre"}.app5pro.com</strong>
                </p>
                <div className={styles.inputWithStatus}>
                  <input
                    type="text"
                    id="subdomain"
                    name="subdomain"
                    value={config.subdomain}
                    onChange={handleInputChange}
                    placeholder="juan-perez"
                    className={styles.input}
                    required
                  />
                  {checkingSubdomain && (
                    <span className={styles.statusIndicator}>
                      Verificando...
                    </span>
                  )}
                  {!checkingSubdomain && subdomainAvailable === true && (
                    <span
                      className={`${styles.statusIndicator} ${styles.available}`}
                    >
                      ✓{" "}
                      {config.subdomain === originalSubdomain &&
                      originalSubdomain
                        ? "Tu subdominio actual"
                        : "Disponible"}
                    </span>
                  )}
                  {!checkingSubdomain && subdomainAvailable === false && (
                    <span
                      className={`${styles.statusIndicator} ${styles.unavailable}`}
                    >
                      ✗ No disponible
                    </span>
                  )}
                </div>
                {originalSubdomain &&
                  config.subdomain !== originalSubdomain && (
                    <p className={styles.infoText}>
                      ⚠️ Cambiar tu subdominio puede afectar enlaces compartidos
                      previamente
                    </p>
                  )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="whatsapp" className={styles.label}>
                  WhatsApp
                </label>
                <p className={styles.helpText}>
                  Número de WhatsApp donde tus clientes podrán contactarte
                  (formato internacional: +34612345678)
                </p>
                
                <div className={`${styles.phoneInputContainer} ${
                  phoneTouched && config.whatsapp 
                    ? phoneValid 
                      ? styles.inputValid 
                      : styles.inputInvalid 
                    : ''
                }`}>
                  <PhoneInput
                    placeholder="Ingresa tu número"
                    value={config.whatsapp || ""}
                    onChange={handlePhoneInputChange}
                    onBlur={handlePhoneBlur}
                    defaultCountry="MX"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email de contacto
                </label>
                <p className={styles.helpText}>
                  Email donde recibirás las consultas de tus clientes
                </p>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={config.email || ""}
                  onChange={handleInputChange}
                  placeholder="tu-email@ejemplo.com"
                  className={styles.input}
                />
              </div>
            </div>

            {/* Permisos de contacto */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Métodos de Contacto</h2>
              <p className={styles.sectionDescription}>
                Selecciona cómo quieres que tus clientes puedan contactarte a
                través de tu web
              </p>

              <div className={styles.permissionsGrid}>
                <div className={styles.permissionCard}>
                  <div className={styles.permissionHeader}>
                    <div className={styles.permissionInfo}>
                      <h3 className={styles.permissionTitle}>WhatsApp</h3>
                      <p className={styles.permissionDescription}>
                        Permite que tus clientes te escriban directamente por
                        WhatsApp
                      </p>
                    </div>
                    <label className={styles.toggle}>
                      <input
                        type="checkbox"
                        checked={permissions.enableWhatsapp}
                        onChange={() =>
                          handlePermissionChange("enableWhatsapp")
                        }
                      />
                      <span className={styles.toggleSlider}></span>
                    </label>
                  </div>
                </div>

                <div className={styles.permissionCard}>
                  <div className={styles.permissionHeader}>
                    <div className={styles.permissionInfo}>
                      <h3 className={styles.permissionTitle}>Email</h3>
                      <p className={styles.permissionDescription}>
                        Permite que tus clientes te contacten por correo
                        electrónico (próximamente)
                      </p>
                    </div>
                    <label className={styles.toggle}>
                      <input
                        type="checkbox"
                        checked={permissions.enableEmail}
                        onChange={() => handlePermissionChange("enableEmail")}
                        disabled
                      />
                      <span className={styles.toggleSlider}></span>
                    </label>
                  </div>
                </div>

                <div className={styles.permissionCard}>
                  <div className={styles.permissionHeader}>
                    <div className={styles.permissionInfo}>
                      <h3 className={styles.permissionTitle}>
                        Solicitud de Citas
                      </h3>
                      <p className={styles.permissionDescription}>
                        Permite que tus clientes soliciten citas online
                        (próximamente)
                      </p>
                    </div>
                    <label className={styles.toggle}>
                      <input
                        type="checkbox"
                        checked={permissions.enableAppointments}
                        onChange={() =>
                          handlePermissionChange("enableAppointments")
                        }
                        disabled
                      />
                      <span className={styles.toggleSlider}></span>
                    </label>
                  </div>
                </div>

                <div className={styles.permissionCard}>
                  <div className={styles.permissionHeader}>
                    <div className={styles.permissionInfo}>
                      <h3 className={styles.permissionTitle}>
                        Consultas Online
                      </h3>
                      <p className={styles.permissionDescription}>
                        Permite consultas virtuales con tus clientes
                        (próximamente)
                      </p>
                    </div>
                    <label className={styles.toggle}>
                      <input
                        type="checkbox"
                        checked={permissions.enableConsultations}
                        onChange={() =>
                          handlePermissionChange("enableConsultations")
                        }
                        disabled
                      />
                      <span className={styles.toggleSlider}></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Mensajes de error y éxito */}
            {error && <div className={styles.errorMessage}>{error}</div>}

            {success && <div className={styles.successMessage}>{success}</div>}

            {/* Botón de guardar */}
            <div className={styles.formActions}>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading || !phoneValid}
              >
                {loading
                  ? "Guardando..."
                  : config.id
                  ? "Actualizar Configuración"
                  : "Crear mi Web"}
              </button>
            </div>
          </form>
        </div>

        {/* Panel de preview y acciones a la derecha */}
        <div className={styles.previewPanel}>
          {config.subdomain && (
            <>
              <div className={styles.previewCard}>
                <h3 className={styles.previewTitle}>Vista Previa</h3>

                {/* URL de la web */}
                <div className={styles.webUrlSection}>
                  <label className={styles.urlLabel}>URL de tu web:</label>
                  <div className={styles.urlDisplay}>
                    <code className={styles.url}>{getWebUrl()}</code>
                    {config.id && (
                      <a
                        href={getWebUrl() || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.visitButton}
                      >
                        Visitar
                      </a>
                    )}
                  </div>
                </div>

                {/* Toggle de visibilidad */}
                <div className={styles.publishSection}>
                  <div className={styles.publishHeader}>
                    <div>
                      <h4 className={styles.publishTitle}>Estado de tu web</h4>
                      <p className={styles.publishDescription}>
                        {config.isPublished
                          ? "Tu web está visible para todos"
                          : "Tu web está oculta, solo tú puedes verla"}
                      </p>
                    </div>
                    <label className={styles.toggle}>
                      <input
                        type="checkbox"
                        checked={config.isPublished}
                        onChange={handlePublishToggle}
                      />
                      <span className={styles.toggleSlider}></span>
                    </label>
                  </div>
                  <div
                    className={`${styles.statusBadge} ${
                      config.isPublished ? styles.published : styles.draft
                    }`}
                  >
                    {config.isPublished ? "🌐 Publicada" : "📝 Borrador"}
                  </div>
                </div>
              </div>

              {/* Información adicional */}
              <div className={styles.infoCard}>
                <h4 className={styles.infoCardTitle}>💡 Consejos</h4>
                <ul className={styles.tipsList}>
                  <li>Elige un subdominio fácil de recordar</li>
                  <li>Asegúrate de activar al menos un método de contacto</li>
                  <li>Puedes cambiar la configuración cuando quieras</li>
                  <li>La web se actualiza automáticamente al guardar</li>
                </ul>
              </div>
            </>
          )}

          {!config.subdomain && (
            <div className={styles.emptyState}>
              <p className={styles.emptyStateText}>
                Completa el formulario para ver la vista previa de tu web
              </p>
            </div>
          )}
        </div>
      </div>
      <div className={styles.configPanel}>
      <FormIA 
        formData={formData}
        setFormData={setFormData}
        handleServicioNombreChange={handleServicioNombreChange}
        handleServicioDescripcionChange={handleServicioDescripcionChange}
        handleBeneficioChange={handleBeneficioChange}
        handleLeyUniversalChange={handleLeyUniversalChange}
        agregarServicio={agregarServicio}
        eliminarServicio={eliminarServicio}
        handleSubmit2={handleSubmit2}
        toggleFormularioVisible={toggleFormularioVisible}
        defaultIndustries={defaultIndustries}
        necesidadesLabels={necesidadesLabels}
        formularioVisible={formularioVisible}
        servicioActual={servicioActual}
      />
      </div>
    </div>
  );
};

export default WebConfigPage;
