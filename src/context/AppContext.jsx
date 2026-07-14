import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Default values for initial load
const defaultFakultas = [
  { id: 'F01', nama: 'Fakultas Teknik', dekan: 'Dr. Ir. Hendra Wijaya, M.T.' },
  { id: 'F02', nama: 'Fakultas Ekonomi dan Bisnis', dekan: 'Prof. Diana Lestari, M.B.A.' }
];

const defaultProdi = [
  { id: 'P01', fakultasId: 'F01', nama: 'Teknik Informatika', kaprodi: 'Rudi Hermawan, M.T.' },
  { id: 'P02', fakultasId: 'F01', nama: 'Sistem Informasi', kaprodi: 'Siska Amelia, M.Kom.' },
  { id: 'P03', fakultasId: 'F02', nama: 'Manajemen', kaprodi: 'Irwan Syah, M.M.' },
  { id: 'P04', fakultasId: 'F02', nama: 'Akuntansi', kaprodi: 'Heny Sulastri, S.E., M.Si., Ak.' }
];

const defaultDosen = [
  { id: 'D01', prodiId: 'P01', nama: 'Dr. Budi Santoso', nidn: '111111', email: 'budi.santoso@univ.ac.id' },
  { id: 'D02', prodiId: 'P01', nama: 'Indra Gunawan, M.T.', nidn: '555555', email: 'indra.g@univ.ac.id' },
  { id: 'D03', prodiId: 'P02', nama: 'Ani Wijaya, M.T.', nidn: '222222', email: 'ani.wijaya@univ.ac.id' },
  { id: 'D04', prodiId: 'P03', nama: 'Prof. Roni Wijaya', nidn: '333333', email: 'roni.wijaya@univ.ac.id' },
  { id: 'D05', prodiId: 'P04', nama: 'Dr. Siti Aminah', nidn: '444444', email: 'siti.aminah@univ.ac.id' }
];

const defaultMataKuliah = [
  { id: 'M01', prodiId: 'P01', kode: 'TIF401', nama: 'Pemrograman Web Lanjut', sks: 3, semester: 4 },
  { id: 'M02', prodiId: 'P01', kode: 'TIF402', nama: 'Kecerdasan Buatan', sks: 3, semester: 4 },
  { id: 'M03', prodiId: 'P02', kode: 'SIF401', nama: 'Analisis & Desain Sistem', sks: 4, semester: 4 },
  { id: 'M04', prodiId: 'P03', kode: 'MAN401', nama: 'Manajemen Keuangan Strategis', sks: 3, semester: 4 },
  { id: 'M05', prodiId: 'P04', kode: 'AKT401', nama: 'Akuntansi Manajemen', sks: 3, semester: 4 },
  { id: 'M06', prodiId: 'P01', kode: 'TIF406', nama: 'Desain Antarmuka Pengguna (UI/UX)', sks: 3, semester: 4 }
];

const defaultKelas = [
  { id: 'K01', mataKuliahId: 'M01', dosenId: 'D01', nama: 'IF-4A' },
  { id: 'K02', mataKuliahId: 'M02', dosenId: 'D02', nama: 'IF-4B' },
  { id: 'K03', mataKuliahId: 'M03', dosenId: 'D03', nama: 'SI-4A' },
  { id: 'K04', mataKuliahId: 'M04', dosenId: 'D04', nama: 'MN-4A' },
  { id: 'K05', mataKuliahId: 'M05', dosenId: 'D05', nama: 'AK-4A' },
  { id: 'K06', mataKuliahId: 'M06', dosenId: 'D02', nama: 'IF-4C' }
];

const defaultQuestions = [
  { id: 'Q01', text: 'Dosen menyampaikan materi perkuliahan secara terstruktur, sistematis, dan mudah dipahami.', category: 'Pedagogik' },
  { id: 'Q02', text: 'Dosen memberikan contoh studi kasus yang relevan dengan perkembangan standar industri saat ini (misalnya implementasi kerangka kerja atau tren desain terbaru).', category: 'Profesionalisme' },
  { id: 'Q03', text: 'Dosen hadir kelas tepat waktu dan memenuhi jumlah pertemuan wajib sesuai dengan jadwal kontrak kuliah yang disepakati.', category: 'Kedisiplinan' },
  { id: 'Q04', text: 'Dosen terbuka terhadap pertanyaan, memberikan solusi atas error atau kendala teknis mahasiswa, serta responsif saat diajak berdiskusi terkait materi kelas.', category: 'Metodologi' }
];

