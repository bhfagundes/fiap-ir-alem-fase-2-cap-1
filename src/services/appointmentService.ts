/**
 * Appointment Service
 * 
 * This service manages all appointment-related operations including:
 * - CRUD operations for appointments (Create, Read, Update, Delete)
 * - localStorage persistence for appointment data
 * - Data validation and error handling
 * - Appointment status management
 * 
 * All appointment data is stored locally in the browser's localStorage
 * to simulate a backend database for demonstration purposes.
 */

import { 
  Appointment, 
  CreateAppointmentData, 
  AppointmentType, 
  AppointmentStatus 
} from '../types/appointment';

// localStorage key for storing appointment data
const STORAGE_KEY = 'cardioia_appointments';

/**
 * Generates a unique ID for new appointments
 * 
 * Creates a unique identifier using timestamp and random string
 * to ensure each appointment has a distinct ID.
 * 
 * @returns Unique appointment ID string
 */
const generateId = (): string => {
  return `apt_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
};

/**
 * Retrieves appointments from localStorage
 * 
 * Safely reads and parses appointment data from localStorage.
 * Handles errors and invalid data gracefully.
 * 
 * @returns Array of appointments or empty array if none exist
 */
const getStoredAppointments = (): Appointment[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const appointments = JSON.parse(stored);
    
    // Validate that stored data is an array
    if (!Array.isArray(appointments)) {
      console.warn('Invalid appointments data in localStorage, resetting...');
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
    
    return appointments;
  } catch (error) {
    console.error('Error reading appointments from localStorage:', error);
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
};

/**
 * Save appointments to localStorage
 */
const saveAppointments = (appointments: Appointment[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  } catch (error) {
    console.error('Error saving appointments to localStorage:', error);
    throw new Error('Failed to save appointments');
  }
};

/**
 * Validate appointment data
 */
const validateAppointmentData = (data: CreateAppointmentData): void => {
  const errors: string[] = [];
  
  if (!data.patientId || data.patientId <= 0) {
    errors.push('Patient ID is required and must be positive');
  }
  
  if (!data.patientName || data.patientName.trim().length === 0) {
    errors.push('Patient name is required');
  }
  
  if (!data.date || !data.date.match(/^\d{4}-\d{2}-\d{2}$/)) {
    errors.push('Date is required and must be in YYYY-MM-DD format');
  }
  
  if (!data.time || !data.time.match(/^\d{2}:\d{2}$/)) {
    errors.push('Time is required and must be in HH:MM format');
  }
  
  if (!Object.values(AppointmentType).includes(data.type)) {
    errors.push('Invalid appointment type');
  }
  
  // Validate date is not in the past
  if (data.date) {
    const appointmentDate = new Date(`${data.date}T${data.time || '00:00'}`);
    const now = new Date();
    
    if (appointmentDate < now) {
      errors.push('Appointment date and time cannot be in the past');
    }
  }
  
  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`);
  }
};

/**
 * Fetch all appointments from localStorage
 */
export const fetchAppointments = async (): Promise<Appointment[]> => {
  // Simulate async operation for consistency with other services
  await new Promise(resolve => setTimeout(resolve, 100));
  
  try {
    return getStoredAppointments();
  } catch (error) {
    throw new Error('Failed to fetch appointments');
  }
};

/**
 * Create a new appointment
 */
export const createAppointment = async (data: CreateAppointmentData): Promise<Appointment> => {
  try {
    validateAppointmentData(data);
    
    const appointments = getStoredAppointments();
    
    // Check for scheduling conflicts
    const conflictingAppointment = appointments.find(apt => 
      apt.date === data.date && 
      apt.time === data.time && 
      apt.status === AppointmentStatus.SCHEDULED
    );
    
    if (conflictingAppointment) {
      throw new Error(`Time slot ${data.time} on ${data.date} is already booked`);
    }
    
    const newAppointment: Appointment = {
      id: generateId(),
      patientId: data.patientId,
      patientName: data.patientName.trim(),
      date: data.date,
      time: data.time,
      type: data.type,
      notes: data.notes?.trim() || '',
      status: AppointmentStatus.SCHEDULED,
    };
    
    const updatedAppointments = [...appointments, newAppointment];
    saveAppointments(updatedAppointments);
    
    return newAppointment;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to create appointment');
  }
};

