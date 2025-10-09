import { Patient } from '../types/patient';
import { Appointment, AppointmentStatus, AppointmentType } from '../types/appointment';

export interface DashboardMetrics {
  totalPatients: number;
  totalAppointments: number;
  scheduledAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  recentAppointments: number;
  appointmentsByType: {
    consultation: number;
    exam: number;
    followUp: number;
  };
  upcomingAppointments: Appointment[];
}

export interface MetricTrend {
  value: number;
  isPositive: boolean;
}

/**
 * Dashboard service for calculating metrics and statistics
 * Computes metrics from patient and appointment data
 */
export class DashboardService {
  /**
   * Calculate comprehensive dashboard metrics
   */
  static calculateMetrics(patients: Patient[], appointments: Appointment[]): DashboardMetrics {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    // Filter recent appointments (last 7 days)
    const recentAppointments = appointments.filter(appointment => {
      const appointmentDate = new Date(appointment.date);
      return appointmentDate >= sevenDaysAgo && appointmentDate <= now;
    });

    // Filter upcoming appointments (next 30 days)
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const upcomingAppointments = appointments
      .filter(appointment => {
        const appointmentDate = new Date(appointment.date);
        return appointmentDate > now && 
               appointmentDate <= thirtyDaysFromNow &&
               appointment.status === AppointmentStatus.SCHEDULED;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5); // Get next 5 upcoming appointments

    // Count appointments by status
    const scheduledCount = appointments.filter(apt => apt.status === AppointmentStatus.SCHEDULED).length;
    const completedCount = appointments.filter(apt => apt.status === AppointmentStatus.COMPLETED).length;
    const cancelledCount = appointments.filter(apt => apt.status === AppointmentStatus.CANCELLED).length;

    // Count appointments by type
    const appointmentsByType = {
      consultation: appointments.filter(apt => apt.type === AppointmentType.CONSULTATION).length,
      exam: appointments.filter(apt => apt.type === AppointmentType.EXAM).length,
      followUp: appointments.filter(apt => apt.type === AppointmentType.FOLLOW_UP).length,
    };

    return {
      totalPatients: patients.length,
      totalAppointments: appointments.length,
      scheduledAppointments: scheduledCount,
      completedAppointments: completedCount,
      cancelledAppointments: cancelledCount,
      recentAppointments: recentAppointments.length,
      appointmentsByType,
      upcomingAppointments,
    };
  }

  /**
   * Calculate patient growth trend (mock calculation for demo)
   */
  static calculatePatientTrend(): MetricTrend {
    // Mock trend calculation - in real app this would compare with historical data
    const mockGrowthRate = Math.floor(Math.random() * 20) - 5; // -5% to +15%
    return {
      value: Math.abs(mockGrowthRate),
      isPositive: mockGrowthRate >= 0,
    };
  }

  /**
   * Calculate appointment trend (mock calculation for demo)
   */
  static calculateAppointmentTrend(): MetricTrend {
    // Mock trend calculation - in real app this would compare with previous period
    const mockGrowthRate = Math.floor(Math.random() * 30) - 10; // -10% to +20%
    return {
      value: Math.abs(mockGrowthRate),
      isPositive: mockGrowthRate >= 0,
    };
  }

  /**
   * Get formatted metrics for display
   */
  static getFormattedMetrics(patients: Patient[], appointments: Appointment[]) {
    const metrics = this.calculateMetrics(patients, appointments);
    const patientTrend = this.calculatePatientTrend();
    const appointmentTrend = this.calculateAppointmentTrend();

    return {
      patients: {
        title: 'Total de Pacientes',
        value: metrics.totalPatients,
        icon: '👥',
        trend: patientTrend,
        subtitle: 'Pacientes cadastrados'
      },
      appointments: {
        title: 'Consultas Agendadas',
        value: metrics.scheduledAppointments,
        icon: '📅',
        trend: appointmentTrend,
        subtitle: 'Consultas pendentes'
      },
      completed: {
        title: 'Consultas Realizadas',
        value: metrics.completedAppointments,
        icon: '✅',
        subtitle: 'Consultas finalizadas'
      },
      recent: {
        title: 'Atividade Recente',
        value: metrics.recentAppointments,
        icon: '📊',
        subtitle: 'Últimos 7 dias'
      }
    };
  }

  /**
   * Get appointment statistics for charts/graphs
   */
  static getAppointmentStats(appointments: Appointment[]) {
    const metrics = this.calculateMetrics([], appointments);
    
    return {
      byStatus: [
        { label: 'Agendadas', value: metrics.scheduledAppointments, color: '#3b82f6' },
        { label: 'Realizadas', value: metrics.completedAppointments, color: '#10b981' },
        { label: 'Canceladas', value: metrics.cancelledAppointments, color: '#ef4444' },
      ],
      byType: [
        { label: 'Consultas', value: metrics.appointmentsByType.consultation, color: '#8b5cf6' },
        { label: 'Exames', value: metrics.appointmentsByType.exam, color: '#f59e0b' },
        { label: 'Retornos', value: metrics.appointmentsByType.followUp, color: '#06b6d4' },
      ]
    };
  }

  /**
   * Check if metrics indicate healthy system status
   */
  static getSystemHealth(patients: Patient[], appointments: Appointment[]): {
    status: 'healthy' | 'warning' | 'critical';
    message: string;
  } {
    const metrics = this.calculateMetrics(patients, appointments);
    
    if (metrics.totalPatients === 0) {
      return {
        status: 'critical',
        message: 'Nenhum paciente cadastrado no sistema'
      };
    }
    
    if (metrics.scheduledAppointments === 0) {
      return {
        status: 'warning',
        message: 'Nenhuma consulta agendada'
      };
    }
    
    const cancellationRate = metrics.totalAppointments > 0 
      ? (metrics.cancelledAppointments / metrics.totalAppointments) * 100 
      : 0;
    
    if (cancellationRate > 30) {
      return {
        status: 'warning',
        message: `Alta taxa de cancelamento: ${cancellationRate.toFixed(1)}%`
      };
    }
    
    return {
      status: 'healthy',
      message: 'Sistema funcionando normalmente'
    };
  }
}