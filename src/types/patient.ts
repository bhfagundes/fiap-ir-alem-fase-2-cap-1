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

export interface MedicalCondition {
  id: string;
  name: string;
  diagnosedDate: string;
  severity: 'low' | 'medium' | 'high';
  status: 'active' | 'resolved' | 'monitoring';
  notes?: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  address: Address;
  medicalHistory: MedicalCondition[];
  emergencyContact: EmergencyContact;
  allergies: string[];
  medications: string[];
  insuranceNumber?: string;
  lastVisit?: string;
  nextAppointment?: string;
  riskLevel: 'low' | 'medium' | 'high';
  avatar?: string;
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