const defaultUsers = [
  { id: 'U01', identifier: 'admin', password: '123', nama: 'Super Admin', role: 'admin', blocked: false },
  
  { id: 'U02', identifier: '10120001', password: '123', nama: 'Rian Hidayat', role: 'mahasiswa', blocked: false, prodiId: 'P01', nim: '10120001' },
  { id: 'U03', identifier: '10120002', password: '123', nama: 'Salsa Bella', role: 'mahasiswa', blocked: false, prodiId: 'P01', nim: '10120002' },
  { id: 'U04', identifier: '10120003', password: '123', nama: 'Dimas Aditya', role: 'mahasiswa', blocked: false, prodiId: 'P02', nim: '10120003' },
  
  { id: 'U05', identifier: '111111', password: '123', nama: 'Dr. Budi Santoso', role: 'dosen', blocked: false, nidn: '111111' },
  { id: 'U06', identifier: '222222', password: '123', nama: 'Ani Wijaya, M.T.', role: 'dosen', blocked: false, nidn: '222222' },
  { id: 'U07', identifier: '333333', password: '123', nama: 'Prof. Roni Wijaya', role: 'dosen', blocked: false, nidn: '333333' },
  { id: 'U08', identifier: '444444', password: '123', nama: 'Dr. Siti Aminah', role: 'dosen', blocked: false, nidn: '444444' },
  
  { id: 'U09', identifier: 'gkm1', password: '123', nama: 'GKM Teknik Informatika', role: 'gkm', blocked: false, prodiId: 'P01' },
  { id: 'U10', identifier: 'gkm2', password: '123', nama: 'GKM Sistem Informasi', role: 'gkm', blocked: false, prodiId: 'P02' },
  { id: 'U11', identifier: 'gkm3', password: '123', nama: 'GKM Manajemen', role: 'gkm', blocked: false, prodiId: 'P03' },
  
  { id: 'U12', identifier: 'gpm1', password: '123', nama: 'GPM Fakultas Teknik', role: 'gpm', blocked: false, fakultasId: 'F01' },
  { id: 'U13', identifier: 'gpm2', password: '123', nama: 'GPM Fakultas Ekonomi', role: 'gpm', blocked: false, fakultasId: 'F02' },
  { id: 'U14', identifier: 'dpm', password: '123', nama: 'Ketua Dewan Penjaminan Mutu', role: 'dpm', blocked: false },
  { id: 'U15', identifier: 'rektor', password: '123', nama: 'Prof. Dr. Ir. H. Ahmad Fauzi (Rektor)', role: 'rektor', blocked: false }
];

// Pre-populate evaluation answers so graphs look rich from the start
const defaultAnswers = [
  // Technical Informatics answers (K01 & K02) - Contains 2 Positive and 2 Negative feedbacks
  { nim: '10120001', kelasId: 'K01', answers: { Q01: 4, Q02: 4, Q03: 4, Q04: 4 }, feedback: 'Penyampaian materi kuliah Desain Antarmuka sangat baik. Dosen menjelaskan konsep dengan sangat terperinci dan sabar.', submittedAt: '2026-07-10T10:00:00.000Z' },
  { nim: '10120002', kelasId: 'K01', answers: { Q01: 2, Q02: 1, Q03: 2, Q04: 1 }, feedback: 'Ini dosen teorinya si Rian ngaco banget ngajarnya, telat masuk terus 30 menit! padahal di jadwal jam 8. Males bgt gw.', submittedAt: '2026-07-10T11:00:00.000Z' },
  { nim: '10120001', kelasId: 'K02', answers: { Q01: 4, Q02: 4, Q03: 4, Q04: 4 }, feedback: 'Sangat puas dengan cara mengajar pak Budi! Dosen sangat membantu dan responsif saat kami menemui error selama praktikum.', submittedAt: '2026-07-10T12:00:00.000Z' },
  { nim: '10120002', kelasId: 'K02', answers: { Q01: 2, Q02: 2, Q03: 2, Q04: 2 }, feedback: 'tempo live coding di lab cepet bgt kek dikejar malink, tolonh diperlambat dong pak budi pratikumnya.', submittedAt: '2026-07-10T13:00:00.000Z' },
  
  // Information Systems answers
  { nim: '10120003', kelasId: 'K03', answers: { Q01: 4, Q02: 4, Q03: 4, Q04: 4 }, feedback: 'Sangat puas dengan cara mengajar Ibu Ani Wijaya. Sangat responsif membantu kendala.', submittedAt: '2026-07-11T09:00:00.000Z' },
  // Management answers (prefilled by some offline student)
  { nim: '10120099', kelasId: 'K04', answers: { Q01: 3, Q02: 3, Q03: 3, Q04: 3 }, feedback: 'Secara umum baik, mohon slide materi diunggah sebelum kelas dimulai.', submittedAt: '2026-07-11T14:00:00.000Z' },
  // Accounting answers (prefilled by some offline student)
  { nim: '10120098', kelasId: 'K05', answers: { Q01: 4, Q02: 4, Q03: 3, Q04: 4 }, feedback: 'Dosen akuntansi mengajar dengan sabar dan memberikan latihan soal yang relevan.', submittedAt: '2026-07-12T08:00:00.000Z' }
];

