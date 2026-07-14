import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, Play, HelpCircle, ShieldCheck, XCircle, Edit3, Filter } from 'lucide-react';

export default function ManajemenApproval() {
  const { 
    currentUser, prodi, fakultas, approvals, answers, updateFeedback, kelas, mataKuliah, dosen,
    approveGKM, rejectGKM, approveGPM, rejectGPM, releaseFinal,
    rejectGKMWithComment, submitUlangGKM, rejectGPMWithComment, submitUlangGPM
  } = useApp();

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectTargetId, setRejectTargetId] = useState('');
  const [rejectTargetType, setRejectTargetType] = useState('');
  const [revisionCommentText, setRevisionCommentText] = useState('');

  const handleRejectSubmit = () => {
    if (!revisionCommentText.trim()) {
      setError('Catatan revisi tidak boleh kosong!');
      return;
    }
    
    setError('');
    setSuccess('');
    
    if (rejectTargetType === 'gkm') {
      rejectGKMWithComment(rejectTargetId, revisionCommentText);
      setSuccess(`Program Studi berhasil ditolak dengan catatan revisi.`);
    } else if (rejectTargetType === 'gpm') {
      rejectGPMWithComment(rejectTargetId, revisionCommentText);
      setSuccess(`Fakultas berhasil ditolak dengan catatan revisi.`);
    }
    
    setRejectModalOpen(false);
    setRejectTargetId('');
    setRevisionCommentText('');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <span className="badge badge-success">Approved</span>;
      case 'revision':
        return <span className="badge badge-danger">Butuh Revisi</span>;
      case 'pending':
      default:
        return <span className="badge badge-warning">Menunggu Review</span>;
    }
  };

  const [selectedProdiId, setSelectedProdiId] = useState(
    currentUser.role === 'gkm' ? currentUser.prodiId : (prodi[0]?.id || '')
  );

  const [editingItem, setEditingItem] = useState(null);
  const [tempFeedback, setTempFeedback] = useState('');

  // Checks for Final Release
  const allProdiApproved = prodi.every(p => approvals.gkm[p.id]?.approved);
  const allFakultasApproved = fakultas.every(f => approvals.gpm[f.id]?.approved);
  const canReleaseFinal = allProdiApproved && allFakultasApproved;

  const handleRelease = () => {
    setError('');
    setSuccess('');
    try {
      releaseFinal();
      setSuccess('Hasil SPMI berhasil dirilis ke publik secara final!');
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Persetujuan Hasil Evaluasi</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Alur verifikasi berjenjang dari Gugus Kendali Mutu (GKM) tingkat Prodi hingga Gugus Penjaminan Mutu (GPM) tingkat Fakultas.</p>
      </div>

      {/* GKM Revision Notice */}
      {currentUser.role === 'gkm' && approvals.gkm[currentUser.prodiId]?.status === 'revision' && (
        <div className="glass-panel glow-danger animate-fade-in" style={{ padding: '1.25rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--accent-danger)', background: 'rgba(239, 68, 68, 0.05)' }}>
          <h4 style={{ color: 'var(--accent-danger)', fontWeight: 800, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.25rem' }}>
            <AlertTriangle size={16} />
            Pemberitahuan Revisi dari Fakultas (GPM) — Percobaan Ke-{approvals.gkm[currentUser.prodiId]?.revisionsCount || 1}
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Catatan Revisi: <strong>"{approvals.gkm[currentUser.prodiId]?.revisionComment}"</strong>
          </p>
          <button 
            onClick={() => {
              submitUlangGKM(currentUser.prodiId, currentUser.nama);
              setSuccess('Berhasil mengirimkan ulang hasil evaluasi prodi ke GPM!');
            }}
            className="btn btn-primary btn-sm animate-pulse"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            Perbaiki & Submit Ulang ke GPM
          </button>
        </div>
      )}

      {/* GPM Revision Notice */}
      {currentUser.role === 'gpm' && approvals.gpm[currentUser.fakultasId]?.status === 'revision' && (
        <div className="glass-panel glow-danger animate-fade-in" style={{ padding: '1.25rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--accent-danger)', background: 'rgba(239, 68, 68, 0.05)' }}>
          <h4 style={{ color: 'var(--accent-danger)', fontWeight: 800, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.25rem' }}>
            <AlertTriangle size={16} />
            Pemberitahuan Revisi dari Universitas (DPM) — Percobaan Ke-{approvals.gpm[currentUser.fakultasId]?.revisionsCount || 1}
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            Catatan Revisi: <strong>"{approvals.gpm[currentUser.fakultasId]?.revisionComment}"</strong>
          </p>
          <button 
            onClick={() => {
              submitUlangGPM(currentUser.fakultasId, currentUser.nama);
              setSuccess('Berhasil mengirimkan ulang hasil evaluasi fakultas ke DPM!');
            }}
            className="btn btn-primary btn-sm animate-pulse"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            Perbaiki & Submit Ulang ke DPM
          </button>
        </div>
      )}

      {success && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          backgroundColor: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          color: '#6ee7b7',
          fontSize: '0.875rem',
          marginBottom: '1.5rem'
        }}>
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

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
          <AlertTriangle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Visual Hierarchy Diagram */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifySelf: 'stretch', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: allProdiApproved ? 'var(--accent-success)' : 'rgba(99,102,241,0.1)',
            border: `2px solid ${allProdiApproved ? 'var(--accent-success)' : 'var(--border-color)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.5rem auto',
            color: allProdiApproved ? 'white' : 'var(--text-secondary)'
          }}>
            1
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Level GKM (Prodi)</span>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {allProdiApproved ? 'Semua Prodi Disetujui' : 'Ada Prodi Belum Disetujui'}
          </div>
        </div>

        <div style={{ height: '2px', width: '80px', backgroundColor: 'var(--border-color)', display: 'flex' }} />

        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: allFakultasApproved ? 'var(--accent-success)' : 'rgba(99,102,241,0.1)',
            border: `2px solid ${allFakultasApproved ? 'var(--accent-success)' : 'var(--border-color)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.5rem auto',
            color: allFakultasApproved ? 'white' : 'var(--text-secondary)'
          }}>
            2
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Level GPM (Fakultas)</span>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {allFakultasApproved ? 'Semua Fakultas Disetujui' : 'Ada Fakultas Belum Disetujui'}
          </div>
        </div>

        <div style={{ height: '2px', width: '80px', backgroundColor: 'var(--border-color)' }} />

        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: approvals.finalReleased ? 'var(--accent-success)' : 'rgba(99,102,241,0.1)',
            border: `2px solid ${approvals.finalReleased ? 'var(--accent-success)' : 'var(--border-color)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.5rem auto',
            color: approvals.finalReleased ? 'white' : 'var(--text-secondary)'
          }}>
            3
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Rilis Final Publik</span>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {approvals.finalReleased ? 'Hasil Sudah Rilis' : 'Belum Dirilis'}
          </div>
        </div>
      </div>

      {/* Moderation Widget for GKM and Admin */}
      {(currentUser.role === 'gkm' || currentUser.role === 'admin') && (
        (() => {
          const selectedProdiObj = prodi.find(p => p.id === selectedProdiId);
          if (!selectedProdiObj) return null;
          
          // Get all classes in this prodi
          const prodiKelas = kelas.filter(k => {
            const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
            return mk && mk.prodiId === selectedProdiId;
          });

          // Get all answers/evaluations for these classes
          const prodiEvaluations = answers.filter(ans => prodiKelas.some(k => k.id === ans.kelasId));

          return (
            <div className="glass-panel glow-indigo" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid rgba(135, 5, 255, 0.15)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Validasi Evaluasi & Moderasi Feedback
                  </span>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
                    Program Studi: {selectedProdiObj.nama}
                  </h2>
                </div>
                
                {/* Admin Selector for simulating other prodis */}
                {currentUser.role === 'admin' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Filter size={14} /> Pilih Prodi:
                    </span>
                    <select
                      className="form-input"
                      style={{ padding: '0.35rem 1.75rem 0.35rem 0.75rem', fontSize: '0.8rem', width: 'auto', height: 'auto', margin: 0 }}
                      value={selectedProdiId}
                      onChange={(e) => setSelectedProdiId(e.target.value)}
                    >
                      {prodi.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
                    </select>
                  </div>
                )}
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                Berikut adalah seluruh umpan balik (feedback) mentah mahasiswa secara anonim. Gugus Kendali Mutu (GKM) wajib melakukan peninjauan untuk menyaring typo, kata-kata kurang pantas, atau salah sasaran dosen/teori sebelum data diteruskan ke Fakultas.
              </p>

              {/* Table of feedbacks */}
              <div className="table-container" style={{ maxHeight: '350px', overflowY: 'auto', marginBottom: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <table className="custom-table" style={{ fontSize: '0.85rem', margin: 0 }}>
                  <thead>
                    <tr>
                      <th>Dosen / Mata Kuliah</th>
                      <th style={{ width: '120px', textAlign: 'center' }}>Automated Score</th>
                      <th>Umpan Balik Mahasiswa (Anonim)</th>
                      <th style={{ width: '100px', textAlign: 'center' }}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prodiEvaluations.length === 0 ? (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                          Belum ada evaluasi masuk dari mahasiswa untuk program studi ini.
                        </td>
                      </tr>
                    ) : (
                      prodiEvaluations.map((evalItem) => {
                        const k = prodiKelas.find(c => c.id === evalItem.kelasId);
                        const mkItem = k ? mataKuliah.find(m => m.id === k.mataKuliahId) : null;
                        const dsnItem = k ? dosen.find(d => d.id === k.dosenId) : null;
                        
                        // Calculate average score
                        const scores = Object.values(evalItem.answers);
                        const avgScore = scores.length > 0 
                          ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)
                          : '0.00';

                        return (
                          <tr key={`${evalItem.nim}-${evalItem.kelasId}`}>
                            <td>
                              <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{dsnItem?.nama || 'Belum diplot'}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{mkItem?.nama} (Kelas {k?.nama})</div>
                            </td>
                            <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--accent-secondary)' }}>
                              {avgScore} / 4.0
                            </td>
                            <td style={{ whiteSpace: 'normal', wordBreak: 'break-word', lineHeight: 1.4 }}>
                              {evalItem.feedback ? (
                                <span style={{ fontStyle: 'italic', color: 'var(--text-primary)' }}>"{evalItem.feedback}"</span>
                              ) : (
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>(Tidak ada umpan balik tertulis)</span>
                              )}
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <button
                                onClick={() => {
                                  setEditingItem(evalItem);
                                  setTempFeedback(evalItem.feedback || '');
                                }}
                                className="btn btn-secondary btn-sm"
                                style={{ padding: '0.35rem 0.5rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              >
                                <Edit3 size={12} />
                                Edit
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Setujui & Teruskan Button */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Status Verifikasi:</span>
                  {approvals.gkm[selectedProdiId]?.approved ? (
                    <span className="badge badge-success" style={{ marginLeft: '0.5rem', fontSize: '0.75rem' }}>
                      Terverifikasi GKM
                    </span>
                  ) : (
                    <span className="badge badge-warning" style={{ marginLeft: '0.5rem', fontSize: '0.75rem' }}>
                      Menunggu Verifikasi GKM
                    </span>
                  )}
                </div>

                {approvals.gkm[selectedProdiId]?.approved ? (
                  <button
                    onClick={() => {
                      rejectGKM(selectedProdiId);
                      setSuccess('Verifikasi GKM berhasil ditarik kembali.');
                    }}
                    className="btn btn-secondary"
                    style={{ color: 'var(--accent-danger)', fontSize: '0.8rem' }}
                  >
                    Tarik Verifikasi
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      approveGKM(selectedProdiId, currentUser.nama);
                      setSuccess('Hasil evaluasi prodi berhasil disetujui & diteruskan ke Fakultas (GPM)!');
                    }}
                    disabled={prodiEvaluations.length === 0}
                    className="btn btn-primary animate-pulse"
                    style={{
                      fontSize: '0.8rem',
                      padding: '0.6rem 1.2rem',
                      boxShadow: prodiEvaluations.length > 0 ? '0 4px 15px rgba(135, 5, 255, 0.25)' : 'none',
                      opacity: prodiEvaluations.length > 0 ? 1 : 0.5
                    }}
                  >
                    Setujui & Teruskan
                  </button>
                )}
              </div>
            </div>
          );
        })()
      )}

      {/* Feedback Moderation Dialog Modal */}
      {editingItem && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(9, 13, 22, 0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(5px)'
        }}>
          <div className="glass-panel animate-fade-in" style={{
            width: '100%',
            maxWidth: '500px',
            padding: '2rem',
            background: 'var(--bg-secondary)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0 }}>Sunting Umpan Balik (Moderasi GKM)</h3>
              <button 
                onClick={() => setEditingItem(null)} 
                style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <XCircle size={20} />
              </button>
            </div>
            
            <div style={{ marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem', fontWeight: 700, textTransform: 'uppercase' }}>Teks Asli Mahasiswa</span>
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                "{editingItem.feedback || 'Tidak ada teks feedback.'}"
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Koreksi Konteks Umpan Balik</label>
              <textarea
                className="form-input"
                rows={4}
                value={tempFeedback}
                onChange={(e) => setTempFeedback(e.target.value)}
                style={{ width: '100%', resize: 'vertical', fontSize: '0.85rem', padding: '0.5rem' }}
                placeholder="Edit teks feedback agar netral, sopan, dan relevan..."
              />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block', lineHeight: 1.3 }}>
                GKM menyunting teks ini agar profesional, netral, dan tepat sasaran tanpa mengubah kritik asli mahasiswa demi menghindari kesalahpahaman.
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
              <button onClick={() => setEditingItem(null)} className="btn btn-secondary btn-sm">Batal</button>
              <button
                onClick={() => {
                  updateFeedback(editingItem.nim, editingItem.kelasId, tempFeedback);
                  setEditingItem(null);
                  setSuccess('Umpan balik berhasil dimoderasi secara aman.');
                }}
                className="btn btn-primary btn-sm"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }} className="approval-grid">
        
        {/* Left Column: GKM (Prodi Level) Table */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
            1. Verifikasi Tingkat GKM (Program Studi)
          </h3>
          
          <div className="table-container">
            <table className="custom-table" style={{ fontSize: '0.85rem' }}>
              <thead>
                <tr>
                  <th>Nama Program Studi</th>
                  <th>Status GKM</th>
                  <th>Aksi Verifikasi</th>
                </tr>
              </thead>
              <tbody>
                {prodi.map(p => {
                  const app = approvals.gkm[p.id] || { approved: false };
                  const isMyProdi = currentUser.role === 'gkm' && currentUser.prodiId === p.id;
                  const canSimulate = currentUser.role === 'admin'; // admin can simulate everything

                  return (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 600 }}>{p.nama}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {getStatusBadge(app.status)}
                          {app.approved && (
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                              Oleh: {app.approvedBy}<br/>{formatDateTime(app.approvedAt)}
                            </span>
                          )}
                          {app.status === 'revision' && (
                            <div style={{ fontSize: '0.7rem', color: 'var(--accent-danger)', marginTop: '2px', maxWidth: '150px', whiteSpace: 'normal' }}>
                              Revisi #{app.revisionsCount || 1}<br/>
                              Ket: "{app.revisionComment}"
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          {/* GKM Action */}
                          {(isMyProdi || canSimulate) && (
                            app.status === 'approved' ? (
                              <button onClick={() => rejectGKM(p.id)} className="btn btn-secondary btn-sm" style={{ color: 'var(--accent-danger)' }}>
                                Batal
                              </button>
                            ) : (
                              <button onClick={() => approveGKM(p.id, currentUser.nama)} className="btn btn-success btn-sm">
                                {app.status === 'revision' ? 'Kirim Ulang' : 'Setujui'}
                              </button>
                            )
                          )}

                          {/* GPM Reject Action (Atasan) */}
                          {((currentUser.role === 'gpm' && currentUser.fakultasId === p.fakultasId) || canSimulate) && app.status === 'approved' && (
                            <button 
                              onClick={() => {
                                setRejectTargetId(p.id);
                                setRejectTargetType('gkm');
                                setRevisionCommentText('');
                                setRejectModalOpen(true);
                              }} 
                              className="btn btn-danger btn-sm"
                              style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                            >
                              Reject/Tolak
                            </button>
                          )}

                          {!(isMyProdi || canSimulate || (currentUser.role === 'gpm' && currentUser.fakultasId === p.fakultasId)) && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              Tidak ada aksi
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: GPM (Fakultas Level) Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
              2. Verifikasi Tingkat GPM (Fakultas)
            </h3>
            
            <div className="table-container">
              <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    <th>Fakultas</th>
                    <th>Status GPM</th>
                    <th>Aksi Verifikasi</th>
                  </tr>
                </thead>
                <tbody>
                  {fakultas.map(f => {
                    const app = approvals.gpm[f.id] || { approved: false };
                    const isMyFakultas = currentUser.role === 'gpm' && currentUser.fakultasId === f.id;
                    const canSimulate = currentUser.role === 'admin';

                    return (
                      <tr key={f.id}>
                        <td style={{ fontWeight: 600 }}>{f.nama}</td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {getStatusBadge(app.status)}
                            {app.approved && (
                              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                                Oleh: {app.approvedBy}<br/>{formatDateTime(app.approvedAt)}
                              </span>
                            )}
                            {app.status === 'revision' && (
                              <div style={{ fontSize: '0.7rem', color: 'var(--accent-danger)', marginTop: '2px', maxWidth: '150px', whiteSpace: 'normal' }}>
                                Revisi #{app.revisionsCount || 1}<br/>
                                Ket: "{app.revisionComment}"
                              </div>
                            )}
                          </div>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {/* GPM Action */}
                            {(isMyFakultas || canSimulate) && (
                              app.status === 'approved' ? (
                                <button onClick={() => rejectGPM(f.id)} className="btn btn-secondary btn-sm" style={{ color: 'var(--accent-danger)' }}>
                                  Batal
                                </button>
                              ) : (
                                <button onClick={() => approveGPM(f.id, currentUser.nama)} className="btn btn-success btn-sm">
                                  {app.status === 'revision' ? 'Kirim Ulang' : 'Setujui'}
                                </button>
                              )
                            )}

                            {/* DPM Reject Action (Atasan) */}
                            {(currentUser.role === 'dpm' || canSimulate) && app.status === 'approved' && (
                              <button 
                                onClick={() => {
                                  setRejectTargetId(f.id);
                                  setRejectTargetType('gpm');
                                  setRevisionCommentText('');
                                  setRejectModalOpen(true);
                                }} 
                                className="btn btn-danger btn-sm"
                                style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                              >
                                Reject/Tolak
                              </button>
                            )}

                            {!(isMyFakultas || canSimulate || currentUser.role === 'dpm') && (
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                Tidak ada aksi
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Special DPM Section: Final Release gate */}
          <div className="glass-panel glow-indigo" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              3. Rilis Hasil Akhir (Khusus DPM)
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Publikasikan hasil penilaian IKD dosen ke tingkat universitas. Tombol ini hanya dapat diaktifkan oleh Ketua DPM apabila seluruh tingkat Prodi (GKM) dan Fakultas (GPM) telah menyetujui seluruh data.
            </p>

            {approvals.finalReleased ? (
              <div style={{
                padding: '0.75rem',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '1px dashed var(--accent-success)',
                borderRadius: '8px',
                color: 'var(--accent-success)',
                fontWeight: 700,
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <ShieldCheck size={16} />
                Hasil SPMI Semester Ini Telah Dirilis Publik
              </div>
            ) : (() => {
              const isDpmOrAdmin = currentUser.role === 'dpm' || currentUser.role === 'admin';
              const finalBtnEnabled = canReleaseFinal && isDpmOrAdmin;

              return (
                <>
                  <button
                    onClick={handleRelease}
                    disabled={!finalBtnEnabled}
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      padding: '0.85rem',
                      boxShadow: finalBtnEnabled ? '0 4px 15px rgba(135, 5, 255, 0.3)' : 'none',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      opacity: finalBtnEnabled ? 1 : 0.5,
                      cursor: finalBtnEnabled ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Sahkan & Rilis Nilai Final
                  </button>

                  {!isDpmOrAdmin && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.35rem', marginTop: '0.75rem', fontSize: '0.7rem', color: 'var(--accent-warning)', textAlign: 'left' }}>
                      <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                      <span>
                        Hanya Ketua DPM (Dewan Penjaminan Mutu) yang berwenang melakukan pengesahan final.
                      </span>
                    </div>
                  )}

                  {isDpmOrAdmin && !canReleaseFinal && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.35rem', marginTop: '0.75rem', fontSize: '0.7rem', color: 'var(--accent-danger)', textAlign: 'left' }}>
                      <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                      <span>
                        Tombol terkunci. Masih terdapat Prodi (GKM) atau Fakultas (GPM) yang belum disetujui.
                      </span>
                    </div>
                  )}
                </>
              );
            })()}
          </div>

        </div>

      </div>

      {/* Reject Reason Modal */}
      {rejectModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(9, 13, 22, 0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(5px)'
        }}>
          <div className="glass-panel animate-fade-in" style={{
            width: '100%',
            maxWidth: '500px',
            padding: '2rem',
            background: 'var(--bg-secondary)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
            borderTop: '4px solid var(--accent-danger)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle color="var(--accent-danger)" size={20} />
                Tolak & Kirim Catatan Revisi
              </h3>
              <button 
                onClick={() => {
                  setRejectModalOpen(false);
                  setRejectTargetId('');
                }} 
                style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <XCircle size={20} />
              </button>
            </div>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.4 }}>
              Anda menolak usulan hasil evaluasi untuk <strong>{
                rejectTargetType === 'gkm' 
                  ? prodi.find(p => p.id === rejectTargetId)?.nama 
                  : fakultas.find(f => f.id === rejectTargetId)?.nama
              }</strong>. Silakan masukkan alasan penolakan dan instruksi perbaikan (Catatan Revisi) di bawah ini.
            </p>

            <div className="form-group">
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Catatan Revisi / Alasan Penolakan</label>
              <textarea
                className="form-input"
                rows={4}
                value={revisionCommentText}
                onChange={(e) => setRevisionCommentText(e.target.value)}
                style={{ width: '100%', resize: 'vertical', fontSize: '0.85rem', padding: '0.5rem' }}
                placeholder="Tuliskan alasan penolakan secara spesifik (misal: terdapat feedback mahasiswa yang kurang pantas pada kelas X)..."
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => {
                  setRejectModalOpen(false);
                  setRejectTargetId('');
                }} 
                className="btn btn-secondary btn-sm"
              >
                Batal
              </button>
              <button
                onClick={handleRejectSubmit}
                className="btn btn-danger btn-sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                Kirim Penolakan (Reject)
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .approval-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
