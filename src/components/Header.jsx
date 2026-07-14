import React from 'react';
import { useApp } from '../context/AppContext';
import { LogOut, User, Shield, GraduationCap, FileText, BarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  if (!currentUser) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <span className="badge badge-indigo"><Shield size={12} className="inline mr-1" /> Admin</span>;
      case 'mahasiswa':
        return <span className="badge badge-cyan"><GraduationCap size={12} className="inline mr-1" /> Mahasiswa</span>;
      case 'dosen':
        return <span className="badge badge-success"><User size={12} className="inline mr-1" /> Dosen</span>;
      case 'gkm':
        return <span className="badge badge-warning"><FileText size={12} className="inline mr-1" /> GKM</span>;
      case 'gpm':
        return <span className="badge badge-danger"><BarChart size={12} className="inline mr-1" /> GPM</span>;
      case 'dpm':
        return <span className="badge badge-indigo"><Shield size={12} className="inline mr-1" /> DPM</span>;
      default:
        return <span className="badge badge-secondary">{role}</span>;
    }
  };

  return (
    <header className="glass-panel" style={{
      borderRadius: '0 0 var(--border-radius-lg) var(--border-radius-lg)',
      borderTop: 'none',
      padding: '0.75rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      width: '100%'
    }}>
      {/* Platform Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: 'white',
          fontSize: '0.9rem'
        }}>
          SP
        </div>
        <div>
          <span style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.5px' }}>
            SPMI<span style={{ color: 'var(--accent-primary)' }}>.univ</span>
          </span>
        </div>
      </div>

      {/* User Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderRight: '1px solid var(--border-color)', paddingRight: '1rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--bg-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border-color)',
            fontWeight: 'bold',
            color: 'var(--accent-primary)'
          }}>
            {currentUser.nama.charAt(0)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{currentUser.nama}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {currentUser.nim || currentUser.nidn || currentUser.identifier}
              {getRoleBadge(currentUser.role)}
            </span>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="btn btn-secondary btn-sm"
          style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-danger)' }}
          title="Keluar dari Akun"
        >
          <LogOut size={16} />
          <span className="hide-mobile" style={{ fontSize: '0.85rem' }}>Keluar</span>
        </button>
      </div>
    </header>
  );
}
