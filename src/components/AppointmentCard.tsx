import React, { useState, useCallback, useMemo } from 'react';
import { Appointment, AppointmentStatus, AppointmentType, CreateAppointmentData } from '../types/appointment';
import { useAppointments } from '../hooks/useAppointments';
import { usePatients } from '../hooks/usePatients';
import styles from '../styles/AppointmentCard.module.css';

interface AppointmentCardProps {
  appointment: Appointment;
  onEdit?: (appointment: Appointment) => void;
  onDelete?: (appointmentId: string) => void;
  showActions?: boolean;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = React.memo(({ 
  appointment, 
  onEdit, 
  onDelete,
  showActions = true 
}) => {
  const { updateAppointmentStatus, updateAppointment } = useAppointments();
  const { patients, loadPatients } = usePatients();
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editFormData, setEditFormData] = useState({
    patientId: appointment.patientId,
    patientName: appointment.patientName,
    date: appointment.date,
    time: appointment.time,
    type: appointment.type,
    notes: appointment.notes || ''
  });
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  // Memoized computed values
  const formattedDate = useMemo(() => {
    const date = new Date(appointment.date);
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }, [appointment.date]);

  const formattedTime = useMemo(() => {
    return appointment.time;
  }, [appointment.time]);

  const typeDisplayName = useMemo(() => {
    switch (appointment.type) {
      case AppointmentType.CONSULTATION:
        return 'Consulta';
      case AppointmentType.EXAM:
        return 'Exame';
      case AppointmentType.FOLLOW_UP:
        return 'Retorno';
      default:
        return appointment.type;
    }
  }, [appointment.type]);

  const statusInfo = useMemo(() => {
    switch (appointment.status) {
      case AppointmentStatus.SCHEDULED:
        return { name: 'Agendado', className: styles.statusScheduled };
      case AppointmentStatus.COMPLETED:
        return { name: 'Concluído', className: styles.statusCompleted };
      case AppointmentStatus.CANCELLED:
        return { name: 'Cancelado', className: styles.statusCancelled };
      default:
        return { name: appointment.status, className: styles.statusScheduled };
    }
  }, [appointment.status]);

  const isAppointmentPast = useMemo(() => {
    const appointmentDateTime = new Date(`${appointment.date}T${appointment.time}`);
    return appointmentDateTime < new Date();
  }, [appointment.date, appointment.time]);

  const typeIcon = useMemo(() => {
    switch (appointment.type) {
      case AppointmentType.CONSULTATION:
        return '🩺';
      case AppointmentType.EXAM:
        return '🔬';
      case AppointmentType.FOLLOW_UP:
        return '📋';
      default:
        return '📅';
    }
  }, [appointment.type]);

  const actionPermissions = useMemo(() => ({
    canEdit: appointment.status === AppointmentStatus.SCHEDULED && !isAppointmentPast,
    canComplete: appointment.status === AppointmentStatus.SCHEDULED && isAppointmentPast,
    canCancel: appointment.status === AppointmentStatus.SCHEDULED,
    canDelete: appointment.status === AppointmentStatus.CANCELLED
  }), [appointment.status, isAppointmentPast]);

  // Memoized event handlers
  const handleStatusChange = useCallback(async (newStatus: AppointmentStatus) => {
    if (isUpdatingStatus) return;

    setIsUpdatingStatus(true);
    try {
      await updateAppointmentStatus(appointment.id, newStatus);
    } catch (error) {
      console.error('Error updating appointment status:', error);
      // Error handling is managed by the context
    } finally {
      setIsUpdatingStatus(false);
    }
  }, [isUpdatingStatus, updateAppointmentStatus, appointment.id]);

  // Load patients when entering edit mode
  const enterEditMode = useCallback(async () => {
    if (patients.length === 0) {
      await loadPatients();
    }
    setIsEditing(true);
    setEditFormData({
      patientId: appointment.patientId,
      patientName: appointment.patientName,
      date: appointment.date,
      time: appointment.time,
      type: appointment.type,
      notes: appointment.notes || ''
    });
    setEditErrors({});
  }, [appointment, patients.length, loadPatients]);

  // Validation for edit form
  const validateEditField = useCallback((name: string, value: string | number): string | undefined => {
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

  // Handle edit form input changes
  const handleEditInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'patientId') {
      const patientId = parseInt(value, 10);
      const selectedPatient = patients.find((p: any) => p.id === patientId);
      
      setEditFormData(prev => ({
        ...prev,
        patientId: patientId,
        patientName: selectedPatient?.name || ''
      }));
    } else {
      setEditFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear field error when user starts typing
    if (editErrors[name]) {
      const fieldError = validateEditField(name, name === 'patientId' ? parseInt(value, 10) : value);
      setEditErrors(prev => ({
        ...prev,
        [name]: fieldError || ''
      }));
    }
  }, [patients, editErrors, validateEditField]);

  // Validate edit form
  const validateEditForm = useCallback((): boolean => {
    const errors: Record<string, string> = {};
    
    const patientError = validateEditField('patientId', editFormData.patientId);
    const dateError = validateEditField('date', editFormData.date);
    const timeError = validateEditField('time', editFormData.time);
    const typeError = validateEditField('type', editFormData.type);

    if (patientError) errors.patientId = patientError;
    if (dateError) errors.date = dateError;
    if (timeError) errors.time = timeError;
    if (typeError) errors.type = typeError;

    setEditErrors(errors);
    return Object.keys(errors).length === 0;
  }, [editFormData, validateEditField]);

  // Save edit changes
  const handleSaveEdit = useCallback(async () => {
    if (!validateEditForm()) {
      return;
    }

    setIsUpdating(true);
    try {
      const updateData: Partial<CreateAppointmentData> = {
        patientId: editFormData.patientId,
        patientName: editFormData.patientName,
        date: editFormData.date,
        time: editFormData.time,
        type: editFormData.type,
        notes: editFormData.notes.trim() || undefined
      };

      await updateAppointment(appointment.id, updateData);
      setIsEditing(false);
      setEditErrors({});
    } catch (error) {
      console.error('Error updating appointment:', error);
      setEditErrors({ general: 'Erro ao atualizar consulta' });
    } finally {
      setIsUpdating(false);
    }
  }, [editFormData, validateEditForm, updateAppointment, appointment.id]);

  // Cancel edit mode
  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
    setEditFormData({
      patientId: appointment.patientId,
      patientName: appointment.patientName,
      date: appointment.date,
      time: appointment.time,
      type: appointment.type,
      notes: appointment.notes || ''
    });
    setEditErrors({});
  }, [appointment]);

  const handleEdit = useCallback(() => {
    if (onEdit) {
      onEdit(appointment);
    } else {
      enterEditMode();
    }
  }, [onEdit, appointment, enterEditMode]);

  const handleDelete = useCallback(() => {
    if (onDelete && window.confirm('Tem certeza que deseja cancelar esta consulta?')) {
      onDelete(appointment.id);
    }
  }, [onDelete, appointment.id]);

  const handleCompleteStatus = useCallback(() => {
    handleStatusChange(AppointmentStatus.COMPLETED);
  }, [handleStatusChange]);

  const handleCancelStatus = useCallback(() => {
    handleStatusChange(AppointmentStatus.CANCELLED);
  }, [handleStatusChange]);

  // Get minimum date for edit form (today)
  const minDate = useMemo((): string => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }, []);

  // Get appointment type display name for edit form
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

  return (
    <div className={`${styles.card} ${isAppointmentPast ? styles.pastAppointment : ''}`}>
      <div className={styles.header}>
        <div className={styles.typeIcon}>
          {typeIcon}
        </div>
        <div className={styles.titleSection}>
          <h3 className={styles.patientName}>{appointment.patientName}</h3>
          <span className={styles.appointmentType}>
            {typeDisplayName}
          </span>
        </div>
        <div className={`${styles.status} ${statusInfo.className}`}>
          {statusInfo.name}
        </div>
      </div>
      
      <div className={styles.content}>
        {isEditing ? (
          <div className={styles.editForm}>
            {/* Patient Selection */}
            <div className={styles.editFormGroup}>
              <label className={styles.editLabel}>Paciente *</label>
              <select
                name="patientId"
                value={editFormData.patientId}
                onChange={handleEditInputChange}
                className={`${styles.editSelect} ${editErrors.patientId ? styles.editInputError : ''}`}
                disabled={isUpdating}
              >
                <option value={0}>Selecione um paciente</option>
                {patients.map((patient: any) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
              {editErrors.patientId && (
                <span className={styles.editErrorMessage}>{editErrors.patientId}</span>
              )}
            </div>

            {/* Date and Time */}
            <div className={styles.editDateTimeRow}>
              <div className={styles.editFormGroup}>
                <label className={styles.editLabel}>Data *</label>
                <input
                  type="date"
                  name="date"
                  value={editFormData.date}
                  onChange={handleEditInputChange}
                  min={minDate}
                  className={`${styles.editInput} ${editErrors.date ? styles.editInputError : ''}`}
                  disabled={isUpdating}
                />
                {editErrors.date && (
                  <span className={styles.editErrorMessage}>{editErrors.date}</span>
                )}
              </div>

              <div className={styles.editFormGroup}>
                <label className={styles.editLabel}>Horário *</label>
                <input
                  type="time"
                  name="time"
                  value={editFormData.time}
                  onChange={handleEditInputChange}
                  min="08:00"
                  max="17:59"
                  className={`${styles.editInput} ${editErrors.time ? styles.editInputError : ''}`}
                  disabled={isUpdating}
                />
                {editErrors.time && (
                  <span className={styles.editErrorMessage}>{editErrors.time}</span>
                )}
              </div>
            </div>

            {/* Appointment Type */}
            <div className={styles.editFormGroup}>
              <label className={styles.editLabel}>Tipo *</label>
              <select
                name="type"
                value={editFormData.type}
                onChange={handleEditInputChange}
                className={`${styles.editSelect} ${editErrors.type ? styles.editInputError : ''}`}
                disabled={isUpdating}
              >
                {Object.values(AppointmentType).map(type => (
                  <option key={type} value={type}>
                    {getTypeDisplayName(type)}
                  </option>
                ))}
              </select>
              {editErrors.type && (
                <span className={styles.editErrorMessage}>{editErrors.type}</span>
              )}
            </div>

            {/* Notes */}
            <div className={styles.editFormGroup}>
              <label className={styles.editLabel}>Observações</label>
              <textarea
                name="notes"
                value={editFormData.notes}
                onChange={handleEditInputChange}
                rows={2}
                className={styles.editTextarea}
                placeholder="Observações adicionais (opcional)"
                disabled={isUpdating}
              />
            </div>

            {/* General Error */}
            {editErrors.general && (
              <div className={styles.editErrorMessage}>{editErrors.general}</div>
            )}

            {/* Edit Actions */}
            <div className={styles.editActions}>
              <button
                type="button"
                onClick={handleCancelEdit}
                className={`${styles.actionButton} ${styles.cancelEditButton}`}
                disabled={isUpdating}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className={`${styles.actionButton} ${styles.saveEditButton}`}
                disabled={isUpdating}
              >
                {isUpdating ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.dateTimeInfo}>
              <div className={styles.infoItem}>
                <span className={styles.label}>Data:</span>
                <span className={styles.value}>{formattedDate}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Horário:</span>
                <span className={styles.value}>{formattedTime}</span>
              </div>
            </div>
            
            {appointment.notes && (
              <div className={styles.notesSection}>
                <span className={styles.label}>Observações:</span>
                <p className={styles.notes}>{appointment.notes}</p>
              </div>
            )}
          </>
        )}
      </div>
      
      {showActions && !isEditing && (
        <div className={styles.actions}>
          {/* Status Actions */}
          {actionPermissions.canComplete && (
            <button
              onClick={handleCompleteStatus}
              className={`${styles.actionButton} ${styles.completeButton}`}
              disabled={isUpdatingStatus}
              title="Marcar como concluído"
            >
              {isUpdatingStatus ? '...' : '✓ Concluir'}
            </button>
          )}
          
          {actionPermissions.canCancel && (
            <button
              onClick={handleCancelStatus}
              className={`${styles.actionButton} ${styles.cancelButton}`}
              disabled={isUpdatingStatus}
              title="Cancelar consulta"
            >
              {isUpdatingStatus ? '...' : '✗ Cancelar'}
            </button>
          )}
          
          {/* Edit Action */}
          {actionPermissions.canEdit && (
            <button
              onClick={handleEdit}
              className={`${styles.actionButton} ${styles.editButton}`}
              title="Editar consulta"
            >
              ✏️ Editar
            </button>
          )}
          
          {/* Delete Action (for cancelled appointments) */}
          {actionPermissions.canDelete && onDelete && (
            <button
              onClick={handleDelete}
              className={`${styles.actionButton} ${styles.deleteButton}`}
              title="Remover consulta"
            >
              🗑️ Remover
            </button>
          )}
        </div>
      )}
      
      {isAppointmentPast && appointment.status === AppointmentStatus.SCHEDULED && (
        <div className={styles.pastNotice}>
          Esta consulta já passou e pode ser marcada como concluída
        </div>
      )}
    </div>
  );
});