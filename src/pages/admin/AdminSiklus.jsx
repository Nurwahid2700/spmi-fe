import React from 'react';
import { useApp } from '../../context/AppContext';
import { CalendarClock, ShieldAlert, Power } from 'lucide-react';

export default function AdminSiklus() {
  const { siklusAktif, toggleSiklus } = useApp();

  return (
    <div className="page-container animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Manajemen Siklus Akademik</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Buka atau tutup periode pengisian kuesioner evaluasi dosen oleh mahasiswa secara global.</p>
      </div>

      <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          backgroundColor: siklusAktif ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: siklusAktif ? 'var(--accent-success)' : 'var(--accent-danger)',
          marginBottom: '1.5rem',
          boxShadow: siklusAktif ? '0 0 20px rgba(16, 185, 129, 0.3)' : '0 0 20px rgba(239, 68, 68, 0.3)'
        }}>
          <CalendarClock size={40} />
        </div>

        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>
          Siklus Evaluasi Semester Ini
        </h2>
        
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0 1.5rem 0', padding: '0.5rem 1rem', borderRadius: '20px', backgroundColor: siklusAktif ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: siklusAktif ? 'var(--accent-success)' : 'var(--accent-danger)', animation: siklusAktif ? 'pulse 2s infinite' : 'none' }}></div>
          <span style={{ fontWeight: 700, color: siklusAktif ? 'var(--accent-success)' : 'var(--accent-danger)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
            {siklusAktif ? 'Sedang Berlangsung (DIBUKA)' : 'Siklus Ditutup (TERKUNCI)'}
          </span>
        </div>

        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
          {siklusAktif 
            ? "Mahasiswa saat ini memiliki hak akses penuh untuk mengisi kuesioner pada akun masing-masing. Matikan siklus ini jika periode evaluasi telah berakhir untuk mencegah manipulasi data."
            : "Akses pengisian kuesioner mahasiswa sedang dikunci oleh sistem. Nyalakan siklus untuk memberikan akses pengisian secara serentak di seluruh program studi."}
        </p>

        <button
          onClick={() => {
            if (window.confirm(siklusAktif ? "Yakin ingin menutup siklus evaluasi? Mahasiswa tidak akan bisa mengisi form lagi." : "Yakin ingin membuka siklus evaluasi?")) {
              toggleSiklus();
            }
          }}
          className={`btn ${siklusAktif ? 'btn-danger' : 'btn-success'}`}
          style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem', borderRadius: '12px' }}
        >
          <Power size={22} />
          {siklusAktif ? 'Tutup Akses Evaluasi' : 'Buka Akses Evaluasi'}
        </button>

        {!siklusAktif && (
          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.05)', borderRadius: '8px', border: '1px dashed rgba(239, 68, 68, 0.3)', display: 'flex', gap: '0.75rem', textAlign: 'left' }}>
            <ShieldAlert size={24} style={{ color: 'var(--accent-danger)', flexShrink: 0 }} />
            <div>
              <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--accent-danger)', marginBottom: '0.25rem' }}>Gatekeeper Aktif</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tidak ada satupun entitas mahasiswa yang dapat melihat atau mengakses form evaluasi di dashboard mereka selama sakelar ini mati.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
