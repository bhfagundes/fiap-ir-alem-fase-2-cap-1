import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useAppointments } from '../hooks/useAppointments';
import { usePatients } from '../hooks/usePatients';
import { 
  AppointmentFormData, 
  AppointmentType, 
  CreateAppointmentData 
} from '../types/appointment';
import styles from '../styles/AppointmentForm.module.css';

interface AppointmentFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

interface FormErrors {
  patientId?: string;
  date?: string;
  time?: string;
  type?: string;
  general?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ 
  onSuccess, 
  onCancel 
}) => {
  const { createAppointment, loading: appointmentLoading, error: appointmentError } = useAppointments();
  const { patients, loading: patientsLoading, error: patientsError, loadPatients } = usePatients();
  
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientId: 0,
    patientName: '',
    date: '',
    time: '',
    type: AppointmentType.CONSULTATION,
    notes: ''
  });
  
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Load patients on component mount
  useEffect(() => {
    if (patients.length === 0 && !patientsLoading) {
      loadPatients();
    }
  }, [patients.length, patientsLoading, loadPatients]);

  // Memoized validation rules
  const validateField = useCallback((name: keyof AppointmentFormData, value: string | number): string | undefined => {
    switch (name) {
      case 'patientId':
        if (!value || value === 0) {
          return 'Selecione um paciente';
        }
        return undefined;
      case 'date':
        if (!value) {
          return 'Data é obrigatória';
        }
        const selectedDate = new Date(value as string);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
          return 'Data não pode ser no passado';
        }
        return undefined;
      case 'time':
        if (!value) {
          return 'Horário é obrigatório';
        }
        const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
        if (!timeRegex.test(value as string)) {
          return 'Formato de horário inválido (HH:MM)';
        }
        // Check if time is in business hours (8:00 - 18:00)
        const [hours] = (value as string).split(':').map(Number);
        if (hours < 8 || hours >= 18) {
          return 'Horário deve ser entre 08:00 e 17:59';
        }
        return undefined;
      case 'type':
        if (!value || !Object.values(AppointmentType).includes(value as AppointmentType)) {
          return 'Tipo de consulta é obrigatório';
        }
        return undefined;
      default:
        return undefined;
    }
  }, []);

  // Memoized validate all fields
  const validateForm = useCallback((): boolean => {
    const errors: FormErrors = {};
    
    errors.patientId = validateField('patientId', formData.patientId);
    errors.date = validateField('date', formData.date);
    errors.time = validateField('time', formData.time);
    errors.type = validateField('type', formData.type);

    setFormErrors(errors);
    return !errors.patientId && !errors.date && !errors.time && !errors.type;
  }, [formData, validateField]);

  // Memoized handle input change
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    let processedValue: string | number = value;
    
    // Handle patient selection
    if (name === 'patientId') {
      const patientId = parseInt(value, 10);
      const selectedPatient = patients.find((p: any) => p.id === patientId);
      
      setFormData(prev => ({
        ...prev,
        patientId: patientId,
        patientName: selectedPatient?.name || ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: processedValue
      }));
    }

    // Clear field error when user starts typing
    if (touched[name] && formErrors[name as keyof FormErrors]) {
      const fieldError = validateField(name as keyof AppointmentFormData, processedValue);
      setFormErrors(prev => ({
        ...prev,
        [name]: fieldError
      }));
    }

    // Clear success message when form is modified
    if (successMessage) {
      setSuccessMessage('');
    }
  }, [patients, touched, formErrors, successMessage, validateField]);

  // Memoized handle input blur
  const handleInputBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validate field on blur
    const processedValue = name === 'patientId' ? parseInt(value, 10) : value;
    const fieldError = validateField(name as keyof AppointmentFormData, processedValue);
    setFormErrors(prev => ({
      ...prev,
      [name]: fieldError
    }));
  }, [validateField]);

  // Memoized handle form submission
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      patientId: true,
      date: true,
      time: true,
      type: true
    });
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    // Clear any previous general errors
    setFormErrors(prev => ({ ...prev, general: undefined }));
    setIsSubmitting(true);

    try {
      const appointmentData: CreateAppointmentData = {
        patientId: formData.patientId,
        patientName: formData.patientName,
        date: formData.date,
        time: formData.time,
        type: formData.type,
        notes: formData.notes.trim() || undefined
      };

      await createAppointment(appointmentData);
      
      // Show success message
      setSuccessMessage('Consulta agendada com sucesso!');
      
      // Clear form
      setFormData({
        patientId: 0,
        patientName: '',
        date: '',
        time: '',
        type: AppointmentType.CONSULTATION,
        notes: ''
      });
      setFormErrors({});
      setTouched({});
      
      // Call success callback
      onSuccess?.();
      
    } catch (err) {
      // Handle any unexpected errors
      setFormErrors(prev => ({
        ...prev,
        general: err instanceof Error ? err.message : 'Erro inesperado ao agendar consulta'
      }));
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, createAppointment, onSuccess]);

  // Memoized handle cancel
  const handleCancel = useCallback(() => {
    setFormData({
      patientId: 0,
      patientName: '',
      date: '',
      time: '',
      type: AppointmentType.CONSULTATION,
      notes: ''
    });
    setFormErrors({});
    setTouched({});
    setSuccessMessage('');
    onCancel?.();
  }, [onCancel]);

  // Memoized get minimum date (today)
  const minDate = useMemo((): string => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }, []);

  // Memoized get appointment type display name
  const getTypeDisplayName = useCallback((type: AppointmentType): string => {
    switch (type) {
      case AppointmentType.CONSULTATION:
        return 'Consulta';
      case AppointmentType.EXAM:
        return 'Exame';
      case AppointmentType.FOLLOW_UP:
        return 'Retorno';
      default:
        return type;
    }
  }, []);

  const isLoading = appointmentLoading || isSubmitting;

  return (
    <form onSubmit={handleSubmit} className={styles.appointmentForm} noValidate>
      <h3 className={styles.formTitle}>Agendar Nova Consulta</h3>

      {/* Success Message */}
      {successMessage && (
        <div className={styles.successMessage}>
          {successMessage}
        </div>
      )}

      {/* Patient Selection */}
      <div className={styles.formGroup}>
        <label htmlFor="patientId" className={styles.label}>
          Paciente *
        </label>
        <select
          id="patientId"
          name="patientId"
          value={formData.patientId}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className={`${styles.select} ${
            touched.patientId && formErrors.patientId ? styles.inputError : ''
          }`}
          disabled={isLoading || patientsLoading}
        >
          <option value={0}>Selecione um paciente</option>
          {patients.map((patient: any) => (
            <option key={patient.id} value={patient.id}>
              {patient.name}
            </option>
          ))}
        </select>
        {touched.patientId && formErrors.patientId && (
          <span className={styles.errorMessage}>{formErrors.patientId}</span>
        )}
        {patientsLoading && (
          <span className={styles.loadingText}>Carregando pacientes...</span>
        )}
      </div>

      {/* Date */}
      <div className={styles.formGroup}>
        <label htmlFor="date" className={styles.label}>
          Data *
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          min={minDate}
          className={`${styles.input} ${
            touched.date && formErrors.date ? styles.inputError : ''
          }`}
          disabled={isLoading}
        />
        {touched.date && formErrors.date && (
          <span className={styles.errorMessage}>{formErrors.date}</span>
        )}
      </div>

      {/* Time */}
      <div className={styles.formGroup}>
        <label htmlFor="time" className={styles.label}>
          Horário *
        </label>
        <input
          type="time"
          id="time"
          name="time"
          value={formData.time}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          min="08:00"
          max="17:59"
          className={`${styles.input} ${
            touched.time && formErrors.time ? styles.inputError : ''
          }`}
          disabled={isLoading}
        />
        {touched.time && formErrors.time && (
          <span className={styles.errorMessage}>{formErrors.time}</span>
        )}
        <small className={styles.helpText}>
          Horário de funcionamento: 08:00 às 18:00
        </small>
      </div>

      {/* Appointment Type */}
      <div className={styles.formGroup}>
        <label htmlFor="type" className={styles.label}>
          Tipo de Consulta *
        </label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className={`${styles.select} ${
            touched.type && formErrors.type ? styles.inputError : ''
          }`}
          disabled={isLoading}
        >
          {Object.values(AppointmentType).map(type => (
            <option key={type} value={type}>
              {getTypeDisplayName(type)}
            </option>
          ))}
        </select>
        {touched.type && formErrors.type && (
          <span className={styles.errorMessage}>{formErrors.type}</span>
        )}
      </div>

      {/* Notes */}
      <div className={styles.formGroup}>
        <label htmlFor="notes" className={styles.label}>
          Observações
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          rows={3}
          className={styles.textarea}
          placeholder="Observações adicionais (opcional)"
          disabled={isLoading}
        />
      </div>

      {/* Display appointment error from context */}
      {appointmentError && (
        <div className={styles.errorMessage}>
          {appointmentError}
        </div>
      )}

      {/* Display general form errors */}
      {formErrors.general && (
        <div className={styles.errorMessage}>
          {formErrors.general}
        </div>
      )}

      {/* Display patient loading error */}
      {patientsError && (
        <div className={styles.errorMessage}>
          Erro ao carregar pacientes: {patientsError}
        </div>
      )}

      {/* Form Actions */}
      <div className={styles.formActions}>
        <button
          type="button"
          onClick={handleCancel}
          className={styles.cancelButton}
          disabled={isLoading}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? (
            <span className={styles.loadingText}>
              <span className={styles.spinner}></span>
              Agendando...
            </span>
          ) : (
            'Agendar Consulta'
          )}
        </button>
      </div>
    </form>
  );
};