/**
 * Update an existing appointment
 */
export const updateAppointment = async (id: string, data: Partial<CreateAppointmentData>): Promise<Appointment> => {
  try {
    const appointments = getStoredAppointments();
    const appointmentIndex = appointments.findIndex(apt => apt.id === id);
    
    if (appointmentIndex === -1) {
      throw new Error(`Appointment with ID ${id} not found`);
    }
    
    const existingAppointment = appointments[appointmentIndex];
    
    // Create updated appointment data
    const updatedData: CreateAppointmentData = {
      patientId: data.patientId ?? existingAppointment.patientId,
      patientName: data.patientName ?? existingAppointment.patientName,
      date: data.date ?? existingAppointment.date,
      time: data.time ?? existingAppointment.time,
      type: data.type ?? existingAppointment.type,
      notes: data.notes ?? existingAppointment.notes,
    };
    
    validateAppointmentData(updatedData);
    
    // Check for scheduling conflicts (excluding current appointment)
    const conflictingAppointment = appointments.find(apt => 
      apt.id !== id &&
      apt.date === updatedData.date && 
      apt.time === updatedData.time && 
      apt.status === AppointmentStatus.SCHEDULED
    );
    
    if (conflictingAppointment) {
      throw new Error(`Time slot ${updatedData.time} on ${updatedData.date} is already booked`);
    }
    
    const updatedAppointment: Appointment = {
      ...existingAppointment,
      patientId: updatedData.patientId,
      patientName: updatedData.patientName.trim(),
      date: updatedData.date,
      time: updatedData.time,
      type: updatedData.type,
      notes: updatedData.notes?.trim() || '',
    };
    
    appointments[appointmentIndex] = updatedAppointment;
    saveAppointments(appointments);
    
    return updatedAppointment;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to update appointment');
  }
};

/**
 * Update appointment status
 */
export const updateAppointmentStatus = async (id: string, status: AppointmentStatus): Promise<Appointment> => {
  try {
    const appointments = getStoredAppointments();
    const appointmentIndex = appointments.findIndex(apt => apt.id === id);
    
    if (appointmentIndex === -1) {
      throw new Error(`Appointment with ID ${id} not found`);
    }
    
    const updatedAppointment = {
      ...appointments[appointmentIndex],
      status,
    };
    
    appointments[appointmentIndex] = updatedAppointment;
    saveAppointments(appointments);
    
    return updatedAppointment;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to update appointment status');
  }
};

/**
 * Delete an appointment
 */
export const deleteAppointment = async (id: string): Promise<void> => {
  try {
    const appointments = getStoredAppointments();
    const appointmentIndex = appointments.findIndex(apt => apt.id === id);
    
    if (appointmentIndex === -1) {
      throw new Error(`Appointment with ID ${id} not found`);
    }
    
    const updatedAppointments = appointments.filter(apt => apt.id !== id);
    saveAppointments(updatedAppointments);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to delete appointment');
  }
};

/**
 * Get appointment by ID
 */
export const fetchAppointmentById = async (id: string): Promise<Appointment> => {
  try {
    const appointments = getStoredAppointments();
    const appointment = appointments.find(apt => apt.id === id);
    
    if (!appointment) {
      throw new Error(`Appointment with ID ${id} not found`);
    }
    
    return appointment;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to fetch appointment');
  }
};

/**
 * Get appointments for a specific patient
 */
export const fetchAppointmentsByPatient = async (patientId: number): Promise<Appointment[]> => {
  try {
    const appointments = getStoredAppointments();
    return appointments.filter(apt => apt.patientId === patientId);
  } catch (error) {
    throw new Error('Failed to fetch patient appointments');
  }
};

/**
 * Clear all appointments (for testing/reset purposes)
 */
export const clearAllAppointments = async (): Promise<void> => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    throw new Error('Failed to clear appointments');
  }
};

export default {
  fetchAppointments,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  fetchAppointmentById,
  fetchAppointmentsByPatient,
  clearAllAppointments,
};