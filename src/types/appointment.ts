// Appointment-related type definitions

export enum AppointmentType {
  CONSULTATION = 'consultation',
  EXAM = 'exam',
  FOLLOW_UP = 'follow-up'
}

export enum AppointmentStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface Appointment {
  id: string;
  patientId: number;
  patientName: string;
  date: string; // ISO date string (YYYY-MM-DD)
  time: string; // Time string (HH:MM)
  type: AppointmentType;
  notes?: string;
  status: AppointmentStatus;
}

// Appointment state management types
export interface AppointmentState {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
}

export type AppointmentAction =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Appointment[] }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'ADD_APPOINTMENT'; payload: Appointment }
  | { type: 'UPDATE_APPOINTMENT'; payload: Appointment }
  | { type: 'DELETE_APPOINTMENT'; payload: string };

// Form data types
export interface AppointmentFormData {
  patientId: number;
  patientName: string;
  date: string;
  time: string;
  type: AppointmentType;
  notes: string;
}

export interface CreateAppointmentData {
  patientId: number;
  patientName: string;
  date: string;
  time: string;
  type: AppointmentType;
  notes?: string;
}