import { useContext, useMemo } from 'react';
import { AppointmentContext, AppointmentContextType } from '../contexts/AppointmentContext';
import { Appointment, AppointmentStatus, AppointmentType } from '../types/appointment';

/**
 * Custom hook to consume AppointmentContext
 * Provides appointment state and methods
 */
export const useAppointments = (): AppointmentContextType => {
  const context = useContext(AppointmentContext);

  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentProvider');
  }

  return context;
};

/**
 * Helper hook that returns only appointment data
 * Useful for components that only need to display appointments
 */
export const useAppointmentData = () => {
  const { appointments, loading, error } = useAppointments();
  return { appointments, loading, error };
};

/**
 * Helper hook for appointment actions
 * Returns appointment management methods
 */
export const useAppointmentActions = () => {
  const { 
    loadAppointments,
    createAppointment,
    updateAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    clearError
  } = useAppointments();
  
  return {
    loadAppointments,
    createAppointment,
    updateAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    clearError
  };
};

/**
 * Helper hook that returns appointments filtered by status
 */
export const useAppointmentsByStatus = (status: AppointmentStatus): Appointment[] => {
  const { appointments } = useAppointments();
  
  return useMemo(() => {
    return appointments.filter(appointment => appointment.status === status);
  }, [appointments, status]);
};

/**
 * Helper hook that returns appointments filtered by type
 */
export const useAppointmentsByType = (type: AppointmentType): Appointment[] => {
  const { appointments } = useAppointments();
  
  return useMemo(() => {
    return appointments.filter(appointment => appointment.type === type);
  }, [appointments, type]);
};

/**
 * Helper hook that returns appointments for a specific patient
 */
export const usePatientAppointments = (patientId: number): Appointment[] => {
  const { getAppointmentsByPatient } = useAppointments();
  
  return useMemo(() => {
    return getAppointmentsByPatient(patientId);
  }, [getAppointmentsByPatient, patientId]);
};

/**
 * Helper hook that returns upcoming appointments (scheduled and in the future)
 */
export const useUpcomingAppointments = (): Appointment[] => {
  const { appointments } = useAppointments();
  
  return useMemo(() => {
    const now = new Date();
    
    return appointments
      .filter(appointment => {
        if (appointment.status !== AppointmentStatus.SCHEDULED) {
          return false;
        }
        
        const appointmentDateTime = new Date(`${appointment.date}T${appointment.time}`);
        return appointmentDateTime >= now;
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time}`);
        const dateB = new Date(`${b.date}T${b.time}`);
        return dateA.getTime() - dateB.getTime();
      });
  }, [appointments]);
};

/**
 * Helper hook that returns appointment statistics
 */
export const useAppointmentStats = () => {
  const { appointments } = useAppointments();
  
  return useMemo(() => {
    const total = appointments.length;
    const scheduled = appointments.filter(apt => apt.status === AppointmentStatus.SCHEDULED).length;
    const completed = appointments.filter(apt => apt.status === AppointmentStatus.COMPLETED).length;
    const cancelled = appointments.filter(apt => apt.status === AppointmentStatus.CANCELLED).length;
    
    const byType = {
      consultation: appointments.filter(apt => apt.type === AppointmentType.CONSULTATION).length,
      exam: appointments.filter(apt => apt.type === AppointmentType.EXAM).length,
      followUp: appointments.filter(apt => apt.type === AppointmentType.FOLLOW_UP).length,
    };
    
    return {
      total,
      scheduled,
      completed,
      cancelled,
      byType,
    };
  }, [appointments]);
};

/**
 * Helper hook to get a specific appointment by ID
 */
export const useAppointment = (id: string): Appointment | undefined => {
  const { getAppointmentById } = useAppointments();
  
  return useMemo(() => {
    return getAppointmentById(id);
  }, [getAppointmentById, id]);
};