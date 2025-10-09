// Patient-related type definitions

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  address: Address;
  medicalHistory?: string[];
}

// Patient state management types
export interface PatientState {
  patients: Patient[];
  loading: boolean;
  error: string | null;
}

export type PatientAction =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Patient[] }
  | { type: 'LOAD_ERROR'; payload: string };

// API response type from JSONPlaceholder
export interface JSONPlaceholderUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}