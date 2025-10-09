import React, { createContext, useReducer, ReactNode, useCallback, useMemo } from 'react';
import { PatientState, PatientAction } from '../types/patient';
import { fetchPatients } from '../services/patientService';

// Initial state
const initialState: PatientState = {
  patients: [],
  loading: false,
  error: null,
};

// Patient reducer
const patientReducer = (state: PatientState, action: PatientAction): PatientState => {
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
        patients: action.payload,
        error: null,
      };
    case 'LOAD_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

// Context type
interface PatientContextType {
  state: PatientState;
  loadPatients: () => Promise<void>;
  clearError: () => void;
}

// Create context
export const PatientContext = createContext<PatientContextType | undefined>(undefined);

// Provider props
interface PatientProviderProps {
  children: ReactNode;
}

// Patient Provider component
export const PatientProvider: React.FC<PatientProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(patientReducer, initialState);

  // Memoized load patients from API
  const loadPatients = useCallback(async (): Promise<void> => {
    dispatch({ type: 'LOAD_START' });
    
    try {
      const patients = await fetchPatients();
      dispatch({ type: 'LOAD_SUCCESS', payload: patients });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load patients';
      dispatch({ type: 'LOAD_ERROR', payload: errorMessage });
    }
  }, []);

  // Memoized clear error state
  const clearError = useCallback((): void => {
    if (state.error) {
      dispatch({ type: 'LOAD_SUCCESS', payload: state.patients });
    }
  }, [state.error, state.patients]);

  // Memoized context value
  const value: PatientContextType = useMemo(() => ({
    state,
    loadPatients,
    clearError,
  }), [state, loadPatients, clearError]);

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  );
};