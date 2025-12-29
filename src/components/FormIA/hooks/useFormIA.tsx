import { useState } from 'react';
import type { LeyUniversal, Servicio } from '../../../types/WebConfig/WebConfig.model'
export const useFormIA = () => {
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
      const handleSubmit2 = (e: React.FormEvent) => {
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
      return {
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
      }
}