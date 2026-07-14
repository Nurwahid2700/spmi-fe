import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Database, 
  FileSpreadsheet, 
  Users, 
  BarChart3, 
  CheckSquare, 
  FileText, 
  LayoutDashboard, 
  BookOpen,
  CalendarClock
} from 'lucide-react';

export default function Sidebar() {
  const { currentUser } = useApp();

  if (!currentUser) return null;
  const { role } = currentUser;

  // Define links based on roles
  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { to: '/admin/master-data', label: 'Master Data', icon: <Database size={20} /> },
          { to: '/admin/form-builder', label: 'Form Builder', icon: <FileSpreadsheet size={20} /> },
          { to: '/admin/users', label: 'Kelola Pengguna', icon: <Users size={20} /> },
          { to: '/admin/siklus', label: 'Siklus Akademik', icon: <CalendarClock size={20} /> }
        ];
      case 'gkm':
      case 'gpm':
      case 'dpm':
        return [
          { to: '/manajemen/dashboard', label: 'Beranda Agregat', icon: <BarChart3 size={20} /> },
          { to: '/manajemen/approval', label: 'Persetujuan / Approval', icon: <CheckSquare size={20} /> },
          { to: '/manajemen/laporan', label: 'Laporan Evaluasi', icon: <FileText size={20} /> }
        ];
      case 'dosen':
        return [
          { to: '/dosen/dashboard', label: 'Dashboard Dosen', icon: <LayoutDashboard size={20} /> }
        ];
      case 'mahasiswa':
        return [
          { to: '/mahasiswa/dashboard', label: 'Kuesioner Kuliah', icon: <BookOpen size={20} /> }
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  if (links.length === 0) return null;

  return (
    <aside className="glass-panel" style={{
      width: '260px',
      borderRadius: 'var(--border-radius-lg)',
      padding: '1.5rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      margin: '0 0 0 1.5rem',
      height: 'calc(100vh - 150px)',
      position: 'sticky',
      top: '100px',
      zIndex: 90
    }}>
      <div style={{ padding: '0 0.5rem 1rem 0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.1em', fontWeight: 700 }}>
          Menu Navigasi
        </h3>
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              justifyContent: 'flex-start',
              padding: '0.75rem 1rem',
              width: '100%',
              fontSize: '0.9rem',
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              transition: 'all 0.2s'
            }}
          >
            {({ isActive }) => (
              <span style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.75rem',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500
              }}>
                <span style={{ color: isActive ? '#fff' : 'var(--accent-primary)' }}>{link.icon}</span>
                {link.label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div style={{ padding: '1rem 0.5rem 0', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        SPMI Portal v1.0.0
      </div>
    </aside>
  );
}
