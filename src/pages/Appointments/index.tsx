import styles from './Appointments.module.scss';
import { svg } from '../../hooks/useSvg';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { AppointmentStatus } from '../../types/Appointment/Appointment.model';
import type { AppointmentModel } from '../../types/Appointment/Appointment.model';
import { useCreateAppointment } from './useAppointment';

export default function Appointments() {
    const Icon = svg();
  const [appointments, setAppointments] = useState<AppointmentModel[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Función para refrescar las citas
  const refreshAppointments = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/appointment/getAll`, {
        withCredentials: true
      });
      console.log('appointment data:', response.data.data);
      if (response.data.data) {
        setAppointments(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  useEffect(() => {
    refreshAppointments();
  }, []);

  // ✅ Pasar la función de refresh al hook
  const { error, success, loading, formData, handleChange, handleSubmit } = useCreateAppointment(() => {
    refreshAppointments(); // ← Esto se ejecutará después de crear la cita
    setShowForm(false); // ← Cerrar el formulario
  });

  const getPending = (): number => {
    return appointments.filter(appointment => 
      appointment.status !== 'COMPLETED' && 
      appointment.status !== 'CONFIRMED' && 
      appointment.status !== 'CANCELLED'  
    ).length;
  };

  const getCompleted = (): number => {
    return appointments.filter(appointment => 
      appointment.status === 'COMPLETED'
    ).length;
  };


  const statusAppointment = async (status: AppointmentModel['status'], id: AppointmentModel['id']) => {
    try {
      console.log(status, id);
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/appointment/updateStatus/${id}`, 
        { status },
        { withCredentials: true }
      );
      console.log('Estado de cita actualizado:', response.data);
      
      // ACTUALIZAR EL ESTADO LOCAL SIN RECARGAR
      setAppointments(prevAppointments => 
        prevAppointments.map(appointment => 
          appointment.id === id 
            ? { ...appointment, status } 
            : appointment
        )
      );
    } catch (error) {
      console.error('Error al actualizar estado de cita:', error);
    }
  }
  

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Citas</h1>
          <p className={styles.subtitle}>
            Gestiona las reuniones y consultas con tus clientes
          </p>
        </div>
        <button className={styles.primaryButton} onClick={() => setShowForm(true)}>
          <span className={styles.buttonIcon}><Icon.add fill='#fff' width={"38px"} height={"38px"} /></span>
          Nueva Cita
        </button>
      </header>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}><Icon.calendario /></div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Total Citas</p>
            <p className={styles.statValue}>{appointments.length}</p>
          </div>
        </div>

         <div className={styles.statCard}>
          <div className={styles.statIcon}><Icon.reloj /></div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Pendientes</p>
            <p className={styles.statValue}>{getPending()}</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}><Icon.completado /></div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Completadas</p>
            <p className={styles.statValue}>{getCompleted()}</p>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.emptyState}>
          {appointments.length > 0 ? (
            <div className={styles.appointmentsList}>
              {appointments.map((appointment: AppointmentModel) => (
                <div key={appointment.id} className={styles.appointmentCard}>
                  <div>
                    <h2>Titulo</h2>
                    <p className={styles.statLabel}>{appointment.title}</p>
                  </div>
                  <div>
                    <h3>Descripcion:</h3>
                    <p className={styles.statLabel}>{appointment.description}</p>
                  </div>
                  <div>
                    <div className={styles.appointmentInfo}>
                      <p className={styles.statValue}>Fecha: </p>
                      <p><span className={styles.statLabel}>{new Date(appointment.date).toLocaleString()}</span></p>
                    </div>
                    <div className={styles.appointmentInfo}>
                      <div>
                        <p className={styles.statValue}>Estado: </p>
                      </div>
                      {appointment.status === 'PENDING' ? (
                        <div className={styles.buttonContainer}>
                          <button 
                            className={`${styles.btnConfirm} ${styles.btn}`}
                            onClick={() => statusAppointment(AppointmentStatus.CONFIRMED, appointment.id)}
                          >
                            <span className={styles.icon}>✓</span>
                            Confirmar
                          </button>
                          <button 
                            className={`${styles.btnReject} ${styles.btn}`}
                            onClick={() => statusAppointment(AppointmentStatus.CANCELLED, appointment.id)}
                          >
                            <span className={styles.icon}>✕</span>
                            Rechazar
                          </button>
                        </div>
                      ) : (
                        <div>
                          <p>
                            <span className={
                              appointment.status === 'CONFIRMED' || appointment.status === 'COMPLETED' ? styles.statusCompleted : 
                              appointment.status === 'CANCELLED' ? styles.statusCancelled : 
                              styles.statusPending
                            }>
                              {appointment.status}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className={styles.emptyIcon}><Icon.calendario2 width={"9rem"} height={"9rem"} /></div>
              <h2>No tienes citas programadas</h2>
              <p>Agenda tu primera reunión con un cliente</p>
              <button className={styles.secondaryButton}>Agendar primera cita</button>
            </>
          )}
        </div>
      </div>
      {showForm && (
        <div className={styles.overlay}>
          <div className={styles.formContainer}>
            <div className={styles.formHeader}>
              <h2>Nueva Cita</h2>
              <button 
                className={styles.closeButton}
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>
            
            <form className={styles.form} onSubmit={handleSubmit}>
              {/* Campos del formulario */}
              <div className={styles.formGroup}>
                <label>Título</label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>Descripción</label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                />
              </div>
              
              <div className={styles.formGroup}>
                <label>Gmail del Cliente</label>
                <input 
                  type="email" 
                  name="gmail" 
                  value={formData.gmail} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className={styles.formGroup}>
                <label>Fecha y Hora</label>
                <input 
                  type="datetime-local" 
                  name="date" 
                  value={formData.date} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              {/* ✅ Mostrar mensajes de error/éxito */}
              {error && <div className={styles.errorMessage}>{error}</div>}
              {success && <div className={styles.successMessage}>{success}</div>}
              
              <div className={styles.formActions}>
                <button 
                  type="button" 
                  className={styles.cancelButton}
                  onClick={() => setShowForm(false)}
                  disabled={loading}
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className={styles.submitButton}
                  disabled={loading}
                >
                  {loading ? 'Creando...' : 'Crear Cita'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}