const defaultApprovals = {
  gkm: {
    'P01': { approved: false, approvedBy: '', approvedAt: '', status: 'pending', revisionComment: '', revisionsCount: 0 },
    'P02': { approved: true, approvedBy: 'GKM Sistem Informasi', approvedAt: '2026-07-13T11:00:00Z', status: 'approved', revisionComment: '', revisionsCount: 0 },
    'P03': { approved: false, approvedBy: '', approvedAt: '', status: 'pending', revisionComment: '', revisionsCount: 0 },
    'P04': { approved: false, approvedBy: '', approvedAt: '', status: 'pending', revisionComment: '', revisionsCount: 0 }
  },
  gpm: {
    'F01': { approved: true, approvedBy: 'GPM Fakultas Teknik', approvedAt: '2026-07-14T09:00:00Z', status: 'approved', revisionComment: '', revisionsCount: 0 },
    'F02': { approved: false, approvedBy: '', approvedAt: '', status: 'pending', revisionComment: '', revisionsCount: 0 }
  },
  finalReleased: false
};

// Dosen performance trends (mocked for chart)
const defaultDosenTrends = {
  'D01': [
    { semester: '2024 Genap', ipk: 3.2 },
    { semester: '2025 Ganjil', ipk: 3.5 },
    { semester: '2025 Genap', ipk: 3.7 }
  ],
  'D02': [
    { semester: '2024 Genap', ipk: 3.0 },
    { semester: '2025 Ganjil', ipk: 3.1 },
    { semester: '2025 Genap', ipk: 3.25 }
  ],
  'D03': [
    { semester: '2024 Genap', ipk: 3.6 },
    { semester: '2025 Ganjil', ipk: 3.8 },
    { semester: '2025 Genap', ipk: 4.0 }
  ],
  'D04': [
    { semester: '2024 Genap', ipk: 2.8 },
    { semester: '2025 Ganjil', ipk: 2.9 },
    { semester: '2025 Genap', ipk: 3.0 }
  ],
  'D05': [
    { semester: '2024 Genap', ipk: 3.4 },
    { semester: '2025 Ganjil', ipk: 3.45 },
    { semester: '2025 Genap', ipk: 3.5 }
  ]
};

