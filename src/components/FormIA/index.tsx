import { useState } from 'react';
import styles from './FormIA.module.scss';
import IndustrySelect from './select';

// Tipos TypeScript
interface LeyUniversal {
  supervivencia: boolean;
  comerBeber: boolean;
  libreMiedoDolorPeligro: boolean;
  companiaSexual: boolean;
  condicionesVidaConfortables: boolean;
  serSuperiorGanar: boolean;
  cuidadoProteccionSeresQueridos: boolean;
  aprobacionSocial: boolean;
}

interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  beneficios: [string, string, string];
  leyUniversal: LeyUniversal;
}

// Tipo para los campos que pueden cambiar en servicioActual

const defaultIndustries = [
  { id: '1', name: 'Medicina' },
  { id: '2', name: 'Medios de comunicación' },
  { id: '3', name: 'Medios digitales' },
  { id: '4', name: 'Medición industrial' },
  { id: '5', name: 'Medio ambiente' },
  { id: '6', name: 'Manufactura' },
  { id: '7', name: 'Marketing' },
  { id: '8', name: 'Medicina alternativa' },
  { id: '9', name: 'Tecnología' },
  { id: '10', name: 'Finanzas' },
];

// Labels para las necesidades humanas
const necesidadesLabels: Record<keyof LeyUniversal, string> = {
  supervivencia: "Seguridad y supervivencia",
  comerBeber: "Alimentación y nutrición",
  libreMiedoDolorPeligro: "Libertad de miedo/dolor/peligro",
  companiaSexual: "Compañía y relaciones íntimas",
  condicionesVidaConfortables: "Condiciones de vida cómodas",
  serSuperiorGanar: "Ser superior y ganar",
  cuidadoProteccionSeresQueridos: "Cuidado y protección de seres queridos",
  aprobacionSocial: "Aprobación y aceptación social"
};

const FormIA = () => {
  const [formData, setFormData] = useState({
    industria: '',
    descripcionGeneral: '',
    servicios: [] as Servicio[]
  });

  // Estado para controlar si TODO el formulario está visible
  const [formularioVisible, setFormularioVisible] = useState(true);

  // Estado para el servicio que se está editando/creando
  const [servicioActual, setServicioActual] = useState<Servicio>({
    id: Date.now().toString(),
    nombre: '',
    descripcion: '',
    beneficios: ['', '', ''],
    leyUniversal: {
      supervivencia: false,
      comerBeber: false,
      libreMiedoDolorPeligro: false,
      companiaSexual: false,
      condicionesVidaConfortables: false,
      serSuperiorGanar: false,
      cuidadoProteccionSeresQueridos: false,
      aprobacionSocial: false
    }
  });

  // Versión alternativa más específica para cada tipo de campo:
  const handleServicioNombreChange = (nombre: string) => {
    setServicioActual(prev => ({ ...prev, nombre }));
  };

  const handleServicioDescripcionChange = (descripcion: string) => {
    setServicioActual(prev => ({ ...prev, descripcion }));
  };

  const handleBeneficioChange = (index: number, valor: string) => {
    const nuevosBeneficios = [...servicioActual.beneficios] as [string, string, string];
    nuevosBeneficios[index] = valor;
    setServicioActual(prev => ({ 
      ...prev, 
      beneficios: nuevosBeneficios 
    }));
  };

  const handleLeyUniversalChange = (key: keyof LeyUniversal, checked: boolean) => {
    setServicioActual(prev => ({
      ...prev,
      leyUniversal: {
        ...prev.leyUniversal,
        [key]: checked
      }
    }));
  };

  // Agregar un nuevo servicio a la lista
  const agregarServicio = () => {
    if (!servicioActual.nombre.trim()) {
      alert('Por favor ingresa un nombre para el servicio');
      return;
    }

    // Validar que al menos un beneficio esté completado
    const beneficiosCompletos = servicioActual.beneficios.filter(b => b.trim() !== '').length;
    if (beneficiosCompletos === 0) {
      alert('Por favor ingresa al menos un beneficio para el servicio');
      return;
    }

    setFormData(prev => ({
      ...prev,
      servicios: [...prev.servicios, { 
        ...servicioActual, 
        id: Date.now().toString() 
      }]
    }));

    // Resetear formulario de servicio
    setServicioActual({
      id: (Date.now() + 1).toString(), // Nuevo ID diferente
      nombre: '',
      descripcion: '',
      beneficios: ['', '', ''],
      leyUniversal: {
        supervivencia: false,
        comerBeber: false,
        libreMiedoDolorPeligro: false,
        companiaSexual: false,
        condicionesVidaConfortables: false,
        serSuperiorGanar: false,
        cuidadoProteccionSeresQueridos: false,
        aprobacionSocial: false
      }
    });
  };

  // Eliminar un servicio
  const eliminarServicio = (id: string) => {
    setFormData(prev => ({
      ...prev,
      servicios: prev.servicios.filter(servicio => servicio.id !== id)
    }));
  };

  // Manejar envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.industria.trim()) {
      alert('Por favor selecciona o escribe una industria');
      return;
    }

    if (!formData.descripcionGeneral.trim()) {
      alert('Por favor ingresa una descripción del negocio');
      return;
    }

    if (formData.servicios.length === 0) {
      alert('Por favor agrega al menos un servicio');
      return;
    }

    console.log('Datos completos del formulario:', formData);
    
    // Mostrar resumen
    alert(`
      Formulario enviado correctamente!
      
      Industria: ${formData.industria}
      Servicios agregados: ${formData.servicios.length}
      
      Los datos han sido registrados en la consola.
    `);
    
    // Aquí iría la lógica para enviar a tu backend/API
    // fetch('/api/configuracion-ia', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // })
  };

  // Función para alternar visibilidad de TODO el formulario
  const toggleFormularioVisible = () => {
    setFormularioVisible(!formularioVisible);
  };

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
        <form onSubmit={handleSubmit} className={styles.form}>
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