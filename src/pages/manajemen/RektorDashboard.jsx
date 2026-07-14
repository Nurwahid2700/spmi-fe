import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Legend } from 'recharts';
import { 
  ShieldCheck, 
  BarChart3, 
  GraduationCap, 
  Building2, 
  Download, 
  AlertOctagon, 
  TrendingUp, 
  FileCheck,
  Search,
  Filter,
  Loader2,
  CheckCircle,
  FileText
} from 'lucide-react';

export default function RektorDashboard() {
  const { 
    getAggregateStats, 
    prodi, 
    fakultas, 
    approvals, 
    answers, 
    kelas, 
    mataKuliah, 
    dosen 
  } = useApp();

  const { prodiStats, fakultasStats } = getAggregateStats();

  const [selectedSemester, setSelectedSemester] = useState('2025-Genap');
  const [selectedProdi, setSelectedProdi] = useState('');
  
  // Download simulation state
  const [downloading, setDownloading] = useState(false);
  const [downloadStep, setDownloadStep] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Color palette for charts
  const COLORS = ['#8705FF', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#f43f5e'];

  // Calculations
  const gkmApprovedCount = Object.values(approvals.gkm).filter(v => v.approved).length;
  const totalProdi = prodi.length;
  const gpmApprovedCount = Object.values(approvals.gpm).filter(v => v.approved).length;
  const totalFakultas = fakultas.length;

  // University Overall Index
  const universityAverage = prodiStats.length > 0
    ? parseFloat((prodiStats.reduce((sum, item) => sum + item.average, 0) / prodiStats.length).toFixed(2))
    : 0;

  // Filtered evaluation reports data for preview/export
  const getReportData = () => {
    const filteredKelas = kelas.filter(k => {
      const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
      if (!mk) return false;
      return selectedProdi ? mk.prodiId === selectedProdi : true;
    });

    return filteredKelas.map(k => {
      const mk = mataKuliah.find(m => m.id === k.mataKuliahId);
      const dsn = dosen.find(d => d.id === k.dosenId);
      const prd = prodi.find(p => p.id === mk?.prodiId);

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

  // Find escalated issues (revisions count > 3)
  const escalatedProdis = Object.entries(approvals.gkm)
    .filter(([_, data]) => (data.revisionsCount || 0) > 3)
    .map(([id, data]) => ({
      type: 'Prodi',
      name: prodi.find(p => p.id === id)?.nama || id,
      revisionsCount: data.revisionsCount,
      lastComment: data.revisionComment || 'Tidak ada catatan tambahan',
      status: data.status
    }));

  const escalatedFakultas = Object.entries(approvals.gpm)
    .filter(([_, data]) => (data.revisionsCount || 0) > 3)
    .map(([id, data]) => ({
      type: 'Fakultas',
      name: fakultas.find(f => f.id === id)?.nama || id,
      revisionsCount: data.revisionsCount,
      lastComment: data.revisionComment || 'Tidak ada catatan tambahan',
      status: data.status
    }));

  const allEscalations = [...escalatedProdis, ...escalatedFakultas];

  const handleDownloadPDF = () => {
    setDownloading(true);
    setDownloadSuccess(false);
    setDownloadStep('Mengompilasi data evaluasi universitas...');
    
    setTimeout(() => {
      setDownloadStep('Menyusun visualisasi grafis pencapaian SPMI...');
      
      setTimeout(() => {
        setDownloadStep('Menghasilkan berkas laporan akhir rektorat...');
        
        setTimeout(() => {
          setDownloadSuccess(true);
          setDownloading(false);
          
          // Generate file download
          const reportContent = `
==================================================
  LAPORAN MONITORING SPMI REKTORAT & UNIVERSITAS
==================================================
Semester: ${selectedSemester}
Tingkat Dokumen: Eksekutif Rektorat (Read-Only)
Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}
Rata-Rata Indeks Universitas: ${universityAverage} / 4.00

RINGKASAN STATUS PERSETUJUAN:
- Verifikasi GKM (Prodi): ${gkmApprovedCount} dari ${totalProdi} Disetujui
- Verifikasi GPM (Fakultas): ${gpmApprovedCount} dari ${totalFakultas} Disetujui
- Publikasi Akhir DPM: ${approvals.finalReleased ? 'Selesai' : 'Sedang Berjalan'}

DETAIL EVALUASI DOSEN & MATA KULIAH:
--------------------------------------------------
${reports.map(r => `
Mata Kuliah : ${r.mkNama} (${r.mkKode})
Kelas       : ${r.kelasName}
Dosen       : ${r.dsnNama}
Program Studi: ${r.prodiNama}
Indeks      : ${r.average || '0.00'} / 4.00
Predikat    : ${r.average >= 3.5 ? 'Sangat Baik' : r.average >= 3.0 ? 'Baik' : r.average >= 2.0 ? 'Cukup' : 'Kurang'}
--------------------------------------------------`).join('\n')}

Laporan ini ditujukan khusus untuk Rektorat Universitas Wanita Internasional.
Status Dokumen: Dokumen Resmi Universitas
==================================================
`;
          const blob = new Blob([reportContent], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `SPMI-Laporan-Rektorat-${selectedSemester}-${selectedProdi || 'Semua'}.txt`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          setTimeout(() => {
            setDownloadSuccess(false);
          }, 3000);
        }, 1200);
      }, 1200);
    }, 1000);
  };

  return (
    <div className="page-container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Executive Monitoring Panel
          </span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>Dasbor Rektor & Wakil Rektor</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Akses pengawasan menyeluruh standar mutu akademik universitas (Read-Only).</p>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(135, 5, 255, 0.1)', border: '1px solid rgba(135, 5, 255, 0.2)', borderRadius: '12px', alignItems: 'center' }}>
          <ShieldCheck size={18} color="var(--accent-secondary)" />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>Akses Rektorat Aktif</span>
        </div>
      </div>

      {/* Escalation Alerts Section */}
      {allEscalations.length > 0 && (
        <div className="glass-panel glow-danger" style={{ 
          padding: '1.5rem', 
          marginBottom: '2rem', 
          borderLeft: '5px solid var(--accent-danger)', 
          background: 'rgba(239, 68, 68, 0.03)' 
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent-danger)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <AlertOctagon size={20} />
            Laporan Eskalasi Penjaminan Mutu (Revisi &gt; 3 Kali)
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Berikut adalah Program Studi atau Fakultas yang mengalami penolakan berulang di atas batas toleransi sistem (3 kali). Diperlukan koordinasi langsung oleh pihak Rektorat.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {allEscalations.map((item, idx) => (
              <div key={idx} style={{ 
                padding: '1rem', 
                background: 'rgba(239, 68, 68, 0.08)', 
                border: '1px solid rgba(239, 68, 68, 0.15)', 
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span className="badge badge-danger" style={{ fontSize: '0.65rem' }}>{item.type}</span>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{item.name}</strong>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Catatan Terakhir: <span style={{ fontStyle: 'italic' }}>"{item.lastComment}"</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="badge badge-warning" style={{ fontSize: '0.7rem', fontWeight: 700 }}>
                    Ditolak {item.revisionsCount}x
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Aggregate Score Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(135, 5, 255, 0.15)', borderRadius: '12px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', color: 'var(--accent-primary)', justifyContent: 'center' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Indeks Mutu Universitas</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {universityAverage} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>/ 4.00</span>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.15)', borderRadius: '12px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', color: 'var(--accent-secondary)', justifyContent: 'center' }}>
            <GraduationCap size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Persetujuan GKM (Prodi)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              {gkmApprovedCount} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>dari {totalProdi} Prodi</span>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', borderRadius: '12px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', color: 'var(--accent-success)', justifyContent: 'center' }}>
            <Building2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Persetujuan GPM (Fakultas)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>
              {gpmApprovedCount} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>dari {totalFakultas} Fakultas</span>
            </div>
          </div>
        </div>

        <div className="glass-panel glow-success" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', borderRadius: '12px', width: '48px', height: '48px', display: 'flex', alignItems: 'center', color: 'var(--accent-success)', justifyContent: 'center' }}>
            <FileCheck size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>Rilis Final Universitas</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: approvals.finalReleased ? 'var(--accent-success)' : 'var(--accent-warning)' }}>
              {approvals.finalReleased ? 'Sudah Sah / Rilis' : 'Proses Verifikasi'}
            </div>
          </div>
        </div>

      </div>

      {/* Visual Analytics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '2rem' }} className="rektor-charts-grid">
        
        {/* Left Chart */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={18} color="var(--accent-primary)" />
            Hasil Penilaian SPMI Tingkat Program Studi
          </h3>

          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={prodiStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="prodiName" stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
                <YAxis domain={[1, 4]} stroke="var(--text-secondary)" fontSize={11} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Bar dataKey="average" radius={[6, 6, 0, 0]}>
                  {prodiStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Chart */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={18} color="var(--accent-secondary)" />
            Mutu Rata-Rata per Fakultas
          </h3>

          <div style={{ width: '100%', height: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fakultasStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="average"
                  nameKey="fakultasName"
                  label={({ name, value }) => `${value}`}
                >
                  {fakultasStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Skala Penilaian: 1.0 s/d 4.0
          </div>
        </div>

      </div>

      {/* Monitoring & Export Section */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={20} color="var(--accent-primary)" />
            Ekspor & Pemantauan Laporan Evaluasi Dosen
          </h3>
        </div>

        {/* Filter and Download controls */}
        <div className="laporan-filter-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr auto',
          gap: '1.5rem',
          marginBottom: '1.5rem',
          alignItems: 'end'
        }}>
          <div>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={14} />
              Tahun Akademik / Semester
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

          <div>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={14} />
              Filter Berdasarkan Program Studi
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
                boxShadow: '0 4px 15px rgba(135, 5, 255, 0.3)'
              }}
            >
              {downloading ? (
                <Loader2 className="animate-spin" size={18} style={{ animation: 'spin 1s linear infinite' }} />
              ) : (
                <Download size={18} />
              )}
              Unduh Laporan Mutu
            </button>
          </div>
        </div>

        {/* Feedback banners */}
        {downloading && (
          <div className="glass-panel glow-indigo animate-fade-in" style={{ padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '4px solid var(--accent-primary)' }}>
            <Loader2 className="animate-spin text-indigo" size={20} style={{ animation: 'spin 1s linear infinite' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Menyiapkan Laporan Lintas Universitas...</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{downloadStep}</div>
            </div>
          </div>
        )}

        {downloadSuccess && (
          <div className="glass-panel glow-success animate-fade-in" style={{ padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '4px solid var(--accent-success)' }}>
            <CheckCircle className="text-success" size={20} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-success)' }}>Sukses Mengekspor!</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Laporan universitas berhasil disimpan ke penyimpanan lokal Anda.</div>
            </div>
          </div>
        )}

        {/* Laporan Table */}
        <div className="table-container">
          <table className="custom-table" style={{ fontSize: '0.9rem' }}>
            <thead>
              <tr>
                <th>Mata Kuliah</th>
                <th>Dosen Pengajar</th>
                <th>Program Studi</th>
                <th>Total Responden</th>
                <th>Rata-Rata Mutu</th>
                <th>Predikat Mutu</th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                    Tidak ditemukan data evaluasi dosen untuk kriteria ini.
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
        @media (max-width: 992px) {
          .rektor-charts-grid {
            grid-template-columns: 1fr !important;
          }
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
