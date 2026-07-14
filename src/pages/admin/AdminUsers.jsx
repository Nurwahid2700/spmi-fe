import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Ban, CheckCircle, Search, X, ShieldAlert, UserPlus } from 'lucide-react';

export default function AdminUsers() {
  const { users, addUser, toggleBlockUser, prodi, fakultas } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  // Add User Form State
  const [nama, setNama] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('123'); // Default password for simplicity
  const [role, setRole] = useState('mahasiswa');
  const [prodiId, setProdiId] = useState('');
  const [fakultasId, setFakultasId] = useState('');

  const openModal = () => {
    setNama('');
    setIdentifier('');
    setPassword('123');
    setRole('mahasiswa');
    setProdiId('');
    setFakultasId('');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      nama,
      identifier,
      password,
      role
    };

    if (role === 'mahasiswa') {
      newUser.nim = identifier;
      newUser.prodiId = prodiId;
    } else if (role === 'dosen') {
      newUser.nidn = identifier;
    } else if (role === 'gkm') {
      newUser.prodiId = prodiId;
    } else if (role === 'gpm') {
      newUser.fakultasId = fakultasId;
    }

    addUser(newUser);
    closeModal();
  };

  // Filtered Users
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.identifier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter ? u.role === roleFilter : true;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Kelola Akses Pengguna</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Pantau kredensial pengguna, tambahkan akun baru, dan blokir atau aktifkan akses mereka.</p>
        </div>
        <button onClick={openModal} className="btn btn-primary">
          <UserPlus size={18} />
          Tambah Pengguna
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{
        padding: '1rem',
        display: 'flex',
        gap: '1rem',
        marginBottom: '1.5rem',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Cari nama atau NIM/NIDN..."
            className="form-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Role Filter */}
        <div style={{ minWidth: '180px' }}>
          <select
            className="form-input"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">Semua Peran (Roles)</option>
            <option value="admin">Admin</option>
            <option value="mahasiswa">Mahasiswa</option>
            <option value="dosen">Dosen</option>
            <option value="gkm">GKM (Prodi)</option>
            <option value="gpm">GPM (Fakultas)</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Nama Pengguna</th>
                <th>NIM / NIDN</th>
                <th>Peran</th>
                <th>Status Akses</th>
                <th style={{ width: '150px', textAlign: 'center' }}>Aksi Blokir</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id} style={{ opacity: u.blocked ? 0.6 : 1 }}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.nama}</div>
                  </td>
                  <td>
                    <span className="badge badge-secondary">{u.identifier}</span>
                  </td>
                  <td>
                    <span className={`badge ${
                      u.role === 'admin' ? 'badge-indigo' :
                      u.role === 'mahasiswa' ? 'badge-cyan' :
                      u.role === 'dosen' ? 'badge-success' :
                      u.role === 'gkm' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    {u.blocked ? (
                      <span className="badge badge-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <ShieldAlert size={10} /> Terblokir
                      </span>
                    ) : (
                      <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <CheckCircle size={10} /> Aktif
                      </span>
                    )}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {u.identifier === 'admin' ? (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Proteksi Sistem</span>
                    ) : (
                      <button
                        onClick={() => toggleBlockUser(u.id)}
                        className={`btn btn-sm ${u.blocked ? 'btn-success' : 'btn-danger'}`}
                        style={{
                          width: '100px',
                          padding: '0.35rem 0.5rem',
                          fontSize: '0.75rem',
                          justifyContent: 'center'
                        }}
                      >
                        {u.blocked ? 'Buka Blokir' : 'Blokir'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD USER MODAL */}
      {modalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(9, 13, 22, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(4px)'
        }}>
          <div className="glass-panel animate-fade-in" style={{
            width: '100%',
            maxWidth: '500px',
            padding: '2rem',
            background: 'var(--bg-secondary)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
          }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Tambah Pengguna Baru</h3>
              <button onClick={closeModal} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Nama Pengguna</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan Nama Lengkap"
                  className="form-input"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">NIM / NIDN (Kredensial Login)</label>
                <input
                  type="text"
                  required
                  placeholder="NIM untuk Mahasiswa, NIDN untuk Dosen"
                  className="form-input"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="form-label">Kata Sandi Default</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">Peran (Role)</label>
                  <select
                    className="form-input"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="mahasiswa">Mahasiswa</option>
                    <option value="dosen">Dosen</option>
                    <option value="gkm">GKM (Prodi)</option>
                    <option value="gpm">GPM (Fakultas)</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              {/* Conditional parameters based on selected role */}
              {role === 'mahasiswa' && (
                <div className="form-group">
                  <label className="form-label">Program Studi</label>
                  <select
                    required
                    className="form-input"
                    value={prodiId}
                    onChange={(e) => setProdiId(e.target.value)}
                  >
                    <option value="">-- Pilih Program Studi --</option>
                    {prodi.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
                  </select>
                </div>
              )}

              {role === 'gkm' && (
                <div className="form-group">
                  <label className="form-label">Program Studi yang Dipantau</label>
                  <select
                    required
                    className="form-input"
                    value={prodiId}
                    onChange={(e) => setProdiId(e.target.value)}
                  >
                    <option value="">-- Pilih Program Studi --</option>
                    {prodi.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
                  </select>
                </div>
              )}

              {role === 'gpm' && (
                <div className="form-group">
                  <label className="form-label">Fakultas yang Dipantau</label>
                  <select
                    required
                    className="form-input"
                    value={fakultasId}
                    onChange={(e) => setFakultasId(e.target.value)}
                  >
                    <option value="">-- Pilih Fakultas --</option>
                    {fakultas.map(f => <option key={f.id} value={f.id}>{f.nama}</option>)}
                  </select>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={closeModal} className="btn btn-secondary">Batal</button>
                <button type="submit" className="btn btn-primary">Simpan Pengguna</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
