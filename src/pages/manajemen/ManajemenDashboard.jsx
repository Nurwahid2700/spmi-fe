import React from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Legend } from 'recharts';
import { ShieldCheck, BarChart3, GraduationCap, Building2, HelpCircle } from 'lucide-react';

export default function ManajemenDashboard() {
  const { getAggregateStats, prodi, fakultas, approvals } = useApp();
  const { prodiStats, fakultasStats } = getAggregateStats();

  // Color palette for the charts
  const COLORS = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];

  // Count approvals status
  const gkmApprovedCount = Object.values(approvals.gkm).filter(v => v.approved).length;
  const totalProdi = prodi.length;
  const gpmApprovedCount = Object.values(approvals.gpm).filter(v => v.approved).length;
  const totalFakultas = fakultas.length;

  return (
    <div className="page-container animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Dashboard Penjaminan Mutu</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Ringkasan eksekutif hasil evaluasi dosen tingkat Program Studi dan Fakultas.</p>
      </div>

      {/* Aggregate Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.15)', borderRadius: '12px', width: '44px', height: '44px', display: 'flex', alignItems: 'center', color: 'var(--accent-primary)', justifyContent: 'center' }}>
            <GraduationCap size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Verifikasi GKM (Prodi)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              {gkmApprovedCount} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>dari {totalProdi} Prodi</span>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', borderRadius: '12px', width: '44px', height: '44px', display: 'flex', alignItems: 'center', color: 'var(--accent-secondary)', justifyContent: 'center' }}>
            <Building2 size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Verifikasi GPM (Fakultas)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              {gpmApprovedCount} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>dari {totalFakultas} Fakultas</span>
            </div>
          </div>
        </div>

        <div className="glass-panel glow-success" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', borderRadius: '12px', width: '44px', height: '44px', display: 'flex', alignItems: 'center', color: 'var(--accent-success)', justifyContent: 'center' }}>
            <ShieldCheck size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Status Publikasi Final</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: approvals.finalReleased ? 'var(--accent-success)' : 'var(--accent-warning)' }}>
              {approvals.finalReleased ? 'Sudah Rilis Final' : 'Draft / Verifikasi'}
            </div>
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }} className="manajemen-charts-grid">
        
        {/* Left Card: Bar Chart comparing Prodi */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={18} className="text-indigo" />
            Perbandingan Nilai Rata-Rata per Program Studi
          </h3>

          <div style={{ width: '100%', height: '300px', minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={prodiStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="prodiName" stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
                <YAxis domain={[1, 4]} stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Bar dataKey="average" radius={[6, 6, 0, 0]}>
                  {prodiStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Card: Pie Chart comparing Fakultas */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={18} className="text-indigo" />
            Distribusi Kualitas per Fakultas
          </h3>

          <div style={{ width: '100%', height: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fakultasStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="average"
                  nameKey="fakultasName"
                  label={({ name, value }) => `${value}`}
                >
                  {fakultasStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Skala Penilaian: 1.0 (Kurang) s/d 4.0 (Sangat Baik)
          </div>
        </div>

      </div>

      {/* Leaderboard Summary (Non-Technical Quality Indicators) */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem' }}>Analisis Capaian Mutu</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="manajemen-analysis-grid">
          
          <div style={{ padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '10px' }}>
            <h4 style={{ color: 'var(--accent-success)', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>Capaian Tertinggi</h4>
            {prodiStats.length > 0 ? (
              (() => {
                const maxProdi = [...prodiStats].sort((a,b) => b.average - a.average)[0];
                return (
                  <div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{maxProdi.prodiName}</span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      Memperoleh rata-rata nilai kuesioner tertinggi sebesar <strong>{maxProdi.average} / 4.0</strong>. Layanan akademik berjalan sangat baik.
                    </p>
                  </div>
                );
              })()
            ) : '-' }
          </div>

          <div style={{ padding: '1rem', backgroundColor: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.15)', borderRadius: '10px' }}>
            <h4 style={{ color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>Fokus Evaluasi</h4>
            {prodiStats.length > 0 ? (
              (() => {
                const minProdi = [...prodiStats].sort((a,b) => a.average - b.average)[0];
                return (
                  <div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{minProdi.prodiName}</span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      Memiliki rata-rata terendah yaitu <strong>{minProdi.average} / 4.0</strong>. Disarankan melakukan pendampingan pengajaran dosen.
                    </p>
                  </div>
                );
              })()
            ) : '-' }
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .manajemen-charts-grid {
            grid-template-columns: 1fr !important;
          }
          .manajemen-analysis-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
