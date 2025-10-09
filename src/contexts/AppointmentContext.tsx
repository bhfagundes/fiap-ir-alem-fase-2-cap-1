import React, { createContext, useReducer, ReactNode, useEffect, useCallback, useMemo } from 'react';
import { 
  Appointment, 
  AppointmentState, 
  AppointmentAction, 
  CreateAppointmentData,
  AppointmentStatus 
} from '../types/appointment';
import appointmentService from '../services/appointmentService';

// Context type interface
export interface AppointmentContextType extends AppointmentState {
  loadAppointments: () => Promise<void>;
  createAppointment: (data: CreateAppointmentData) => Promise<Appointment>;
  updateAppointment: (id: string, data: Partial<CreateAppointmentData>) => Promise<Appointment>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => Promise<Appointment>;
  deleteAppointment: (id: string) => Promise<void>;
  getAppointmentById: (id: string) => Appointment | undefined;
  getAppointmentsByPatient: (patientId: number) => Appointment[];
  clearError: () => void;
}

// Initial state
const initialState: AppointmentState = {
  appointments: [],
  loading: false,
  error: null,
};

// Appointment reducer
const appointmentReducer = (state: AppointmentState, action: AppointmentAction): AppointmentState => {
  switch (action.type) {
    case 'LOAD_START':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'LOAD_SUCCESS':
      return {
        ...state,
        loading: false,
        appointments: action.payload,
        error: null,
      };
    case 'LOAD_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'ADD_APPOINTMENT':
      return {
        ...state,
        appointments: [...state.appointments, action.payload],
        error: null,
      };
    case 'UPDATE_APPOINTMENT':
      return {
        ...state,
        appointments: state.appointments.map(apt =>
          apt.id === action.payload.id ? action.payload : apt
        ),
        error: null,
      };
    case 'DELETE_APPOINTMENT':
      return {
        ...state,
        appointments: state.appointments.filter(apt => apt.id !== action.payload),
        error: null,
      };
    default:
      return state;
  }
};

// Create context
export const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

// AppointmentProvider component
interface AppointmentProviderProps {
  children: ReactNode;
}

export const AppointmentProvider: React.FC<AppointmentProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appointmentReducer, initialState);

  // Memoized load appointments from service
  const loadAppointments = useCallback(async (): Promise<void> => {
    dispatch({ type: 'LOAD_START' });
    
    try {
      const appointments = await appointmentService.fetchAppointments();
      dispatch({ 
        type: 'LOAD_SUCCESS', 
        payload: appointments 
      });
    } catch (error) {
      dispatch({ 
        type: 'LOAD_ERROR', 
        payload: error instanceof Error ? error.message : 'Failed to load appointments' 
      });
    }
  }, []);

  // Memoized create new appointment
  const createAppointment = useCallback(async (data: CreateAppointmentData): Promise<Appointment> => {
    try {
      const newAppointment = await appointmentService.createAppointment(data);
      dispatch({ 
        type: 'ADD_APPOINTMENT', 
        payload: newAppointment 
      });
      return newAppointment;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create appointment';
      dispatch({ 
        type: 'LOAD_ERROR', 
        payload: errorMessage 
      });
      throw error;
    }
  }, []);

  // Memoized update existing appointment
  const updateAppointment = useCallback(async (id: string, data: Partial<CreateAppointmentData>): Promise<Appointment> => {
    try {
      const updatedAppointment = await appointmentService.updateAppointment(id, data);
      dispatch({ 
        type: 'UPDATE_APPOINTMENT', 
        payload: updatedAppointment 
      });
      return updatedAppointment;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update appointment';
      dispatch({ 
        type: 'LOAD_ERROR', 
        payload: errorMessage 
      });
      throw error;
    }
  }, []);

  // Memoized update appointment status
  const updateAppointmentStatus = useCallback(async (id: string, status: AppointmentStatus): Promise<Appointment> => {
    try {
      const updatedAppointment = await appointmentService.updateAppointmentStatus(id, status);
      dispatch({ 
        type: 'UPDATE_APPOINTMENT', 
        payload: updatedAppointment 
      });
      return updatedAppointment;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update appointment status';
      dispatch({ 
        type: 'LOAD_ERROR', 
        payload: errorMessage 
      });
      throw error;
    }
  }, []);

  // Memoized delete appointment
  const deleteAppointment = useCallback(async (id: string): Promise<void> => {
    try {
      await appointmentService.deleteAppointment(id);
      dispatch({ 
        type: 'DELETE_APPOINTMENT', 
        payload: id 
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete appointment';
      dispatch({ 
        type: 'LOAD_ERROR', 
        payload: errorMessage 
      });
      throw error;
    }
  }, []);

  // Memoized get appointment by ID (from current state)
  const getAppointmentById = useCallback((id: string): Appointment | undefined => {
    return state.appointments.find(apt => apt.id === id);
  }, [state.appointments]);

  // Memoized get appointments by patient ID (from current state)
  const getAppointmentsByPatient = useCallback((patientId: number): Appointment[] => {
    return state.appointments.filter(apt => apt.patientId === patientId);
  }, [state.appointments]);

  // Memoized clear error state
  const clearError = useCallback((): void => {
    if (state.error) {
      dispatch({ 
        type: 'LOAD_SUCCESS', 
        payload: state.appointments 
      });
    }
  }, [state.error, state.appointments]);

  // Load appointments on component mount
  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  // Memoized context value to prevent unnecessary re-renders
  const contextValue: AppointmentContextType = useMemo(() => ({
    ...state,
    loadAppointments,
    createAppointment,
    updateAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    getAppointmentById,
    getAppointmentsByPatient,
    clearError,
  }), [
    state,
    loadAppointments,
    createAppointment,
    updateAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    getAppointmentById,
    getAppointmentsByPatient,
    clearError,
  ]);

  return (
    <AppointmentContext.Provider value={contextValue}>
      {children}
    </AppointmentContext.Provider>
  );
};