export const AppProvider = ({ children }) => {
  // Database States
  const [fakultas, setFakultas] = useState(() => JSON.parse(localStorage.getItem('spmi_fakultas')) || defaultFakultas);
  const [prodi, setProdi] = useState(() => JSON.parse(localStorage.getItem('spmi_prodi')) || defaultProdi);
  const [dosen, setDosen] = useState(() => JSON.parse(localStorage.getItem('spmi_dosen')) || defaultDosen);
  const [mataKuliah, setMataKuliah] = useState(() => JSON.parse(localStorage.getItem('spmi_matakuliah')) || defaultMataKuliah);
  const [kelas, setKelas] = useState(() => JSON.parse(localStorage.getItem('spmi_kelas')) || defaultKelas);
  const [questions, setQuestions] = useState(() => JSON.parse(localStorage.getItem('spmi_questions')) || defaultQuestions);
  const [scale, setScale] = useState(() => parseInt(localStorage.getItem('spmi_scale')) || 4); // default scale is 1-4
  const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('spmi_users')) || defaultUsers);
  const [answers, setAnswers] = useState(() => JSON.parse(localStorage.getItem('spmi_answers')) || defaultAnswers);
  const [approvals, setApprovals] = useState(() => JSON.parse(localStorage.getItem('spmi_approvals')) || defaultApprovals);
  
  // Gatekeeper State
  const [siklusAktif, setSiklusAktif] = useState(() => {
    const saved = localStorage.getItem('spmi_siklus_aktif');
    return saved !== null ? JSON.parse(saved) : true;
  });
  
  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem('spmi_current_user')) || null;
  });

  // Force cache reset on new version to ensure new default questions and mock feedbacks are loaded
  useEffect(() => {
    const currentVersion = '1.3';
    const savedVersion = localStorage.getItem('spmi_version');
    if (savedVersion !== currentVersion) {
      localStorage.clear();
      localStorage.setItem('spmi_version', currentVersion);
      // We will reload the page so state initializes cleanly from default variables
      window.location.reload();
    }
  }, []);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('spmi_fakultas', JSON.stringify(fakultas));
  }, [fakultas]);
  useEffect(() => {
    localStorage.setItem('spmi_prodi', JSON.stringify(prodi));
  }, [prodi]);
  useEffect(() => {
    localStorage.setItem('spmi_dosen', JSON.stringify(dosen));
  }, [dosen]);
  useEffect(() => {
    localStorage.setItem('spmi_matakuliah', JSON.stringify(mataKuliah));
  }, [mataKuliah]);
  useEffect(() => {
    localStorage.setItem('spmi_kelas', JSON.stringify(kelas));
  }, [kelas]);
  useEffect(() => {
    localStorage.setItem('spmi_questions', JSON.stringify(questions));
  }, [questions]);
  useEffect(() => {
    localStorage.setItem('spmi_scale', scale.toString());
  }, [scale]);
  useEffect(() => {
    localStorage.setItem('spmi_users', JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem('spmi_answers', JSON.stringify(answers));
  }, [answers]);
  useEffect(() => {
    localStorage.setItem('spmi_approvals', JSON.stringify(approvals));
  }, [approvals]);
  useEffect(() => {
    localStorage.setItem('spmi_siklus_aktif', JSON.stringify(siklusAktif));
  }, [siklusAktif]);
  useEffect(() => {
    localStorage.setItem('spmi_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  // Auth Handlers
  const login = (identifier, password) => {
    const user = users.find(u => u.identifier === identifier && u.password === password);
    if (!user) {
      throw new Error('NIM/NIDN atau Kata Sandi salah!');
    }
    if (user.blocked) {
      throw new Error('Akses Anda telah diblokir oleh Admin!');
    }
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Evaluation Guard Helper: Check if student has evaluated a class
  const isEvaluated = (nim, kelasId) => {
    return answers.some(ans => ans.nim === nim && ans.kelasId === kelasId);
  };

  // Submit Evaluation
  const submitEvaluation = (nim, kelasId, responseAnswers, feedback = '') => {
    // Evaluation Guard: check again before adding
    if (isEvaluated(nim, kelasId)) {
      throw new Error('Mata kuliah ini sudah Anda evaluasi sebelumnya!');
    }
    const newAnswer = {
      nim,
      kelasId,
      answers: responseAnswers,
      feedback,
      submittedAt: new Date().toISOString()
    };
    setAnswers(prev => [...prev, newAnswer]);
  };

  // Moderation Handler: Update student feedback text
  const updateFeedback = (nim, kelasId, newFeedback) => {
    setAnswers(prev => prev.map(ans => 
      (ans.nim === nim && ans.kelasId === kelasId) 
        ? { ...ans, feedback: newFeedback } 
        : ans
    ));
  };

  // CRUD Fakultas
  const addFakultas = (data) => {
    const newId = `F${String(fakultas.length + 1).padStart(2, '0')}`;
    setFakultas(prev => [...prev, { id: newId, ...data }]);
  };
  const updateFakultas = (id, data) => {
    setFakultas(prev => prev.map(f => f.id === id ? { ...f, ...data } : f));
  };
  const deleteFakultas = (id) => {
    setFakultas(prev => prev.filter(f => f.id !== id));
  };

  // CRUD Prodi
  const addProdi = (data) => {
    const newId = `P${String(prodi.length + 1).padStart(2, '0')}`;
    setProdi(prev => [...prev, { id: newId, ...data }]);
  };
  const updateProdi = (id, data) => {
    setProdi(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };
  const deleteProdi = (id) => {
    setProdi(prev => prev.filter(p => p.id !== id));
  };

  // CRUD Dosen
  const addDosen = (data) => {
    const newId = `D${String(dosen.length + 1).padStart(2, '0')}`;
    setDosen(prev => [...prev, { id: newId, ...data }]);
    // Auto register a user for this lecturer
    setUsers(prev => [...prev, {
      id: `U${String(users.length + 1).padStart(2, '0')}`,
      identifier: data.nidn,
      password: '123',
      nama: data.nama,
      role: 'dosen',
      blocked: false,
      nidn: data.nidn
    }]);
  };
  const updateDosen = (id, data) => {
    const oldDosen = dosen.find(d => d.id === id);
    setDosen(prev => prev.map(d => d.id === id ? { ...d, ...data } : d));
    // Update matching user identifier
    if (oldDosen) {
      setUsers(prev => prev.map(u => u.identifier === oldDosen.nidn ? { ...u, identifier: data.nidn, nama: data.nama } : u));
    }
  };
  const deleteDosen = (id) => {
    const oldDosen = dosen.find(d => d.id === id);
    setDosen(prev => prev.filter(d => d.id !== id));
    if (oldDosen) {
      setUsers(prev => prev.filter(u => u.identifier !== oldDosen.nidn));
    }
  };

  // CRUD Mata Kuliah
  const addMataKuliah = (data) => {
    const newId = `M${String(mataKuliah.length + 1).padStart(2, '0')}`;
    setMataKuliah(prev => [...prev, { id: newId, ...data }]);
  };
  const updateMataKuliah = (id, data) => {
    setMataKuliah(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };
  const deleteMataKuliah = (id) => {
    setMataKuliah(prev => prev.filter(m => m.id !== id));
  };

  // CRUD Kelas
  const addKelas = (data) => {
    const newId = `K${String(kelas.length + 1).padStart(2, '0')}`;
    setKelas(prev => [...prev, { id: newId, ...data }]);
  };
  const updateKelas = (id, data) => {
    setKelas(prev => prev.map(k => k.id === id ? { ...k, ...data } : k));
  };
  const deleteKelas = (id) => {
    setKelas(prev => prev.filter(k => k.id !== id));
  };

  // Form Builder Handlers
  const addQuestion = (data) => {
    const newId = `Q${String(questions.length + 1).padStart(2, '0')}`;
    setQuestions(prev => [...prev, { id: newId, ...data }]);
  };
  const updateQuestion = (id, data) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, ...data } : q));
  };
  const deleteQuestion = (id) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  // User Management
  const addUser = (data) => {
    const newId = `U${String(users.length + 1).padStart(2, '0')}`;
    setUsers(prev => [...prev, { id: newId, blocked: false, ...data }]);
  };
  const toggleBlockUser = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, blocked: !u.blocked } : u));
  };

  // Approvals
  const approveGKM = (prodiId, approverName) => {
    setApprovals(prev => {
      const current = prev.gkm[prodiId] || {};
      return {
        ...prev,
        gkm: {
          ...prev.gkm,
          [prodiId]: {
            approved: true,
            approvedBy: approverName,
            approvedAt: new Date().toISOString(),
            status: 'approved',
            revisionComment: '',
            revisionsCount: current.revisionsCount || 0
          }
        }
      };
    });
  };

  const rejectGKM = (prodiId) => {
    setApprovals(prev => {
      const current = prev.gkm[prodiId] || {};
      return {
        ...prev,
        gkm: {
          ...prev.gkm,
          [prodiId]: {
            approved: false,
            approvedBy: '',
            approvedAt: '',
            status: 'pending',
            revisionComment: '',
            revisionsCount: current.revisionsCount || 0
          }
        }
      };
    });
  };

  const rejectGKMWithComment = (prodiId, comment) => {
    setApprovals(prev => {
      const current = prev.gkm[prodiId] || {};
      const newRevisionsCount = (current.revisionsCount || 0) + 1;
      return {
        ...prev,
        gkm: {
          ...prev.gkm,
          [prodiId]: {
            approved: false,
            approvedBy: '',
            approvedAt: '',
            status: 'revision',
            revisionComment: comment,
            revisionsCount: newRevisionsCount
          }
        }
      };
    });
  };

  const submitUlangGKM = (prodiId, senderName) => {
    setApprovals(prev => {
      const current = prev.gkm[prodiId] || {};
      return {
        ...prev,
        gkm: {
          ...prev.gkm,
          [prodiId]: {
            approved: true,
            approvedBy: senderName || 'GKM',
            approvedAt: new Date().toISOString(),
            status: 'approved',
            revisionComment: current.revisionComment || '',
            revisionsCount: current.revisionsCount || 0
          }
        }
      };
    });
  };

  const approveGPM = (fakultasId, approverName) => {
    setApprovals(prev => {
      const current = prev.gpm[fakultasId] || {};
      return {
        ...prev,
        gpm: {
          ...prev.gpm,
          [fakultasId]: {
            approved: true,
            approvedBy: approverName,
            approvedAt: new Date().toISOString(),
            status: 'approved',
            revisionComment: '',
            revisionsCount: current.revisionsCount || 0
          }
        }
      };
    });
  };

  const rejectGPM = (fakultasId) => {
    setApprovals(prev => {
      const current = prev.gpm[fakultasId] || {};
      return {
        ...prev,
        gpm: {
          ...prev.gpm,
          [fakultasId]: {
            approved: false,
            approvedBy: '',
            approvedAt: '',
            status: 'pending',
            revisionComment: '',
            revisionsCount: current.revisionsCount || 0
          }
        }
      };
    });
  };

  const rejectGPMWithComment = (fakultasId, comment) => {
    setApprovals(prev => {
      const current = prev.gpm[fakultasId] || {};
      const newRevisionsCount = (current.revisionsCount || 0) + 1;
      return {
        ...prev,
        gpm: {
          ...prev.gpm,
          [fakultasId]: {
            approved: false,
            approvedBy: '',
            approvedAt: '',
            status: 'revision',
            revisionComment: comment,
            revisionsCount: newRevisionsCount
          }
        }
      };
    });
  };

  const submitUlangGPM = (fakultasId, senderName) => {
    setApprovals(prev => {
      const current = prev.gpm[fakultasId] || {};
      return {
        ...prev,
        gpm: {
          ...prev.gpm,
          [fakultasId]: {
            approved: true,
            approvedBy: senderName || 'GPM',
            approvedAt: new Date().toISOString(),
            status: 'approved',
            revisionComment: current.revisionComment || '',
            revisionsCount: current.revisionsCount || 0
          }
        }
      };
    });
  };

  const releaseFinal = () => {
    // Verification checks (ensure all prodi are approved at GKM, and all fakultas at GPM)
    const allProdiApproved = prodi.every(p => approvals.gkm[p.id]?.approved);
    const allFakultasApproved = fakultas.every(f => approvals.gpm[f.id]?.approved);

    if (!allProdiApproved || !allFakultasApproved) {
      throw new Error('Tidak dapat rilis final. Masih ada prodi/fakultas yang belum diverifikasi.');
    }

    setApprovals(prev => ({
      ...prev,
      finalReleased: true
    }));
  };

  // Data Analytics Helpers
  const getDosenStats = (dosenNidn) => {
    const targetDosen = dosen.find(d => d.nidn === dosenNidn);
    if (!targetDosen) return { averageScore: 0, totalEvaluations: 0, questionBreakdown: [], trends: [] };
    
    // Find all classes taught by this lecturer
    const dosenKelasList = kelas.filter(k => k.dosenId === targetDosen.id);
    const dosenKelasIds = dosenKelasList.map(k => k.id);
    
    // Find all evaluations for these classes
    const dosenAnswers = answers.filter(ans => dosenKelasIds.includes(ans.kelasId));
    
    // Calculate average score
    let totalScoreSum = 0;
    let totalQuestionCount = 0;
    const questionSums = {};
    const questionCounts = {};

    dosenAnswers.forEach(ans => {
      Object.entries(ans.answers).forEach(([qId, score]) => {
        totalScoreSum += score;
        totalQuestionCount += 1;
        
        questionSums[qId] = (questionSums[qId] || 0) + score;
        questionCounts[qId] = (questionCounts[qId] || 0) + 1;
      });
    });

    const averageScore = totalQuestionCount > 0 ? parseFloat((totalScoreSum / totalQuestionCount).toFixed(2)) : 0;
    
    const questionBreakdown = questions.map(q => {
      const sum = questionSums[q.id] || 0;
      const count = questionCounts[q.id] || 0;
      return {
        id: q.id,
        text: q.text,
        category: q.category,
        average: count > 0 ? parseFloat((sum / count).toFixed(2)) : 0
      };
    });

    // Hardcoded historical trends + current semester
    const history = defaultDosenTrends[targetDosen.id] || [
      { semester: '2024 Genap', ipk: 3.0 },
      { semester: '2025 Ganjil', ipk: 3.2 }
    ];

    const trends = [...history];
    if (dosenAnswers.length > 0) {
      trends.push({ semester: '2025 Genap (Aktif)', ipk: averageScore });
    }

    return {
      averageScore,
      totalEvaluations: dosenAnswers.length,
      questionBreakdown,
      trends
    };
  };

  const toggleSiklus = () => {
    setSiklusAktif(prev => !prev);
  };

  const getAggregateStats = () => {
    // Return performance statistics grouped by Prodi and Fakultas
    const prodiStats = prodi.map(p => {
      // Get all lecturers in this prodi
      const prodiDosenList = dosen.filter(d => d.prodiId === p.id);
      const prodiDosenIds = prodiDosenList.map(d => d.id);
      
      // Get all classes for these lecturers
      const prodiKelasList = kelas.filter(k => prodiDosenIds.includes(k.dosenId));
      const prodiKelasIds = prodiKelasList.map(k => k.id);
      
      // Get all evaluations
      const prodiAnswers = answers.filter(ans => prodiKelasIds.includes(ans.kelasId));
      
      let sum = 0;
      let count = 0;
      prodiAnswers.forEach(ans => {
        Object.values(ans.answers).forEach(val => {
          sum += val;
          count += 1;
        });
      });

      return {
        prodiId: p.id,
        prodiName: p.nama,
        average: count > 0 ? parseFloat((sum / count).toFixed(2)) : 0,
        count: prodiAnswers.length
      };
    });

    const fakultasStats = fakultas.map(f => {
      // Get all prodis in this fakultas
      const fProdis = prodi.filter(p => p.fakultasId === f.id);
      const fProdiIds = fProdis.map(p => p.id);
      
      // Filter prodiStats matching this fakultas and calculate weighted average
      const matchedProdis = prodiStats.filter(ps => fProdiIds.includes(ps.prodiId));
      
      let sum = 0;
      let count = 0;
      matchedProdis.forEach(mp => {
        if (mp.average > 0) {
          sum += mp.average;
          count += 1;
        }
      });

      return {
        fakultasId: f.id,
        fakultasName: f.nama,
        average: count > 0 ? parseFloat((sum / count).toFixed(2)) : 0
      };
    });

    return {
      prodiStats,
      fakultasStats
    };
  };

  return (
    <AppContext.Provider value={{
      fakultas, prodi, dosen, mataKuliah, kelas, questions, scale, users, answers, approvals, currentUser,
      login, logout, isEvaluated, submitEvaluation, updateFeedback,
      addFakultas, updateFakultas, deleteFakultas,
      addProdi, updateProdi, deleteProdi,
      addDosen, updateDosen, deleteDosen,
      addMataKuliah, updateMataKuliah, deleteMataKuliah,
      addKelas, updateKelas, deleteKelas,
      addQuestion, updateQuestion, deleteQuestion, setScale,
      addUser, toggleBlockUser,
      approveGKM, rejectGKM, approveGPM, rejectGPM, releaseFinal,
      rejectGKMWithComment, submitUlangGKM, rejectGPMWithComment, submitUlangGPM,
      siklusAktif, toggleSiklus,
      getDosenStats, getAggregateStats
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
