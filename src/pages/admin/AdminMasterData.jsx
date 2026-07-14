import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Edit2, Trash2, X, Database, BookOpen, User, Building, Folder } from 'lucide-react';

export default function AdminMasterData() {
  const {
    fakultas, prodi, dosen, mataKuliah, kelas,
    addFakultas, updateFakultas, deleteFakultas,
    addProdi, updateProdi, deleteProdi,
    addDosen, updateDosen, deleteDosen,
    addMataKuliah, updateMataKuliah, deleteMataKuliah,
    addKelas, updateKelas, deleteKelas
  } = useApp();

  const [activeTab, setActiveTab] = useState('fakultas');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form Fields State
  const [formData, setFormData] = useState({});

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({});
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Anti-symbol validation for strict data sanity
    if (activeTab === 'dosen') {
      const nidnClean = formData.nidn ? formData.nidn.trim() : '';
      if (/[^a-zA-Z0-9]/.test(nidnClean)) {
        alert('VALIDASI GAGAL: NIDN hanya boleh berisi angka dan huruf (anti-simbol).');
        return;
      }
    } else if (activeTab === 'matakuliah') {
      const kodeClean = formData.kode ? formData.kode.trim() : '';
      if (/[^a-zA-Z0-9]/.test(kodeClean)) {
        alert('VALIDASI GAGAL: Kode Mata Kuliah hanya boleh berisi angka dan huruf (anti-simbol).');
        return;
      }
    } else if (activeTab === 'kelas') {
      const namaClean = formData.nama ? formData.nama.trim() : '';
      if (/[^a-zA-Z0-9\-]/.test(namaClean)) {
        alert('VALIDASI GAGAL: Nama Kelas hanya boleh berisi angka, huruf, dan tanda hubung (-) (anti-simbol).');
        return;
      }
    }

    if (activeTab === 'fakultas') {
      if (editingItem) updateFakultas(editingItem.id, formData);
      else addFakultas(formData);
    } else if (activeTab === 'prodi') {
      if (editingItem) updateProdi(editingItem.id, formData);
      else addProdi(formData);
    } else if (activeTab === 'dosen') {
      if (editingItem) updateDosen(editingItem.id, formData);
      else addDosen(formData);
    } else if (activeTab === 'matakuliah') {
      if (editingItem) updateMataKuliah(editingItem.id, formData);
      else addMataKuliah(formData);
    } else if (activeTab === 'kelas') {
      if (editingItem) updateKelas(editingItem.id, formData);
      else addKelas(formData);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      if (activeTab === 'fakultas') deleteFakultas(id);
      else if (activeTab === 'prodi') deleteProdi(id);
      else if (activeTab === 'dosen') deleteDosen(id);
      else if (activeTab === 'matakuliah') deleteMataKuliah(id);
      else if (activeTab === 'kelas') deleteKelas(id);
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Master Data Akademik</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Kelola struktur fakultas, program studi, dosen, mata kuliah, dan kelas.</p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary">
          <Plus size={18} />
          Tambah Data
        </button>
      </div>

      {/* Tabs list */}
      <div className="glass-panel" style={{
        display: 'flex',
        padding: '0.35rem',
        gap: '0.25rem',
        marginBottom: '2rem',
        borderRadius: 'var(--border-radius-md)'
      }}>
        {[
          { key: 'fakultas', label: 'Fakultas', icon: <Building size={16} /> },
          { key: 'prodi', label: 'Program Studi', icon: <Folder size={16} /> },
          { key: 'dosen', label: 'Dosen', icon: <User size={16} /> },
          { key: 'matakuliah', label: 'Mata Kuliah', icon: <BookOpen size={16} /> },
          { key: 'kelas', label: 'Kelas', icon: <Database size={16} /> }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`btn btn-sm ${activeTab === tab.key ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              flex: 1,
              justifyContent: 'center',
              border: 'none',
              background: activeTab === tab.key ? 'var(--accent-primary)' : 'transparent',
              color: activeTab === tab.key ? 'white' : 'var(--text-secondary)',
              fontSize: '0.85rem'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* CRUD Tables */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div className="table-container">
          
          {activeTab === 'fakultas' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama Fakultas</th>
                  <th>Dekan</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {fakultas.map(f => (
                  <tr key={f.id}>
                    <td><span className="badge badge-indigo">{f.id}</span></td>
                    <td style={{ fontWeight: 600 }}>{f.nama}</td>
                    <td>{f.dekan || '-'}</td>
                    <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                      <button onClick={() => openEditModal(f)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }}><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(f.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'prodi' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama Program Studi</th>
                  <th>Fakultas</th>
                  <th>Kaprodi</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {prodi.map(p => {
                  const f = fakultas.find(fak => fak.id === p.fakultasId);
                  return (
                    <tr key={p.id}>
                      <td><span className="badge badge-indigo">{p.id}</span></td>
                      <td style={{ fontWeight: 600 }}>{p.nama}</td>
                      <td>{f?.nama || 'Tidak Diketahui'}</td>
                      <td>{p.kaprodi || '-'}</td>
                      <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button onClick={() => openEditModal(p)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }}><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(p.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeTab === 'dosen' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>NIDN</th>
                  <th>Nama Dosen</th>
                  <th>Program Studi</th>
                  <th>Email</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {dosen.map(d => {
                  const p = prodi.find(pr => pr.id === d.prodiId);
                  return (
                    <tr key={d.id}>
                      <td><span className="badge badge-cyan">{d.nidn}</span></td>
                      <td style={{ fontWeight: 600 }}>{d.nama}</td>
                      <td>{p?.nama || 'Tidak Diketahui'}</td>
                      <td>{d.email || '-'}</td>
                      <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button onClick={() => openEditModal(d)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }}><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(d.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeTab === 'matakuliah' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Kode MK</th>
                  <th>Nama Mata Kuliah</th>
                  <th>Prodi</th>
                  <th>SKS</th>
                  <th>Semester</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {mataKuliah.map(m => {
                  const p = prodi.find(pr => pr.id === m.prodiId);
                  return (
                    <tr key={m.id}>
                      <td><span className="badge badge-indigo">{m.kode}</span></td>
                      <td style={{ fontWeight: 600 }}>{m.nama}</td>
                      <td>{p?.nama || 'Tidak Diketahui'}</td>
                      <td>{m.sks} SKS</td>
                      <td>Semester {m.semester}</td>
                      <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button onClick={() => openEditModal(m)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }}><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(m.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeTab === 'kelas' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Kode Kelas</th>
                  <th>Nama Kelas</th>
                  <th>Mata Kuliah</th>
                  <th>Dosen Pengajar</th>
                  <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {kelas.map(k => {
                  const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
                  const dsn = dosen.find(d => d.id === k.dosenId);
                  return (
                    <tr key={k.id}>
                      <td><span className="badge badge-cyan">{k.id}</span></td>
                      <td style={{ fontWeight: 600 }}>{k.nama}</td>
                      <td>{mk?.nama || 'Tidak Diketahui'}</td>
                      <td>{dsn?.nama || 'Belum Diplot'}</td>
                      <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button onClick={() => openEditModal(k)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }}><Edit2 size={14} /></button>
                        <button onClick={() => handleDelete(k.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

        </div>
      </div>

      {/* CRUD MODAL DIALOG */}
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
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {editingItem ? 'Edit Data' : 'Tambah Data'} {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h3>
              <button onClick={closeModal} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit}>
              
              {/* Fakultas Form */}
              {activeTab === 'fakultas' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Nama Fakultas</label>
                    <input type="text" required name="nama" className="form-input" value={formData.nama || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nama Dekan</label>
                    <input type="text" required name="dekan" className="form-input" value={formData.dekan || ''} onChange={handleInputChange} />
                  </div>
                </>
              )}

              {/* Prodi Form */}
              {activeTab === 'prodi' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Nama Program Studi</label>
                    <input type="text" required name="nama" className="form-input" value={formData.nama || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Fakultas Induk</label>
                    <select required name="fakultasId" className="form-input" value={formData.fakultasId || ''} onChange={handleInputChange}>
                      <option value="">-- Pilih Fakultas --</option>
                      {fakultas.map(f => <option key={f.id} value={f.id}>{f.nama}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nama Kaprodi</label>
                    <input type="text" required name="kaprodi" className="form-input" value={formData.kaprodi || ''} onChange={handleInputChange} />
                  </div>
                </>
              )}

              {/* Dosen Form */}
              {activeTab === 'dosen' && (
                <>
                  <div className="form-group">
                    <label className="form-label">NIDN</label>
                    <input type="text" required name="nidn" className="form-input" value={formData.nidn || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nama Lengkap & Gelar</label>
                    <input type="text" required name="nama" className="form-input" value={formData.nama || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Program Studi</label>
                    <select required name="prodiId" className="form-input" value={formData.prodiId || ''} onChange={handleInputChange}>
                      <option value="">-- Pilih Program Studi --</option>
                      {prodi.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" required name="email" className="form-input" value={formData.email || ''} onChange={handleInputChange} />
                  </div>
                </>
              )}

              {/* Mata Kuliah Form */}
              {activeTab === 'matakuliah' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Kode Mata Kuliah</label>
                    <input type="text" required name="kode" className="form-input" value={formData.kode || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nama Mata Kuliah</label>
                    <input type="text" required name="nama" className="form-input" value={formData.nama || ''} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Program Studi</label>
                    <select required name="prodiId" className="form-input" value={formData.prodiId || ''} onChange={handleInputChange}>
                      <option value="">-- Pilih Program Studi --</option>
                      {prodi.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
                    </select>
                  </div>
                  <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label className="form-label">Jumlah SKS</label>
                      <input type="number" required min="1" max="6" name="sks" className="form-input" value={formData.sks || ''} onChange={handleInputChange} />
                    </div>
                    <div>
                      <label className="form-label">Semester</label>
                      <input type="number" required min="1" max="8" name="semester" className="form-input" value={formData.semester || ''} onChange={handleInputChange} />
                    </div>
                  </div>
                </>
              )}

              {/* Kelas Form */}
              {activeTab === 'kelas' && (() => {
                const selectedMk = mataKuliah.find(m => m.id === formData.mataKuliahId);
                const filteredDosen = selectedMk 
                  ? dosen.filter(d => d.prodiId === selectedMk.prodiId)
                  : dosen;

                return (
                  <>
                    <div className="form-group">
                      <label className="form-label">Nama Kelas (e.g. IF-4A)</label>
                      <input type="text" required name="nama" className="form-input" value={formData.nama || ''} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Mata Kuliah</label>
                      <select required name="mataKuliahId" className="form-input" value={formData.mataKuliahId || ''} onChange={handleInputChange}>
                        <option value="">-- Pilih Mata Kuliah --</option>
                        {mataKuliah.map(m => <option key={m.id} value={m.id}>{m.nama} ({m.kode})</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Dosen Pengajar {selectedMk && <span style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)' }}>(Terfilter Prodi)</span>}</label>
                      <select required name="dosenId" className="form-input" value={formData.dosenId || ''} onChange={handleInputChange}>
                        <option value="">-- Pilih Dosen Pengajar --</option>
                        {filteredDosen.map(d => <option key={d.id} value={d.id}>{d.nama} ({d.nidn})</option>)}
                      </select>
                    </div>
                  </>
                );
              })()}

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '2rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={closeModal} className="btn btn-secondary">Batal</button>
                <button 
                  type="submit" 
                  disabled={
                    activeTab === 'fakultas' ? (!formData.nama || !formData.dekan) :
                    activeTab === 'prodi' ? (!formData.nama || !formData.fakultasId || !formData.kaprodi) :
                    activeTab === 'dosen' ? (!formData.nidn || !formData.nama || !formData.prodiId || !formData.email) :
                    activeTab === 'matakuliah' ? (!formData.kode || !formData.nama || !formData.prodiId || !formData.sks || !formData.semester) :
                    activeTab === 'kelas' ? (!formData.nama || !formData.mataKuliahId || !formData.dosenId) :
                    true
                  } 
                  className="btn btn-primary"
                >
                  Simpan Perubahan
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
