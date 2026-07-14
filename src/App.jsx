import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, Outlet, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Login from './pages/auth/Login';
import MahasiswaDashboard from './pages/mahasiswa/MahasiswaDashboard';
import MahasiswaEvaluasi from './pages/mahasiswa/MahasiswaEvaluasi';
import AdminMasterData from './pages/admin/AdminMasterData';
import AdminFormBuilder from './pages/admin/AdminFormBuilder';
import AdminUsers from './pages/admin/AdminUsers';
import AdminSiklus from './pages/admin/AdminSiklus';
import DosenDashboard from './pages/dosen/DosenDashboard';
import ManajemenDashboard from './pages/manajemen/ManajemenDashboard';
import ManajemenApproval from './pages/manajemen/ManajemenApproval';
import ManajemenLaporan from './pages/manajemen/ManajemenLaporan';
import RektorDashboard from './pages/manajemen/RektorDashboard';
import { ShieldAlert, Moon } from 'lucide-react';

// Global Dark Mode Notice
function DarkModeNotice() {
  return (
    <div className="dark-mode-notice animate-fade-in" style={{
      position: 'fixed',
      bottom: '1rem',
      right: '1rem',
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border-color)',
      backdropFilter: 'blur(10px)',
      padding: '0.6rem 1.25rem',
      borderRadius: '999px',
      display: 'flex',
      alignItems: 'center',
      gap: '0.6rem',
      fontSize: '0.75rem',
      fontWeight: 600,
      color: 'var(--text-secondary)',
      zIndex: 9999,
      boxShadow: 'var(--shadow-md)',
      pointerEvents: 'none'
    }}>
      <Moon size={14} style={{ color: 'var(--accent-primary)' }} />
      <span>Disarankan menggunakan Mode Gelap (Dark Mode) perangkat untuk kenyamanan visual.</span>
    </div>
  );
}

// Protected Route Guard with Role Check
function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <AccessDenied />;
  }

  return children;
}

// Access Denied Screen
function AccessDenied() {
  const { currentUser, logout } = useApp();
  
  const getDashboardRedirect = () => {
    if (!currentUser) return '/login';
    if (currentUser.role === 'admin') return '/admin/master-data';
    if (currentUser.role === 'mahasiswa') return '/mahasiswa/dashboard';
    if (currentUser.role === 'dosen') return `/dosen/dashboard/${currentUser.nidn}`;
    if (currentUser.role === 'rektor') return '/rektor/dashboard';
    return '/manajemen/dashboard';
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="glass-panel glow-indigo animate-fade-in" style={{
        maxWidth: '500px',
        padding: '2.5rem',
        textAlign: 'center',
        borderTop: '4px solid var(--accent-danger)'
      }}>
        <ShieldAlert size={64} color="var(--accent-danger)" style={{ margin: '0 auto 1.5rem auto' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
          Akses Ditangguhkan
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem', lineHeight: 1.6 }}>
          Maaf, Anda tidak memiliki otoritas izin untuk melihat halaman ini. Silakan kembali ke dasbor Anda atau hubungi Administrator Sistem.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to={getDashboardRedirect()} className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
            Kembali ke Dasbor
          </Link>
          <button onClick={logout} className="btn btn-secondary" style={{ fontSize: '0.85rem', color: 'var(--accent-danger)' }}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

// Dosen Auto-redirect to their NIDN dashboard path
function DosenRedirect() {
  const { currentUser } = useApp();
  if (currentUser && currentUser.role === 'dosen') {
    return <Navigate to={`/dosen/dashboard/${currentUser.nidn}`} replace />;
  }
  return <Navigate to="/login" replace />;
}

// Layout Wrapper using Outlet for Nested Routing
function Layout() {
  const location = useLocation();
  const showSidebar = !location.pathname.startsWith('/mahasiswa') && !location.pathname.startsWith('/login');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <div className="dashboard-layout" style={{ flex: 1, paddingBottom: '3rem' }}>
        {showSidebar && <Sidebar />}
        <main style={{ flex: 1, minWidth: 0, padding: '0 1.5rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public login page */}
          <Route path="/login" element={<Login />} />

          {/* Logged in layout-wrapped routes */}
          <Route element={<Layout />}>
            
            {/* Student (Mobile-First) routes */}
            <Route path="/mahasiswa/dashboard" element={<ProtectedRoute allowedRoles={['mahasiswa']}><MahasiswaDashboard /></ProtectedRoute>} />
            <Route path="/mahasiswa/evaluasi/:kelasId" element={<ProtectedRoute allowedRoles={['mahasiswa']}><MahasiswaEvaluasi /></ProtectedRoute>} />

            {/* Admin (Sidebar layout) routes */}
            <Route path="/admin/master-data" element={<ProtectedRoute allowedRoles={['admin']}><AdminMasterData /></ProtectedRoute>} />
            <Route path="/admin/form-builder" element={<ProtectedRoute allowedRoles={['admin']}><AdminFormBuilder /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/siklus" element={<ProtectedRoute allowedRoles={['admin']}><AdminSiklus /></ProtectedRoute>} />

            {/* Dosen routes with privacy NIDN parameter */}
            <Route path="/dosen/dashboard" element={<ProtectedRoute allowedRoles={['dosen']}><DosenRedirect /></ProtectedRoute>} />
            <Route path="/dosen/dashboard/:nidn" element={<ProtectedRoute allowedRoles={['dosen']}><DosenDashboard /></ProtectedRoute>} />

            {/* Management GKM / GPM / DPM routes */}
            <Route path="/manajemen/dashboard" element={<ProtectedRoute allowedRoles={['gkm', 'gpm', 'dpm']}><ManajemenDashboard /></ProtectedRoute>} />
            <Route path="/manajemen/approval" element={<ProtectedRoute allowedRoles={['gkm', 'gpm', 'dpm']}><ManajemenApproval /></ProtectedRoute>} />
            <Route path="/manajemen/laporan" element={<ProtectedRoute allowedRoles={['gkm', 'gpm', 'dpm']}><ManajemenLaporan /></ProtectedRoute>} />

            {/* Rektor / Warek routes */}
            <Route path="/rektor/dashboard" element={<ProtectedRoute allowedRoles={['rektor']}><RektorDashboard /></ProtectedRoute>} />

          </Route>

          {/* Global redirects */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        
        <DarkModeNotice />
      </Router>
    </AppProvider>
  );
}
