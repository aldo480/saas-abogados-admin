import styles from './FormIA.module.scss';
import IndustrySelect from './select';
import type { LeyUniversal, Servicio } from '../../types/WebConfig/WebConfig.model'
import type { FormIAHookReturn } from '../../types//WebConfig/FormIA.model';
type FormData = FormIAHookReturn['formData'];
type SetFormData = FormIAHookReturn['setFormData'];

// Interface para las props del componente
interface FormIAProps {
  // Estados
  formData: FormData;
  servicioActual: Servicio;
  formularioVisible: boolean;
  
  // Funciones para estados
  setFormData: SetFormData;
  
  // Funciones de manejo
  handleServicioNombreChange: (nombre: string) => void;
  handleServicioDescripcionChange: (descripcion: string) => void;
  handleBeneficioChange: (index: number, valor: string) => void;
  handleLeyUniversalChange: (key: keyof LeyUniversal, checked: boolean) => void;
  agregarServicio: () => void;
  eliminarServicio: (id: string) => void;
  handleSubmit2: (e: React.FormEvent) => void;
  toggleFormularioVisible: () => void;
  
  // Datos estáticos
  defaultIndustries: Array<{ id: string; name: string }>;
  necesidadesLabels: Record<keyof LeyUniversal, string>;
}
const FormIA = (props: FormIAProps) => {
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
    } = props;

  return (
    <div className={styles.formContainer}>
      {/* Botón para mostrar/ocultar TODO el formulario */}
      <div className={styles.formToggleContainer}>
        <button
          type="button"
          className={styles.toggleFormButton}
          onClick={toggleFormularioVisible}
          aria-expanded={formularioVisible}
        >
          {formularioVisible ? ' Ocultar formulario' : ' Mostrar formulario'}
        </button>
      </div>

      {/* Formulario completo - se muestra/oculta según formularioVisible */}
      {formularioVisible && (
        <form onSubmit={handleSubmit2} className={styles.form}>
          {/* SECCIÓN 1: INDUSTRIA */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>1. Industria</h2>
            <div className={styles.formGroup}>
              <label className={styles.label}>Industria del negocio*</label>
              <IndustrySelect
                industries={defaultIndustries}
                value={formData.industria}
                onChange={(value: string) => setFormData(prev => ({ ...prev, industria: value }))}
                placeholder="Ej: Medicina, Tecnología, Finanzas..."
                allowCustom={true}
              />
            </div>
          </div>

          {/* SECCIÓN 2: DESCRIPCIÓN GENERAL */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>2. Descripción general del negocio</h2>
            <div className={styles.formGroup}>
              <label className={styles.label}>Cuéntale a la IA de qué trata tu negocio*</label>
              <textarea
                className={styles.textarea}
                value={formData.descripcionGeneral}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                  setFormData(prev => ({ ...prev, descripcionGeneral: e.target.value }))
                }
                placeholder="Describe tu negocio, misión, visión, valores, target audience..."
                rows={5}
                required
              />
            </div>
          </div>

          {/* SECCIÓN 3: SERVICIOS */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>3. Explícale a la IA sobre tus servicios</h2>
            
            {/* Lista de servicios agregados */}
            {formData.servicios.length > 0 && (
              <div className={styles.serviciosLista}>
                <h3 className={styles.subtitle}>Servicios agregados ({formData.servicios.length})</h3>
                {formData.servicios.map((servicio, index) => (
                  <div key={servicio.id} className={styles.servicioCard}>
                    <div className={styles.servicioHeader}>
                      <span className={styles.servicioIndex}>Servicio {index + 1}</span>
                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => eliminarServicio(servicio.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                    <h4 className={styles.servicioNombre}>{servicio.nombre}</h4>
                    <p className={styles.servicioDesc}>{servicio.descripcion}</p>
                    <div className={styles.beneficiosList}>
                      <strong>Beneficios:</strong>
                      <ul>
                        {servicio.beneficios.map((beneficio, i) => (
                          beneficio.trim() && <li key={i}>{beneficio}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.leyUniversalList}>
                      <strong>Necesidades satisfechas:</strong>
                      <div className={styles.necesidadesTags}>
                        {Object.entries(servicio.leyUniversal)
                          .filter(([_, value]) => value)
                          .map(([key]) => (
                            <span key={key} className={styles.tag}>
                              {necesidadesLabels[key as keyof LeyUniversal]}
                            </span>
                          ))
                        }
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Formulario para agregar nuevo servicio */}
            <div className={styles.nuevoServicio}>
              <h3 className={styles.subtitle}>
                {formData.servicios.length === 0 
                  ? 'Agregar primer servicio' 
                  : 'Agregar otro servicio'}
              </h3>

              <div className={styles.formGroup}>
                <label className={styles.label}>Nombre del servicio*</label>
                <input
                  type="text"
                  className={styles.input}
                  value={servicioActual.nombre}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    handleServicioNombreChange(e.target.value)
                  }
                  placeholder="Ej: Consultoría personalizada, Producto premium..."
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Descripción*</label>
                <textarea
                  className={styles.textarea}
                  value={servicioActual.descripcion}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                    handleServicioDescripcionChange(e.target.value)
                  }
                  placeholder="Describe en detalle este servicio, qué incluye, cómo funciona..."
                  rows={3}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>3 beneficios principales*</label>
                <small className={styles.hint}>
                  Explica claramente qué gana el cliente con este servicio
                </small>
                {[0, 1, 2].map((index) => (
                  <div key={index} className={styles.beneficioInput}>
                    <input
                      type="text"
                      className={styles.input}
                      value={servicioActual.beneficios[index]}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        handleBeneficioChange(index, e.target.value)
                      }
                      placeholder={`Beneficio ${index + 1} (Ej: Ahorra tiempo, Mejora resultados, Reduce costos...)`}
                    />
                  </div>
                ))}
              </div>

              {/* LEY UNIVERSAL - Checkboxes */}
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Necesidades humanas que satisface (Ley Universal)*
                </label>
                <small className={styles.hint}>
                  Selecciona al menos una necesidad humana que tu servicio ayuda a satisfacer
                </small>
                
                <div className={styles.checkboxGrid}>
                  {Object.entries(necesidadesLabels).map(([key, label]) => (
                    <div key={key} className={styles.checkboxItem}>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={servicioActual.leyUniversal[key as keyof LeyUniversal]}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            handleLeyUniversalChange(
                              key as keyof LeyUniversal, 
                              e.target.checked
                            );
                          }}
                          className={styles.checkbox}
                        />
                        <span className={styles.checkboxText}>{label}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className={styles.addButton}
                onClick={agregarServicio}
              >
                + Agregar servicio a la lista
              </button>
            </div>
          </div>

          {/* BOTÓN DE ENVÍO */}
          <div className={styles.formGroup}>
            <button type="submit" className={styles.submitButton}>
              Generar configuración IA
            </button>
            <p className={styles.requiredNote}>* Campos obligatorios</p>
          </div>
        </form>
      )}
    </div>
  );
};

export default FormIA;