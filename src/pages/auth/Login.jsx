import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { KeyRound, User, AlertCircle, Info, Shield, GraduationCap, Users } from 'lucide-react';
import iwuLogo from '../../assets/iwu.png';

export default function Login() {
  const { login, users } = useApp();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDemoAccounts, setShowDemoAccounts] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay for premium feel
    setTimeout(() => {
      try {
        const user = login(identifier, password);
        // Direct redirect based on role
        if (user.role === 'admin') {
          navigate('/admin/master-data');
        } else if (user.role === 'mahasiswa') {
          navigate('/mahasiswa/dashboard');
        } else if (user.role === 'dosen') {
          navigate(`/dosen/dashboard/${user.nidn}`);
        } else if (user.role === 'gkm' || user.role === 'gpm' || user.role === 'dpm') {
          navigate('/manajemen/dashboard');
        } else if (user.role === 'rektor') {
          navigate('/rektor/dashboard');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  const handleQuickLogin = (id, pwd) => {
    setIdentifier(id);
    setPassword(pwd);
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'radial-gradient(circle at 10% 20%, rgba(135, 5, 255, 0.12) 0%, rgba(6, 2, 12, 1) 90.2%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Blur Spheres */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'rgba(135, 5, 255, 0.12)',
        filter: 'blur(100px)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'rgba(91, 0, 176, 0.12)',
        filter: 'blur(100px)',
        zIndex: 0
      }} />

      <div style={{ width: '100%', maxWidth: '960px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', zIndex: 10, alignItems: 'center' }} className="login-grid">

        {/* Left Side: Brand Visuals */}
        <div className="hide-mobile" style={{ color: 'white', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <img 
              src={iwuLogo} 
              alt="Logo Universitas Wanita Internasional" 
              style={{ width: '48px', height: '48px', objectFit: 'contain' }} 
            />
            <span style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-1px' }}>
              SPMI<span style={{ color: 'var(--accent-primary)' }}> <br />Universitas Wanita Internasional</span>
            </span>
          </div>

          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '1.5rem', color: '#fff', textAlign: 'left' }}>
            Sistem Penjaminan Mutu Internal
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            Platform evaluasi akademik terpusat untuk memantau, menganalisis, dan meningkatkan kualitas pembelajaran di seluruh Program Studi.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '8px', color: 'var(--accent-primary)' }}>
                <Shield size={20} />
              </div>
              <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Autentikasi Terproteksi & Penilaian Anonim</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ background: 'rgba(6, 182, 212, 0.2)', padding: '0.5rem', borderRadius: '8px', color: 'var(--accent-secondary)' }}>
                <GraduationCap size={20} />
              </div>
              <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Desain Khusus Mobile-Responsive Mahasiswa</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.5rem', borderRadius: '8px', color: 'var(--accent-success)' }}>
                <Users size={20} />
              </div>
              <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Integrasi Dasbor Agregat Dosen & Manajemen</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel glow-indigo" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Selamat Datang</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Masukkan NIDN/NIM dan kata sandi untuk masuk ke dasbor Anda.</p>
            </div>

            {error && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                color: '#fca5a5',
                fontSize: '0.875rem',
                marginBottom: '1.5rem'
              }}>
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ position: 'relative' }}>
                <label className="form-label">NIDN / NIM</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    required
                    placeholder="Masukkan NIM atau NIDN"
                    className="form-input"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ position: 'relative', marginBottom: '2rem' }}>
                <label className="form-label">Kata Sandi</label>
                <div style={{ position: 'relative' }}>
                  <KeyRound size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    required
                    placeholder="Masukkan Kata Sandi"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.85rem' }}
              >
                {loading ? 'Menghubungkan...' : 'Masuk ke Dasbor'}
              </button>
            </form>
          </div>

          {/* Quick Login Accounts list for test evaluation */}
          {showDemoAccounts ? (
            <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Info size={14} className="text-indigo" />
                  Akun Demo (Password: 123)
                </span>
                <button onClick={() => setShowDemoAccounts(false)} style={{ color: 'var(--text-muted)' }}>Sembunyikan</button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button onClick={() => handleQuickLogin('10120001', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem' }}>
                  🎓 Mahasiswa (Rian) - 10120001
                </button>
                <button onClick={() => handleQuickLogin('111111', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem' }}>
                  👨‍🏫 Dosen (Budi) - 111111
                </button>
                <button onClick={() => handleQuickLogin('gkm1', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem' }}>
                  🔍 GKM Teknik - gkm1
                </button>
                <button onClick={() => handleQuickLogin('gpm1', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem' }}>
                  📊 GPM Teknik - gpm1
                </button>
                <button onClick={() => handleQuickLogin('dpm', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem', gridColumn: 'span 2' }}>
                  🏛️ DPM Universitas - dpm
                </button>
                <button onClick={() => handleQuickLogin('rektor', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem', gridColumn: 'span 2' }}>
                  👑 Rektor / Warek - rektor
                </button>
                <button onClick={() => handleQuickLogin('admin', '123')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', fontSize: '0.75rem', padding: '0.4rem 0.6rem', gridColumn: 'span 2' }}>
                  ⚙️ Super Admin - admin
                </button>
              </div>
            </div>
          ) : (
            <button onClick={() => setShowDemoAccounts(true)} className="btn btn-secondary btn-sm animate-fade-in" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Info size={14} className="text-indigo" />
              Tampilkan Akun Demo
            </button>
          )}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .login-grid {
            grid-template-columns: 1fr !important;
          }
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
