import React, { useEffect, useState } from 'react';
import axios from 'axios';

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
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/appointment/create`,
                formData,
                { withCredentials: true }
            );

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
            setError(error.response?.data?.message || 'Error al crear la cita');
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