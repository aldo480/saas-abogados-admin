import React, { useEffect, useState } from 'react';
import axios from 'axios';

export const useCreateAppointment = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        duration: 60,
        gmail: '' // ← CORREGIDO: 'gmai' a 'gmail'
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
        // Limpiar mensajes cuando el usuario empiece a escribir
        if (error || success) {
            setError('');
            setSuccess('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        // Validación básica
        if (!formData.title.trim() || !formData.date || !formData.gmail.trim()) {
            setError('❌ Title, date and email are required');
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/appointment/create`, // ← Usando variable de entorno
                formData,
                {
                    withCredentials: true // ← Agregado para autenticación
                }
            );

            setSuccess('✅ Cita creada exitosamente');
            // Resetear formulario
            setFormData({
                title: '',
                description: '',
                date: '',
                duration: 60,
                gmail: ''
            });

            console.log('Cita creada:', response.data);
        } catch (error: any) {
            setError(error.response?.data?.message || 'Error al crear la cita');
            console.error('Error creating appointment:', error);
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