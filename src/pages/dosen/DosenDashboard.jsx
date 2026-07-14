import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Award, Users, Star, TrendingUp, Lock, ShieldAlert, Download, Loader2, CheckCircle2 } from 'lucide-react';

export default function DosenDashboard() {
  const { currentUser, getDosenStats } = useApp();
  const { nidn } = useParams();

  // Export state
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  if (!currentUser) {
    return <div className="page-container">Silakan login terlebih dahulu.</div>;
  }

  // Privacy Protection: Block access if a lecturer tries to read another lecturer's NIDN
  const isUnauthorizedLecturer = currentUser.role === 'dosen' && nidn !== currentUser.nidn;

  if (isUnauthorizedLecturer) {
    return (
      <div style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <div className="glass-panel glow-indigo animate-fade-in" style={{
          maxWidth: '550px',
          padding: '3rem',
          textAlign: 'center',
          borderTop: '4px solid var(--accent-danger)'
        }}>
          <Lock size={64} color="var(--accent-danger)" style={{ margin: '0 auto 1.5rem auto' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Pelanggaran Keamanan Privasi
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Sistem mendeteksi upaya unauthorized access untuk melihat dashboard kinerja NIDN: <strong>{nidn}</strong>. Anda dilarang membuka atau memodifikasi parameter URL dosen lain. Pelanggaran ini telah dicatat sistem.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to={`/dosen/dashboard/${currentUser.nidn}`} className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
              Kembali ke Dashboard Saya
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get statistics for the target NIDN (admins/managers can view any NIDN)
  const targetNidn = nidn || currentUser.nidn;
  const { averageScore, totalEvaluations, questionBreakdown, trends } = getDosenStats(targetNidn);

  // Mock student text feedback comments for premium experience
  const mockComments = [
    { id: 1, text: 'Penjelasan materi sangat detail dan mudah dipahami. Slide materi sangat membantu belajar mandiri.', rating: 4, date: '2 hari lalu' },
    { id: 2, text: 'Sangat tepat waktu dalam memulai kelas. Tugas-tugas diberikan feedback yang jelas sehingga mahasiswa tahu letak kesalahannya.', rating: 4, date: '4 hari lalu' },
    { id: 3, text: 'Metode pengajaran menggunakan e-learning interaktif sangat menarik, tapi mohon sesekali ada sesi diskusi santai.', rating: 3, date: '1 minggu lalu' },
    { id: 4, text: 'Objektif dalam pemberian nilai, kriteria penilaian dicantumkan secara transparan di awal semester.', rating: 4, date: '2 minggu lalu' }
  ];

  const handleExportPDF = () => {
    setExporting(true);
    setExportSuccess(false);

    setTimeout(() => {
      setExportSuccess(true);
      setExporting(false);

      // Generate simulated PDF text download
      const content = `
==================================================
        LAPORAN KINERJA DOSEN PORTAL SPMI
==================================================
Nama Dosen    : ${currentUser.nama}
NIDN          : ${targetNidn}
Tanggal Cetak : ${new Date().toLocaleDateString('id-ID')}
Indeks Kinerja: ${averageScore || '0.00'} / 4.00
Status        : ${averageScore >= 3.5 ? 'Sangat Baik' : averageScore >= 3.0 ? 'Baik' : 'Cukup'}

Detail Evaluasi per Aspek:
--------------------------------------------------
${questionBreakdown.map(q => `- ${q.category}: ${q.average || '0.00'} / 4.00 (${q.text})`).join('\n')}

Laporan ini bersifat rahasia dan diterbitkan oleh Portal SPMI Universitas.
==================================================
`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Laporan_Performa_${targetNidn}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => setExportSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Dashboard Kinerja Dosen</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Pantau evaluasi kinerja pengajaran Anda berdasarkan kuesioner mahasiswa secara real-time.</p>
        </div>
        
        {/* Export Action Button */}
        <div>
          <button
            onClick={handleExportPDF}
            disabled={exporting}
            className="btn btn-primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: 700,
              boxShadow: '0 4px 15px rgba(135, 5, 255, 0.3)'
            }}
          >
            {exporting ? (
              <Loader2 className="animate-spin" size={16} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <Download size={16} />
            )}
            Ekspor Laporan Kinerja
          </button>
        </div>
      </div>

      {exportSuccess && (
        <div className="glass-panel glow-success animate-fade-in" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderLeft: '4px solid var(--accent-success)' }}>
          <CheckCircle2 className="text-success" size={20} />
          <span style={{ fontSize: '0.85rem' }}>Berkas laporan performa personal berhasil diunduh.</span>
        </div>
      )}

      {/* Stats Widgets */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Real-time IPK Score */}
        <div className="glass-panel glow-indigo" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            borderRadius: '12px',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Award size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Indeks Kinerja Dosen (IKD)</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800 }}>{averageScore || '0.0'}</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ 4.00</span>
            </div>
          </div>
        </div>

        {/* Total Respondents */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            background: 'rgba(192, 132, 252, 0.15)',
            borderRadius: '12px',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-secondary)'
          }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Total Responden</div>
            <div style={{ fontSize: '2rem', fontWeight: 800 }}>{totalEvaluations} <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Mahasiswa</span></div>
          </div>
        </div>

        {/* Rating Category Average */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.15)',
            borderRadius: '12px',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-success)'
          }}>
            <Star size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Predikat Kinerja</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: averageScore >= 3.5 ? 'var(--accent-success)' : averageScore >= 3.0 ? 'var(--accent-warning)' : 'var(--text-primary)' }}>
              {averageScore >= 3.5 ? 'Sangat Baik' : averageScore >= 3.0 ? 'Baik' : averageScore >= 2.0 ? 'Cukup' : 'Kurang'}
            </div>
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }} className="dosen-charts-grid">
        
        {/* Left Card: Trend Chart */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={18} className="text-indigo" />
            Tren Kinerja Antar-Semester
          </h3>
          
          <div style={{ width: '100%', height: '300px', minHeight: '300px' }}>
            {trends.length === 0 ? (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                Belum ada data tren performa.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="semester" stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
                  <YAxis domain={[1, 4]} stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-secondary)', 
                      borderColor: 'var(--border-color)', 
                      borderRadius: '8px',
                      color: 'var(--text-primary)'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ipk" 
                    stroke="var(--accent-primary)" 
                    strokeWidth={3} 
                    activeDot={{ r: 8 }}
                    dot={{ stroke: 'var(--accent-secondary)', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Right Card: Category Breakdown */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Star size={18} className="text-indigo" />
            Aspek Penilaian
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {questionBreakdown.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                Tidak ada data kuesioner.
              </div>
            ) : (
              questionBreakdown.map((item) => (
                <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.category}</span>
                    <strong style={{ color: 'var(--accent-secondary)' }}>{item.average || '0.0'} / 4.0</strong>
                  </div>
                  {/* Progress bar */}
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${(item.average / 4) * 100}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                      borderRadius: '999px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.text}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Bottom Row: Text Feedbacks */}
      <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users size={18} className="text-indigo" />
          Umpan Balik Mahasiswa (Anonim)
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="dosen-reviews-grid">
          {mockComments.map((comment) => (
            <div 
              key={comment.id} 
              style={{
                padding: '1.25rem',
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius-md)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                "{comment.text}"
              </p>
              
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{comment.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: 'var(--accent-warning)', fontWeight: 700 }}>
                  <Star size={12} fill="var(--accent-warning)" />
                  {comment.rating}.0 / 4.0
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .dosen-charts-grid {
            grid-template-columns: 1fr !important;
          }
          .dosen-reviews-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
