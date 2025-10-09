/**
 * CardioIA Portal - Main Application Component
 * 
 * This is the root component that sets up the entire application structure including:
 * - Context providers for global state management (Auth, Patients, Appointments)
 * - React Router for navigation and route protection
 * - Error boundaries for graceful error handling
 * - Global CSS styles
 * 
 * The component follows a hierarchical provider pattern:
 * AuthProvider -> PatientProvider -> AppointmentProvider -> Router
 * 
 * This ensures that authentication state is available to all components,
 * and patient/appointment data is accessible throughout the app.
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PatientProvider } from './contexts/PatientContext';
import { AppointmentProvider } from './contexts/AppointmentContext';
import { PrivateRoute } from './components/PrivateRoute';
import { MainLayout } from './components/MainLayout';
import ErrorBoundary from './components/ErrorBoundary';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Patients } from './pages/Patients';
import { Appointments } from './pages/Appointments';
import './styles/globals.css';

/**
 * Custom error handler for critical application errors
 * 
 * This function is called when the top-level ErrorBoundary catches an error.
 * It logs the error for debugging and can be extended to send errors to
 * monitoring services like Sentry in production.
 * 
 * @param error - The error that was thrown
 * @param errorInfo - Additional error information from React
 */
const handleAppError = (error: Error, errorInfo: any) => {
  // Log critical app errors for debugging
  console.error('Critical App Error:', error, errorInfo);
  
  // In production, send to error monitoring service
  if (import.meta.env.PROD) {
    // Example: Sentry.captureException(error, { contexts: { react: errorInfo } });
  }
};

/**
 * Main App Component
 * 
 * Sets up the complete application structure with:
 * 1. Top-level error boundary for critical error handling
 * 2. Context providers in proper hierarchy for state management
 * 3. React Router for navigation with protected routes
 * 4. Individual error boundaries for each page
 * 
 * Route Structure:
 * - /login (public) - Authentication page
 * - /dashboard (protected) - Main dashboard with metrics
 * - /patients (protected) - Patient management page
 * - /appointments (protected) - Appointment scheduling page
 * - / (redirect) - Redirects to dashboard
 * - * (catch-all) - Redirects unknown routes to dashboard
 */
function App() {
  return (
    <ErrorBoundary 
      onError={handleAppError}
      fallback={
        <div style={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <div>
            <h1 style={{ color: '#dc3545', marginBottom: '1rem' }}>
              Erro Crítico da Aplicação
            </h1>
            <p style={{ marginBottom: '2rem', color: '#6c757d' }}>
              A aplicação encontrou um erro crítico. Por favor, recarregue a página.
            </p>
            <button 
              onClick={() => window.location.reload()}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer'
              }}
            >
              Recarregar Aplicação
            </button>
          </div>
        </div>
      }
    >
      {/* Context Provider Hierarchy - Order is important! */}
      {/* AuthProvider: Manages authentication state and JWT tokens */}
      <AuthProvider>
        {/* PatientProvider: Manages patient data from external API */}
        <PatientProvider>
          {/* AppointmentProvider: Manages appointment data with localStorage */}
          <AppointmentProvider>
            {/* React Router: Handles navigation and routing */}
            <Router>
              <ErrorBoundary>
                <Routes>
                  {/* Public Routes - Accessible without authentication */}
                  <Route 
                    path="/login" 
                    element={
                      <ErrorBoundary>
                        <Login />
                      </ErrorBoundary>
                    } 
                  />
                  
                  {/* Protected Routes - Require authentication via PrivateRoute */}
                  {/* Dashboard: Main overview page with metrics */}
                  <Route
                    path="/dashboard"
                    element={
                      <PrivateRoute>
                        <MainLayout>
                          <ErrorBoundary>
                            <Dashboard />
                          </ErrorBoundary>
                        </MainLayout>
                      </PrivateRoute>
                    }
                  />
                  
                  {/* Patients: Patient management and listing */}
                  <Route
                    path="/patients"
                    element={
                      <PrivateRoute>
                        <MainLayout>
                          <ErrorBoundary>
                            <Patients />
                          </ErrorBoundary>
                        </MainLayout>
                      </PrivateRoute>
                    }
                  />
                  
                  {/* Appointments: Appointment scheduling and management */}
                  <Route
                    path="/appointments"
                    element={
                      <PrivateRoute>
                        <MainLayout>
                          <ErrorBoundary>
                            <Appointments />
                          </ErrorBoundary>
                        </MainLayout>
                      </PrivateRoute>
                    }
                  />
                  
                  {/* Default redirect to dashboard for authenticated users */}
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  
                  {/* Catch-all route - redirect unknown paths to dashboard */}
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </ErrorBoundary>
            </Router>
          </AppointmentProvider>
        </PatientProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;