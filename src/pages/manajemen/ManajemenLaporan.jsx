import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Download, Filter, Loader2, CheckCircle, BarChart2 } from 'lucide-react';

export default function ManajemenLaporan() {
  const { prodi, kelas, mataKuliah, dosen, answers, getDosenStats } = useApp();

  const [selectedSemester, setSelectedSemester] = useState('2025-Genap');
  const [selectedProdi, setSelectedProdi] = useState('');
  
  // Download simulation state
  const [downloading, setDownloading] = useState(false);
  const [downloadStep, setDownloadStep] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Filtered evaluation reports data
  const getReportData = () => {
    // Filter classes matching Selected Prodi
    const filteredKelas = kelas.filter(k => {
      const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
      if (!mk) return false;
      return selectedProdi ? mk.prodiId === selectedProdi : true;
    });

    return filteredKelas.map(k => {
      const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
      const dsn = dosen.find(d => d.id === k.dosenId);
      const prd = prodi.find(p => p.id === mk?.prodiId);

      // Compute statistics specific to this Class (Kelas)
      const classAnswers = answers.filter(ans => ans.kelasId === k.id);
      let scoreSum = 0;
      let questionCount = 0;
      
      classAnswers.forEach(ans => {
        Object.values(ans.answers).forEach(val => {
          scoreSum += val;
          questionCount += 1;
        });
      });

      const classAverage = questionCount > 0 ? parseFloat((scoreSum / questionCount).toFixed(2)) : 0;
      const classCount = classAnswers.length;

      return {
        kelasId: k.id,
        kelasName: k.nama,
        mkNama: mk?.nama,
        mkKode: mk?.kode,
        dsnNama: dsn?.nama,
        prodiNama: prd?.nama,
        average: classAverage,
        count: classCount
      };
    });
  };

  const reports = getReportData();

  const handleDownloadPDF = () => {
    setDownloading(true);
    setDownloadSuccess(false);
    
    // Step 1: Gathering
    setDownloadStep('Mengumpulkan data penilaian mahasiswa...');
    
    setTimeout(() => {
      // Step 2: Compiling
      setDownloadStep('Menyusun tata letak lembar laporan SPMI...');
      
      setTimeout(() => {
        // Step 3: Generating PDF
        setDownloadStep('Membuat dokumen PDF beresolusi tinggi...');
        
        setTimeout(() => {
          // Finish
          setDownloadSuccess(true);
          setDownloading(false);
          
          // Trigger a simulated text file download
          const reportContent = `
==================================================
        LAPORAN EVALUASI AKADEMIK (SPMI)
==================================================
Semester: ${selectedSemester}
Program Studi: ${selectedProdi ? prodi.find(p => p.id === selectedProdi)?.nama : 'Semua Prodi'}
Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}

Detail Penilaian Dosen:
--------------------------------------------------
${reports.map(r => `
Mata Kuliah : ${r.mkNama} (${r.mkKode})
Kelas       : ${r.kelasName}
Dosen       : ${r.dsnNama}
Program Studi: ${r.prodiNama}
IPK Dosen   : ${r.average || '0.00'} / 4.00 (${r.count} Responden)
Predicate   : ${r.average >= 3.5 ? 'Sangat Baik' : r.average >= 3.0 ? 'Baik' : r.average >= 2.0 ? 'Cukup' : 'Kurang'}
--------------------------------------------------`).join('\n')}

Laporan ini dibuat secara otomatis oleh Portal SPMI Universitas.
Dokumen ini sah dan terverifikasi secara digital.
==================================================
`;
          const blob = new Blob([reportContent], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `SPMI-Laporan-${selectedSemester}-${selectedProdi || 'Semua'}.txt`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          // Clear notification banner after a while
          setTimeout(() => {
            setDownloadSuccess(false);
          }, 3000);
        }, 1200);
      }, 1200);
    }, 1000);
  };

  return (
    <div className="page-container animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Laporan SPMI Akademik</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Cetak berkas evaluasi akhir untuk laporan pertanggungjawaban tingkat rektorat.</p>
      </div>

      {/* Filter and Download controls */}
      <div className="glass-panel laporan-filter-grid" style={{
        padding: '1.5rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr auto',
        gap: '1.5rem',
        marginBottom: '2rem',
        alignItems: 'end'
      }}>
        
        {/* Semester Filter */}
        <div>
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Filter size={14} />
            Saring berdasarkan Semester
          </label>
          <select 
            className="form-input"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <option value="2024-Genap">2024 Genap</option>
            <option value="2025-Ganjil">2025 Ganjil</option>
            <option value="2025-Genap">2025 Genap (Aktif)</option>
          </select>
        </div>

        {/* Prodi Filter */}
        <div>
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Filter size={14} />
            Saring berdasarkan Program Studi
          </label>
          <select
            className="form-input"
            value={selectedProdi}
            onChange={(e) => setSelectedProdi(e.target.value)}
          >
            <option value="">Semua Program Studi</option>
            {prodi.map(p => <option key={p.id} value={p.id}>{p.nama}</option>)}
          </select>
        </div>

        {/* Dynamic Download Button */}
        <div>
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="btn btn-primary"
            style={{
              padding: '0.85rem 2rem',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)'
            }}
          >
            {downloading ? (
              <Loader2 className="animate-spin" size={18} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <Download size={18} />
            )}
            Unduh Laporan PDF
          </button>
        </div>

      </div>

      {/* Downloading feedback panel */}
      {downloading && (
        <div className="glass-panel glow-indigo animate-fade-in" style={{ padding: '1.25rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '4px solid var(--accent-primary)' }}>
          <Loader2 className="animate-spin text-indigo" size={20} style={{ animation: 'spin 1s linear infinite' }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Menyiapkan Laporan...</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{downloadStep}</div>
          </div>
        </div>
      )}

      {downloadSuccess && (
        <div className="glass-panel glow-success animate-fade-in" style={{ padding: '1.25rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '4px solid var(--accent-success)' }}>
          <CheckCircle className="text-success" size={20} />
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-success)' }}>Selesai!</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Laporan SPMI untuk semester {selectedSemester} berhasil diunduh.</div>
          </div>
        </div>
      )}

      {/* Preview Table of Laporan */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BarChart2 size={18} className="text-indigo" />
          Pratinjau Data Penilaian Hasil Evaluasi
        </h3>

        <div className="table-container">
          <table className="custom-table" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr>
                <th>Mata Kuliah</th>
                <th>Dosen Pengajar</th>
                <th>Program Studi</th>
                <th>Total Penilai</th>
                <th>Indeks Kinerja</th>
                <th>Predikat</th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                    Tidak ada data kuesioner yang sesuai dengan filter.
                  </td>
                </tr>
              ) : (
                reports.map((r) => (
                  <tr key={r.kelasId}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{r.mkNama}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.mkKode} • Kelas {r.kelasName}</div>
                    </td>
                    <td>{r.dsnNama || 'Belum diplot'}</td>
                    <td>{r.prodiNama}</td>
                    <td>
                      <span className="badge badge-secondary">{r.count} Mahasiswa</span>
                    </td>
                    <td>
                      <strong style={{ color: 'var(--accent-secondary)' }}>{r.average || '0.00'}</strong> <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/ 4.0</span>
                    </td>
                    <td>
                      <span className={`badge ${
                        r.average >= 3.5 ? 'badge-success' :
                        r.average >= 3.0 ? 'badge-indigo' :
                        r.average >= 2.0 ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {r.average >= 3.5 ? 'Sangat Baik' :
                         r.average >= 3.0 ? 'Baik' :
                         r.average >= 2.0 ? 'Cukup' : 'Kurang'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .laporan-filter-grid {
          display: grid;
          grid-template-columns: 1fr 1fr auto;
          gap: 1.5rem;
        }
        @media (max-width: 768px) {
          .laporan-filter-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
}
