import React, { useState } from 'react';
import { api } from '../../services/api';

export const useCreateAppointment = (onSuccess?: () => void) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        duration: 60,
        gmail: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await api.appointments.create({
                title: formData.title,
                description: formData.description,
                date: formData.date,
                duration: formData.duration,
                clientId: formData.gmail,
                lawyerId: 'current-lawyer-id' // TODO: obtener del contexto de autenticación
            });

            setSuccess('✅ Cita creada exitosamente');
            setFormData({
                title: '',
                description: '',
                date: '',
                duration: 60,
                gmail: ''
            });

            // ✅ LLAMAR AL CALLBACK PARA REFRESCAR LAS CITAS
            if (onSuccess) {
                onSuccess();
            }

            console.log('Cita creada:', response.data);
        } catch (error: any) {
            // Mejorar mensaje de error para problemas de conexión
            if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
                setError('⏱️ Tiempo de espera agotado. Verifica tu conexión o intenta más tarde.');
            } else if (error.code === 'ERR_NETWORK' || !error.response) {
                setError('🔌 No se pudo conectar con el servidor. Verifica tu conexión a internet.');
            } else {
                setError(error.response?.data?.message || 'Error al crear la cita');
            }
        } finally {
            setLoading(false);
        }
    };

    return {
        error,
        success,
        loading,
        formData,
        handleChange,
        handleSubmit
    };
};