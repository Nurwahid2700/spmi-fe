import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle, Clock, Award, ArrowRight, Play, Lock } from 'lucide-react';

export default function MahasiswaDashboard() {
  const { currentUser, kelas, mataKuliah, dosen, isEvaluated, siklusAktif } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('daftar');

  if (!currentUser || currentUser.role !== 'mahasiswa') {
    return <div className="page-container">Akses Ditolak. Halaman ini hanya untuk Mahasiswa.</div>;
  }

  // Get classes for this student's prodi
  const studentProdiId = currentUser.prodiId;
  const studentKelasList = kelas.filter(k => {
    const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
    return mk && mk.prodiId === studentProdiId;
  });

  const totalCourses = studentKelasList.length;
  const evaluatedCount = studentKelasList.filter(k => isEvaluated(currentUser.nim, k.id)).length;
  const remainingCount = totalCourses - evaluatedCount;

  return (
    <div style={{
      maxWidth: '600px', // Mobile-First focused layout
      margin: '0 auto',
      padding: '1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem'
    }}>
      {/* Welcome & Stats Banner */}
      <div className="glass-panel glow-indigo animate-fade-in" style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(6, 182, 212, 0.05))',
        border: '1px solid rgba(99, 102, 241, 0.3)'
      }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', fontWeight: 700, textTransform: 'uppercase' }}>
          Portal Evaluasi Mahasiswa
        </span>
        <h2 style={{ fontSize: '1.5rem', margin: '0.25rem 0 0.75rem 0', fontWeight: 800 }}>
          Halo, {currentUser.nama}!
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          Tugas Anda adalah menilai kinerja Dosen pengajar di semester ini guna meningkatkan kualitas akademik universitas.
        </p>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', textAlign: 'center' }}>
          <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.75rem 0.5rem', borderRadius: '10px' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{totalCourses}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total MK</div>
          </div>
          <div style={{ background: 'rgba(16, 185, 129, 0.08)', padding: '0.75rem 0.5rem', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-success)' }}>{evaluatedCount}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Selesai</div>
          </div>
          <div style={{ background: 'rgba(245, 158, 11, 0.08)', padding: '0.75rem 0.5rem', borderRadius: '10px', border: '1px solid rgba(245, 158, 11, 0.15)' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-warning)' }}>{remainingCount}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Belum</div>
          </div>
        </div>
      </div>

      {!siklusAktif && (
        <div className="animate-fade-in" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--accent-danger)', padding: '1rem', borderRadius: '12px', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
          <Lock size={20} style={{ color: 'var(--accent-danger)', flexShrink: 0, marginTop: '0.1rem' }} />
          <div>
            <strong style={{ display: 'block', color: 'var(--accent-danger)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>SIKLUS EVALUASI DITUTUP</strong>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Sistem pengisian kuesioner sedang dikunci oleh Administrator/Manajemen. Anda tidak dapat melakukan evaluasi saat ini.
            </p>
          </div>
        </div>
      )}

      {/* Tab Switcher */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <button
          onClick={() => setActiveTab('daftar')}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '8px',
            backgroundColor: activeTab === 'daftar' ? 'rgba(135, 5, 255, 0.15)' : 'transparent',
            color: activeTab === 'daftar' ? 'var(--text-primary)' : 'var(--text-secondary)',
            border: `1px solid ${activeTab === 'daftar' ? 'var(--accent-primary)' : 'transparent'}`,
            fontWeight: activeTab === 'daftar' ? 700 : 500,
            fontSize: '0.85rem'
          }}
        >
          Daftar Evaluasi
        </button>
        <button
          onClick={() => setActiveTab('simulasi')}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: '8px',
            backgroundColor: activeTab === 'simulasi' ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
            color: activeTab === 'simulasi' ? 'var(--text-primary)' : 'var(--text-secondary)',
            border: `1px solid ${activeTab === 'simulasi' ? 'var(--accent-success)' : 'transparent'}`,
            fontWeight: activeTab === 'simulasi' ? 700 : 500,
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem'
          }}
        >
          <Play size={14} /> Kuesioner Simulasi
        </button>
      </div>

      {activeTab === 'daftar' ? (
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.75rem', paddingLeft: '0.25rem' }}>
            Daftar Mata Kuliah Semester Ini
          </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {studentKelasList.length === 0 ? (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              Tidak ada data mata kuliah untuk Program Studi Anda.
            </div>
          ) : (
            studentKelasList.map((k) => {
              const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
              const dsn = dosen.find(d => d.id === k.dosenId);
              const isDone = isEvaluated(currentUser.nim, k.id);

              return (
                <div 
                  key={k.id} 
                  className="glass-panel animate-fade-in" 
                  onClick={() => {
                    if (isDone) {
                      alert("EVALUATION GUARD SYSTEM: Anda sudah mengisi evaluasi mata kuliah ini. Pengisian ganda diblokir demi menjaga validitas data kuesioner.");
                    }
                  }}
                  style={{
                    padding: '1.25rem',
                    borderColor: isDone ? 'rgba(16, 185, 129, 0.2)' : 'var(--border-color)',
                    background: isDone ? 'rgba(16, 185, 129, 0.01)' : 'var(--bg-surface)',
                    opacity: isDone ? 0.6 : 1,
                    cursor: isDone ? 'not-allowed' : 'default',
                    transition: 'all 0.2s',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Status indicator line on the left side of the card */}
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    backgroundColor: isDone ? 'var(--accent-success)' : 'var(--accent-primary)'
                  }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', paddingLeft: '0.25rem' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {mk?.kode} • {mk?.sks} SKS • Kelas {k.nama}
                    </span>
                    {isDone ? (
                      <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>
                        <CheckCircle size={10} style={{ marginRight: '3px' }} /> Selesai
                      </span>
                    ) : (
                      <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>
                        <Clock size={10} style={{ marginRight: '3px' }} /> Belum Dievaluasi
                      </span>
                    )}
                  </div>

                  <div style={{ paddingLeft: '0.25rem', marginBottom: '1rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>
                      {mk?.nama}
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Dosen: <strong style={{ color: 'var(--text-primary)' }}>{dsn?.nama || 'Belum diplot'}</strong>
                    </p>
                  </div>

                  {/* Actions */}
                  <div>
                    {isDone ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          alert("EVALUATION GUARD SYSTEM: Anda sudah mengisi evaluasi mata kuliah ini. Pengisian ganda diblokir demi menjaga validitas data kuesioner.");
                        }}
                        className="btn"
                        style={{
                          width: '100%',
                          backgroundColor: 'rgba(16, 185, 129, 0.08)',
                          color: 'var(--accent-success)',
                          border: '1px solid rgba(16, 185, 129, 0.2)',
                          fontSize: '0.85rem',
                          padding: '0.6rem'
                        }}
                      >
                        Selesai
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          if (!siklusAktif) {
                            alert("Akses ditolak: Siklus evaluasi saat ini sedang ditutup oleh Administrator.");
                            return;
                          }
                          navigate(`/mahasiswa/evaluasi/${k.id}`);
                        }}
                        className="btn btn-primary"
                        disabled={!siklusAktif}
                        style={{
                          width: '100%',
                          fontSize: '0.85rem',
                          padding: '0.6rem',
                          boxShadow: siklusAktif ? '0 4px 12px rgba(99, 102, 241, 0.25)' : 'none',
                          opacity: siklusAktif ? 1 : 0.5,
                          cursor: siklusAktif ? 'pointer' : 'not-allowed'
                        }}
                      >
                        {siklusAktif ? 'Isi Kuesioner' : 'Terkunci'}
                        {siklusAktif ? <ArrowRight size={14} /> : <Lock size={14} />}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      ) : (
        <SimulasiKuesioner />
      )}
    </div>
  );
}

// Simulasi Kuesioner Component (Playground)
function SimulasiKuesioner() {
  const { questions } = useApp();
  const [simAnswers, setSimAnswers] = useState({});
  const [simFeedback, setSimFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSimulateAutoFill = () => {
    const filled = {};
    questions.forEach(q => filled[q.id] = 4);
    setSimAnswers(filled);
    setSimFeedback("Simulasi: Penjelasan materi komponen antarmukanya sangat jelas dan insightful. Tapi mungkin saat sesi praktikum live coding, temponya bisa sedikit diperlambat karena terkadang kami kesulitan mengejar penulisan sintaksnya. Terima kasih, Pak!");
  };

  const getRatingLabel = (score) => {
    switch (score) {
      case 1: return 'Sangat Kurang';
      case 2: return 'Kurang';
      case 3: return 'Baik';
      case 4: return 'Sangat Baik';
      default: return '';
    }
  };

  const handleSimSubmit = (e) => {
    e.preventDefault();
    if (questions.some(q => !simAnswers[q.id])) {
      alert("Peringatan: Jawab seluruh pertanyaan sebelum mengirim!");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSimAnswers({});
      setSimFeedback('');
      alert("SIMULASI SUKSES: Data evaluasi simulasi berhasil dikirim dan ditangkap oleh sistem.");
    }, 1200);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '4px solid var(--accent-success)' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>Mode Simulasi Bebas (Playground)</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
          Gunakan tab ini untuk mencoba antarmuka pengisian kuesioner tanpa terikat jadwal kelas. Data yang dikirim di sini tidak akan tersimpan secara permanen.
        </p>
        <button type="button" onClick={handleSimulateAutoFill} className="btn btn-primary btn-sm" style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
          Jalankan Auto-Fill Simulasi
        </button>
      </div>

      <form onSubmit={handleSimSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {questions.map((q, index) => (
          <div key={q.id} className="glass-panel" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                backgroundColor: 'rgba(135, 5, 255, 0.1)', color: 'var(--accent-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, flexShrink: 0, fontSize: '0.9rem'
              }}>
                {index + 1}
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>{q.category}</span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '0.25rem', lineHeight: 1.5, fontWeight: 500 }}>
                  {q.text}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '48px' }}>
              {[1, 2, 3, 4].map(score => (
                <label key={score} style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem', borderRadius: '8px',
                  backgroundColor: simAnswers[q.id] === score ? 'rgba(135, 5, 255, 0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${simAnswers[q.id] === score ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                  cursor: 'pointer', transition: 'all 0.2s'
                }}>
                  <input
                    type="radio"
                    name={`sim_q_${q.id}`}
                    value={score}
                    checked={simAnswers[q.id] === score}
                    onChange={() => setSimAnswers(prev => ({ ...prev, [q.id]: score }))}
                    style={{ margin: 0, accentColor: 'var(--accent-primary)' }}
                  />
                  <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: simAnswers[q.id] === score ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      Skor {score}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{getRatingLabel(score)}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <label className="form-label" style={{ fontSize: '0.9rem', fontWeight: 700, margin: 0 }}>Umpan Balik Tertulis (Feedback)</label>
          <textarea
            required
            rows={4}
            value={simFeedback}
            onChange={(e) => setSimFeedback(e.target.value)}
            className="form-input"
            placeholder="Ketik simulasi feedback di sini..."
            style={{ width: '100%', resize: 'vertical', fontSize: '0.875rem' }}
          />
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ padding: '0.85rem', fontWeight: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          {isSubmitting ? "Memproses..." : "Kirim Simulasi Evaluasi"}
        </button>
      </form>
    </div>
  );
}
