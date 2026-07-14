import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AlertCircle, HelpCircle, Loader2, ArrowLeft, Send, Check } from 'lucide-react';

export default function MahasiswaEvaluasi() {
  const { kelasId } = useParams();
  const navigate = useNavigate();
  const { currentUser, kelas, mataKuliah, dosen, questions, scale, isEvaluated, submitEvaluation, siklusAktif } = useApp();

  const [answersState, setAnswersState] = useState({});
  const [feedbackText, setFeedbackText] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!siklusAktif) {
      alert("Akses ditolak: Siklus evaluasi sedang ditutup. Anda dialihkan kembali ke Dashboard.");
      navigate('/mahasiswa/dashboard', { replace: true });
    }
  }, [siklusAktif, navigate]);

  const currentKelas = kelas.find(k => k.id === kelasId);
  const mk = currentKelas ? mataKuliah.find(m => m.id === currentKelas.mataKuliahId) : null;
  const dsn = currentKelas ? dosen.find(d => d.id === currentKelas.dosenId) : null;

  // Auto fill logic for the simulation flow
  const handleAutoFillSimulation = () => {
    const simulated = {};
    questions.forEach(q => {
      // Simulate selecting '4' (Sangat Baik / Sangat Sesuai) for all questions
      simulated[q.id] = 4;
    });
    setAnswersState(simulated);
    setFeedbackText(
      "Penjelasan materi komponen antarmukanya sangat jelas dan insightful. Tapi mungkin saat sesi praktikum live coding, temponya bisa sedikit diperlambat karena terkadang kami kesulitan mengejar penulisan sintaksnya. Terima kasih, Pak!"
    );
  };

  // Evaluation Guard check on component load
  useEffect(() => {
    if (!currentUser) return;
    if (currentUser.role !== 'mahasiswa') {
      setError('Akses Ditolak. Hanya mahasiswa yang dapat mengisi kuesioner.');
      return;
    }
    if (kelasId && isEvaluated(currentUser.nim, kelasId)) {
      setError('Evaluation Guard: Anda sudah mengisi kuesioner untuk kelas ini!');
    }
  }, [kelasId, currentUser, isEvaluated]);

  // Handle radio selection
  const handleSelectScore = (questionId, score) => {
    setAnswersState(prev => ({
      ...prev,
      [questionId]: score
    }));
  };

  const getRatingLabel = (score) => {
    if (scale === 3) {
      switch (score) {
        case 1: return 'Kurang';
        case 2: return 'Cukup';
        case 3: return 'Baik';
        default: return '';
      }
    } else {
      switch (score) {
        case 1: return 'Kurang';
        case 2: return 'Cukup';
        case 3: return 'Baik';
        case 4: return 'Sangat Baik';
        default: return '';
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Double check Evaluation Guard
    if (isEvaluated(currentUser.nim, kelasId)) {
      setError('Evaluation Guard: Formulir terdeteksi sudah dikirim sebelumnya!');
      return;
    }

    // Verify all questions are answered
    const unanswered = questions.filter(q => !answersState[q.id]);
    if (unanswered.length > 0) {
      setError(`Harap jawab semua pertanyaan! (${unanswered.length} belum dijawab)`);
      return;
    }

    // Lock UI and submit
    setSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      try {
        submitEvaluation(currentUser.nim, kelasId, answersState, feedbackText);
        setSuccess(true);
        // Navigate back after short delay
        setTimeout(() => {
          navigate('/mahasiswa/dashboard');
        }, 1500);
      } catch (err) {
        setError(err.message);
        setSubmitting(false);
      }
    }, 1500);
  };

  if (!currentUser) return <div className="page-container">Harap login terlebih dahulu.</div>;
  if (!currentKelas) return <div className="page-container">Kelas tidak ditemukan.</div>;

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '1rem',
      position: 'relative'
    }}>
      {/* Loading overlay for UI locking */}
      {submitting && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(9, 13, 22, 0.85)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          backdropFilter: 'blur(5px)'
        }}>
          {success ? (
            <>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-glow-success)',
                animation: 'fadeIn 0.3s ease'
              }}>
                <Check size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>Evaluasi Berhasil Dikirim!</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Mengarahkan kembali ke beranda...</p>
            </>
          ) : (
            <>
              <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" style={{ animation: 'spin 1s linear infinite' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>Mengirim Data Evaluasi...</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Sistem sedang mengenkripsi dan mengamankan penilaian Anda</p>
            </>
          )}
        </div>
      )}

      {/* Header Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <button 
          onClick={() => navigate('/mahasiswa/dashboard')}
          disabled={submitting}
          style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}
        >
          <ArrowLeft size={16} />
          Kembali
        </button>
      </div>

      {/* Info Card */}
      <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--accent-primary)' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MATA KULIAH</span>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0.1rem 0 0.5rem 0' }}>{mk?.nama}</h2>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <div>Kode MK: <strong>{mk?.kode}</strong></div>
          <div>Dosen Pengajar: <strong style={{ color: 'var(--text-primary)' }}>{dsn?.nama}</strong></div>
        </div>
      </div>

      {/* Simulation Banner Trigger */}
      <div className="glass-panel glow-indigo animate-fade-in" style={{
        padding: '1.25rem',
        marginBottom: '1.5rem',
        border: '1px dashed var(--accent-secondary)',
        background: 'rgba(135, 5, 255, 0.03)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Alur Simulasi Penilaian</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
              Klik tombol di bawah untuk mengisi jawaban kuesioner secara otomatis dengan data simulasi dummy (Skala 4 dan Teks Umpan Balik).
            </p>
          </div>
          <button 
            type="button" 
            onClick={handleAutoFillSimulation}
            className="btn btn-primary"
            style={{ fontSize: '0.8rem', padding: '0.5rem 1rem', alignSelf: 'flex-start' }}
          >
            Isi Otomatis Data Simulasi
          </button>
        </div>
      </div>

      {/* Error Message */}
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

      {/* Questionnaire Form */}
      {!error.includes('Evaluation Guard') && (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {questions.map((q, idx) => {
            const selectedScore = answersState[q.id];

            return (
              <div 
                key={q.id} 
                className="glass-panel animate-fade-in" 
                style={{
                  padding: '1.25rem',
                  animationDelay: `${idx * 0.05}s`
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
                  <span style={{
                    background: 'var(--bg-tertiary)',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                    flexShrink: 0
                  }}>
                    {idx + 1}
                  </span>
                  <div>
                    <span className="badge badge-indigo" style={{ fontSize: '0.6rem', padding: '0.1rem 0.5rem', marginBottom: '0.25rem', display: 'inline-block' }}>
                      {q.category}
                    </span>
                    <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {q.text}
                    </p>
                  </div>
                </div>

                {/* Star / Radio rating line */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  padding: '0.75rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)'
                }}>
                  {Array.from({ length: scale }).map((_, i) => {
                    const scoreVal = i + 1;
                    const isActive = selectedScore === scoreVal;

                    return (
                      <button
                        type="button"
                        key={scoreVal}
                        onClick={() => handleSelectScore(q.id, scoreVal)}
                        style={{
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          padding: '0.5rem 0.25rem',
                          borderRadius: '8px',
                          border: '1px solid',
                          borderColor: isActive ? 'var(--accent-primary)' : 'transparent',
                          backgroundColor: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                          transition: 'all 0.15s'
                        }}
                      >
                        <span style={{
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)'
                        }}>
                          {scoreVal}
                        </span>
                        <span style={{
                          fontSize: '0.6rem',
                          color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                          textAlign: 'center',
                          marginTop: '0.25rem'
                        }}>
                          {getRatingLabel(scoreVal)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Written Feedback (Kotak Isian Umpan Balik) */}
          <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <label className="form-label" style={{ fontSize: '0.9rem', fontWeight: 700, margin: 0 }}>
              Umpan Balik Tertulis (Feedback)
            </label>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
              Tuliskan kritik, saran, atau pujian konstruktif untuk dosen pengampu (Data identitas Anda akan disamarkan sebagai anonim).
            </p>
            <textarea
              required
              rows={4}
              placeholder="Tulis umpan balik Anda disini..."
              className="form-input"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              style={{ width: '100%', resize: 'vertical', fontSize: '0.875rem', padding: '0.75rem' }}
            />
          </div>

          {(() => {
            const allAnswered = questions.every(q => answersState[q.id]);
            return (
              <button
                type="submit"
                disabled={submitting || !allAnswered}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  marginTop: '1rem',
                  boxShadow: allAnswered ? '0 4px 15px rgba(135, 5, 255, 0.3)' : 'none',
                  opacity: allAnswered ? 1 : 0.5,
                  cursor: allAnswered ? 'pointer' : 'not-allowed'
                }}
              >
                <Send size={16} />
                Kirim Evaluasi Kuesioner {!allAnswered && `(${questions.filter(q => !answersState[q.id]).length} Belum Diisi)`}
              </button>
            );
          })()}
        </form>
      )}

      {error.includes('Evaluation Guard') && (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h3 style={{ color: 'var(--accent-danger)', fontWeight: 700, marginBottom: '0.5rem' }}>Evaluasi Sudah Selesai</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Anda telah melengkapi evaluasi untuk mata kuliah ini. Pengisian berulang diblokir untuk menjaga validitas data.
          </p>
          <button onClick={() => navigate('/mahasiswa/dashboard')} className="btn btn-secondary">
            Kembali ke Dasbor
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
