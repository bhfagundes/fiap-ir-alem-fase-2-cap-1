import React, { useMemo } from 'react';
import { MetricCard } from './MetricCard';
import styles from '../styles/PatientStats.module.css';

interface PatientStatsProps {
  stats: {
    total: number;
    riskStats: {
      low: number;
      medium: number;
      high: number;
    };
    genderStats: {
      male: number;
      female: number;
      other: number;
    };
    ageGroups: {
      children: number;
      adults: number;
      seniors: number;
    };
  };
  loading?: boolean;
}

export const PatientStats: React.FC<PatientStatsProps> = React.memo(({ stats, loading = false }) => {
  const riskPercentages = useMemo(() => {
    if (stats.total === 0) return { low: 0, medium: 0, high: 0 };
    
    return {
      low: Math.round((stats.riskStats.low / stats.total) * 100),
      medium: Math.round((stats.riskStats.medium / stats.total) * 100),
      high: Math.round((stats.riskStats.high / stats.total) * 100),
    };
  }, [stats]);

  const genderPercentages = useMemo(() => {
    if (stats.total === 0) return { male: 0, female: 0, other: 0 };
    
    return {
      male: Math.round((stats.genderStats.male / stats.total) * 100),
      female: Math.round((stats.genderStats.female / stats.total) * 100),
      other: Math.round((stats.genderStats.other / stats.total) * 100),
    };
  }, [stats]);

  const agePercentages = useMemo(() => {
    if (stats.total === 0) return { children: 0, adults: 0, seniors: 0 };
    
    return {
      children: Math.round((stats.ageGroups.children / stats.total) * 100),
      adults: Math.round((stats.ageGroups.adults / stats.total) * 100),
      seniors: Math.round((stats.ageGroups.seniors / stats.total) * 100),
    };
  }, [stats]);

  return (
    <div className={styles.patientStats}>
      <div className={styles.statsGrid}>
        {/* Total Patients */}
        <MetricCard
          title="Total de Pacientes"
          value={stats.total}
          icon="👥"
          loading={loading}
          subtitle="Pacientes cadastrados"
        />

        {/* High Risk Patients */}
        <MetricCard
          title="Alto Risco"
          value={stats.riskStats.high}
          icon="🔴"
          loading={loading}
          subtitle={`${riskPercentages.high}% do total`}
        />

        {/* Medium Risk Patients */}
        <MetricCard
          title="Risco Médio"
          value={stats.riskStats.medium}
          icon="🟡"
          loading={loading}
          subtitle={`${riskPercentages.medium}% do total`}
        />

        {/* Low Risk Patients */}
        <MetricCard
          title="Baixo Risco"
          value={stats.riskStats.low}
          icon="🟢"
          loading={loading}
          subtitle={`${riskPercentages.low}% do total`}
        />
      </div>

      <div className={styles.detailedStats}>
        {/* Gender Distribution */}
        <div className={styles.statCard}>
          <h4 className={styles.statTitle}>Distribuição por Gênero</h4>
          <div className={styles.statItems}>
            <div className={styles.statItem}>
              <span className={styles.statIcon}>👨</span>
              <span className={styles.statLabel}>Masculino</span>
              <span className={styles.statValue}>{stats.genderStats.male}</span>
              <span className={styles.statPercentage}>({genderPercentages.male}%)</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statIcon}>👩</span>
              <span className={styles.statLabel}>Feminino</span>
              <span className={styles.statValue}>{stats.genderStats.female}</span>
              <span className={styles.statPercentage}>({genderPercentages.female}%)</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statIcon}>👤</span>
              <span className={styles.statLabel}>Não informado</span>
              <span className={styles.statValue}>{stats.genderStats.other}</span>
              <span className={styles.statPercentage}>({genderPercentages.other}%)</span>
            </div>
          </div>
        </div>

        {/* Age Groups */}
        <div className={styles.statCard}>
          <h4 className={styles.statTitle}>Faixas Etárias</h4>
          <div className={styles.statItems}>
            <div className={styles.statItem}>
              <span className={styles.statIcon}>👶</span>
              <span className={styles.statLabel}>Crianças (0-17)</span>
              <span className={styles.statValue}>{stats.ageGroups.children}</span>
              <span className={styles.statPercentage}>({agePercentages.children}%)</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statIcon}>👨‍💼</span>
              <span className={styles.statLabel}>Adultos (18-64)</span>
              <span className={styles.statValue}>{stats.ageGroups.adults}</span>
              <span className={styles.statPercentage}>({agePercentages.adults}%)</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statIcon}>👴</span>
              <span className={styles.statLabel}>Idosos (65+)</span>
              <span className={styles.statValue}>{stats.ageGroups.seniors}</span>
              <span className={styles.statPercentage}>({agePercentages.seniors}%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

PatientStats.displayName = 'PatientStats';