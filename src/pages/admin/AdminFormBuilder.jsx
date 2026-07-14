import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Edit2, Trash2, HelpCircle, Save, Settings, RefreshCw, X } from 'lucide-react';

export default function AdminFormBuilder() {
  const {
    questions, scale, setScale,
    addQuestion, updateQuestion, deleteQuestion
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  
  // Form State
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Pedagogik');

  const openAddModal = () => {
    setEditingQuestion(null);
    setText('');
    setCategory('Pedagogik');
    setModalOpen(true);
  };

  const openEditModal = (q) => {
    setEditingQuestion(q);
    setText(q.text);
    setCategory(q.category);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingQuestion(null);
    setText('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !text.trim()) {
      alert("Peringatan: Deskripsi pertanyaan tidak boleh dikosongkan!");
      return;
    }
    if (!category) {
      alert("Peringatan: Kategori pertanyaan wajib dipilih!");
      return;
    }

    if (editingQuestion) {
      updateQuestion(editingQuestion.id, { text, category });
    } else {
      addQuestion({ text, category });
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus pertanyaan ini? Tindakan ini akan mempengaruhi data evaluasi selanjutnya.')) {
      deleteQuestion(id);
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Manajemen Form Kuesioner</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Konfigurasi skala penilaian kuesioner dan buat butir pertanyaan evaluasi dosen.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }} className="form-builder-grid">
        
        {/* Left Column: Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Scale Config Card */}
          <div className="glass-panel glow-indigo" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
              <Settings size={18} className="text-indigo" />
              Skala Penilaian
            </h3>
            
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Pilih rentang bobot nilai kuesioner yang akan digunakan mahasiswa saat melakukan pengisian.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button
                type="button"
                onClick={() => setScale(3)}
                className={`btn ${scale === 3 ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.25rem',
                  border: scale === 3 ? 'none' : '1px solid var(--border-color)',
                  background: scale === 3 ? 'var(--accent-primary)' : 'transparent',
                }}
              >
                <span>Skala 1 - 3</span>
                <span className="badge" style={{
                  backgroundColor: scale === 3 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                  color: 'white'
                }}>
                  Aktif
                </span>
              </button>
              
              <button
                type="button"
                onClick={() => setScale(4)}
                className={`btn ${scale === 4 ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.25rem',
                  border: scale === 4 ? 'none' : '1px solid var(--border-color)',
                  background: scale === 4 ? 'var(--accent-primary)' : 'transparent',
                }}
              >
                <span>Skala 1 - 4</span>
                <span className="badge" style={{
                  backgroundColor: scale === 4 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)',
                  color: 'white'
                }}>
                  Aktif
                </span>
              </button>
            </div>

            <div style={{ marginTop: '1.25rem', padding: '0.75rem', backgroundColor: 'rgba(99, 102, 241, 0.05)', border: '1px dashed var(--border-focus)', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {scale === 3 ? (
                <strong>Skala 3 Terpilih:</strong>
              ) : (
                <strong>Skala 4 Terpilih:</strong>
              )}
              {scale === 3 ? ' Nilai berkisar antara 1 (Kurang), 2 (Cukup), dan 3 (Baik).' : ' Nilai berkisar antara 1 (Kurang), 2 (Cukup), 3 (Baik), dan 4 (Sangat Baik).'}
            </div>
          </div>

          {/* Form Statistics */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>Statistik Form</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Total Pertanyaan:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{questions.length} butir</strong>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Kategori Pedagogik:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{questions.filter(q => q.category === 'Pedagogik').length}</strong>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Kategori Kedisiplinan:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{questions.filter(q => q.category === 'Kedisiplinan').length}</strong>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Kategori Profesionalisme:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{questions.filter(q => q.category === 'Profesionalisme').length}</strong>
              </div>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Kategori Metodologi:</span>
                <strong style={{ color: 'var(--text-primary)' }}>{questions.filter(q => q.category === 'Metodologi').length}</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Questions List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Daftar Butir Pertanyaan</h3>
            <button onClick={openAddModal} className="btn btn-primary btn-sm">
              <Plus size={16} />
              Tambah Pertanyaan
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {questions.map((q, idx) => (
              <div 
                key={q.id} 
                className="glass-panel" 
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  borderLeft: '4px solid var(--accent-primary)'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{
                      background: 'var(--bg-tertiary)',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)'
                    }}>
                      {idx + 1}
                    </span>
                    <span className="badge badge-indigo" style={{ fontSize: '0.65rem' }}>{q.category}</span>
                  </div>
                  <p style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-primary)' }}>{q.text}</p>
                </div>
                
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <button onClick={() => openEditModal(q)} className="btn btn-secondary btn-sm" style={{ padding: '0.35rem' }} title="Edit"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(q.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }} title="Hapus"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* MODAL EDIT/ADD */}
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
                {editingQuestion ? 'Edit Pertanyaan' : 'Tambah Pertanyaan'}
              </h3>
              <button onClick={closeModal} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Kategori Pertanyaan</label>
                <select
                  required
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Pedagogik">Pedagogik (Kemampuan Mengajar)</option>
                  <option value="Kedisiplinan">Kedisiplinan (Ketepatan Waktu)</option>
                  <option value="Profesionalisme">Profesionalisme (Objektivitas Nilai)</option>
                  <option value="Metodologi">Metodologi (Media Pembelajaran)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Deskripsi Pertanyaan</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Masukkan deskripsi aspek penilaian..."
                  className="form-input"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '2rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={closeModal} className="btn btn-secondary">Batal</button>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} />
                  Simpan Pertanyaan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .form-builder-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
