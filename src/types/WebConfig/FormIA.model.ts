// types/formIA.types.ts
import type { LeyUniversal, Servicio } from './WebConfig.model'

export interface FormIAHookReturn {
  formData: {
    industria: string;
    descripcionGeneral: string;
    servicios: Servicio[];
  };
  setFormData: React.Dispatch<React.SetStateAction<{
    industria: string;
    descripcionGeneral: string;
    servicios: Servicio[];
  }>>;
  handleServicioNombreChange: (nombre: string) => void;
  handleServicioDescripcionChange: (descripcion: string) => void;
  handleBeneficioChange: (index: number, valor: string) => void;
  handleLeyUniversalChange: (key: keyof LeyUniversal, checked: boolean) => void;
  agregarServicio: () => void;
  eliminarServicio: (id: string) => void;
  handleSubmit2: (e: React.FormEvent) => void;
  toggleFormularioVisible: () => void;
  defaultIndustries: Array<{ id: string; name: string }>;
  necesidadesLabels: Record<keyof LeyUniversal, string>;
  formularioVisible: boolean;
  servicioActual: Servicio;
}