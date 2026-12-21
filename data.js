const PROJECT = { name: 'Blok Pejabat 8 Tingkat, Seksyen 13 Shah Alam', contractor: 'Teguh Bina Sdn Bhd (G7)', value: 48.5e6, start: '2026-03-02', end: '2027-08-30', today: '2026-12-13' };
const PHOTOS = [
  { id: 'p1', img: 'assets/site-crack.jpg', file: 'IMG_0412.jpg', icon: '🧱', bg: 'linear-gradient(135deg,#d9b38c,#a97b52)', zone: 'Aras 3, Grid C-4', time: '12 Dis 2026, 09:14', by: 'Penyelia tapak',
    ai: { cat: 'Kecacatan', sub: 'Retak menegak pada dinding konkrit', sev: 'Sederhana', owner: 'Kontraktor struktur (Teguh Bina)', due: 3, ref: 'A-301 Rev C',  } },
  { id: 'p2', img: 'assets/site-rebar.jpg', file: 'IMG_0418.jpg', icon: '🔩', bg: 'linear-gradient(135deg,#9aa6b2,#5d6b78)', zone: 'Aras 4, Rasuk B12', time: '12 Dis 2026, 10:02', by: 'Penyelia tapak',
    ai: { cat: 'Kecacatan struktur', sub: 'Konkrit pecah, besi tetulang terdedah', sev: 'Tinggi', owner: 'Kontraktor struktur (Teguh Bina)', due: 1, ref: 'S-204 Rev B',  } },
  { id: 'p3', img: 'assets/site-worker.jpg', file: 'IMG_0421.jpg', icon: '⛑️', bg: 'linear-gradient(135deg,#f2c14e,#d9822b)', zone: 'Aras 5, Kerja besi papak', time: '12 Dis 2026, 11:37', by: 'Pegawai keselamatan',
    ai: { cat: 'Keselamatan', sub: 'Pekerja tanpa topi keselamatan semasa kerja besi', sev: 'Tinggi', owner: 'Pegawai Keselamatan Tapak', due: 0, ref: 'Pelan Keselamatan Tapak',  } },
  { id: 'p4', img: 'assets/site-water.jpg', file: 'IMG_0430.jpg', icon: '💧', bg: 'linear-gradient(135deg,#8ecae6,#3a86b4)', zone: 'Aras Bawah, Koridor servis', time: '12 Dis 2026, 14:20', by: 'Penyelia tapak',
    ai: { cat: 'Kesihatan', sub: 'Air bertakung, risiko pembiakan aedes', sev: 'Sederhana', owner: 'Kontraktor utama (Teguh Bina)', due: 1, ref: '-',  } },
  { id: 'p5', img: 'assets/site-trunking.jpg', file: 'IMG_0433.jpg', icon: '🔌', bg: 'linear-gradient(135deg,#b8a1e3,#6c4fc2)', zone: 'Stor bahan, Zon B', time: '12 Dis 2026, 15:05', by: 'Penyelia tapak',
    ai: { cat: 'Kualiti bahan', sub: 'Besi tetulang berkarat teruk di stor', sev: 'Sederhana', owner: 'Kontraktor struktur (Teguh Bina)', due: 3, ref: 'Spesifikasi besi tetulang',  } },
  { id: 'p6', img: 'assets/site-scaffold.jpg', file: 'IMG_0440.jpg', icon: '🪜', bg: 'linear-gradient(135deg,#c7d36f,#7f9a2f)', zone: 'Fasad Timur', time: '12 Dis 2026, 16:48', by: 'Pegawai keselamatan',
    ai: { cat: 'Keselamatan', sub: 'Perancah tanpa tag pemeriksaan', sev: 'Tinggi', owner: 'Subkon perancah (Kukuh Scaffold)', due: 0, ref: 'Pelan Keselamatan Tapak',  } }
];
const DRAWINGS = [
  { no: 'A-301', rev: 'C', title: 'Pelan Arkitek Aras 3', disc: 'Arkitek', aras: 3, date: '2026-10-14', status: 'Untuk Pembinaan' },
  { no: 'A-301', rev: 'B', title: 'Pelan Arkitek Aras 3', disc: 'Arkitek', aras: 3, date: '2026-07-02', status: 'Digantikan' },
  { no: 'S-203', rev: 'D', title: 'Pelan Rasuk & Papak Aras 3', disc: 'Struktur', aras: 3, date: '2026-11-28', status: 'Untuk Pembinaan', note: 'Rasuk B12 diturunkan 150 mm. Tetulang tambahan di bukaan saluran M&E grid C-4.' },
  { no: 'S-203', rev: 'C', title: 'Pelan Rasuk & Papak Aras 3', disc: 'Struktur', aras: 3, date: '2026-09-09', status: 'Digantikan', note: 'Saiz tiang C-3 dan C-4 dibesarkan ke 600x600.' },
  { no: 'S-204', rev: 'B', title: 'Pelan Rasuk & Papak Aras 4', disc: 'Struktur', aras: 4, date: '2026-11-03', status: 'Untuk Pembinaan', note: 'Penutup konkrit rasuk luar ditambah ke 40 mm.' },
  { no: 'S-205', rev: 'A', title: 'Pelan Rasuk & Papak Aras 5', disc: 'Struktur', aras: 5, date: '2026-11-20', status: 'Untuk Pembinaan' },
  { no: 'E-110', rev: 'C', title: 'Pendawaian & Trunking Aras 3', disc: 'Elektrik', aras: 3, date: '2026-11-15', status: 'Untuk Pembinaan', note: 'Trunking utama dialih ke dinding utara bilik elektrik.' },
  { no: 'E-110', rev: 'B', title: 'Pendawaian & Trunking Aras 3', disc: 'Elektrik', aras: 3, date: '2026-08-21', status: 'Digantikan' },
  { no: 'M-220', rev: 'B', title: 'Saluran Hawa Dingin Aras 3', disc: 'Mekanikal', aras: 3, date: '2026-10-30', status: 'Untuk Semakan' },
  { no: 'M-221', rev: 'A', title: 'Saluran Hawa Dingin Aras 4', disc: 'Mekanikal', aras: 4, date: '2026-10-30', status: 'Untuk Semakan' },
  { no: 'A-501', rev: 'A', title: 'Pelan Arkitek Aras 5', disc: 'Arkitek', aras: 5, date: '2026-09-18', status: 'Untuk Pembinaan' }
];
const RFIS = [
  { no: 'RFI-041', aras: 3, title: 'Saluran M&E bercanggah dengan rasuk B12', status: 'Terbuka', days: 9, to: 'Jurutera Struktur', drawings: ['S-203', 'M-220'] },
  { no: 'RFI-043', aras: 4, title: 'Penutup konkrit rasuk luar tidak jelas', status: 'Dijawab', days: 2, to: 'Jurutera Struktur', drawings: ['S-204'] },
  { no: 'RFI-046', aras: 3, title: 'Kedudukan papan suis utama', status: 'Terbuka', days: 4, to: 'Jurutera M&E', drawings: ['E-110'] },
  { no: 'RFI-047', aras: 5, title: 'Butiran tangga kecemasan', status: 'Terbuka', days: 1, to: 'Arkitek', drawings: ['A-501'] }
];
const ACTIVITIES = [
  { name: 'Struktur Aras 5', plan: 85, actual: 61, dur: 28, float: 0, crit: true },
  { name: 'Struktur Aras 6', plan: 20, actual: 6, dur: 28, float: 0, crit: true },
  { name: 'Kerja bata Aras 3', plan: 70, actual: 64, dur: 30, float: 10, crit: false },
  { name: 'Pemasangan saluran M&E Aras 3', plan: 40, actual: 18, dur: 35, float: 5, crit: false },
  { name: 'Kerja bata Aras 4', plan: 30, actual: 28, dur: 30, float: 12, crit: false },
  { name: 'Kalis air bumbung blok servis', plan: 100, actual: 100, dur: 10, float: 8, crit: false },
  { name: 'Pemasangan lif (pesanan)', plan: 50, actual: 50, dur: 120, float: 15, crit: false },
  { name: 'Fasad kaca Timur (reka bentuk kedai)', plan: 60, actual: 35, dur: 40, float: 6, crit: false }
];
const DIARY = [
  { d: '07 Dis', weather: 'Cerah', workers: 112, note: 'Kerja normal.' },
  { d: '08 Dis', weather: 'Hujan lebat petang', workers: 108, note: 'Konkrit papak aras 5 ditangguh 4 jam kerana hujan.' },
  { d: '09 Dis', weather: 'Hujan', workers: 96, note: 'Lori konkrit lewat 3 jam. Pekerja asing 12 orang belum sampai.' },
  { d: '10 Dis', weather: 'Mendung', workers: 94, note: 'Menunggu jawapan RFI-041 untuk saluran M&E aras 3.' },
  { d: '11 Dis', weather: 'Hujan lebat petang', workers: 99, note: 'Kren menara berhenti 2 jam kerana angin kuat.' },
  { d: '12 Dis', weather: 'Cerah', workers: 101, note: 'Pemeriksaan keselamatan jumpa 2 isu tinggi. Lori konkrit lewat 2 jam.' },
  { d: '13 Dis', weather: 'Cerah', workers: 103, note: 'Kerja normal. Lukisan kedai fasad belum lulus.' }
];

const STATES = { Selangor: 1.00, 'Kuala Lumpur': 1.04, Johor: 0.98, 'Pulau Pinang': 1.02, Perak: 0.95, Kedah: 0.94, Kelantan: 0.93, Pahang: 0.96, Sabah: 1.15, Sarawak: 1.12 };
const RATES = { konkrit: 330, besi: 3550, bata: 450, buruh: 145 }; // RM/m3, RM/tan, RM/1000 bata, RM/hari-orang (purata)
const BTYPES = {
  teres: { label: 'Rumah teres', k: 0.32, b: 38, br: 95, l: 1.5, other: 2.9 },
  banglo: { label: 'Rumah banglo', k: 0.36, b: 45, br: 100, l: 1.8, other: 3.3 },
  kedai: { label: 'Kedai pejabat', k: 0.42, b: 55, br: 80, l: 1.7, other: 2.8 },
  gudang: { label: 'Gudang / kilang', k: 0.28, b: 30, br: 20, l: 0.9, other: 3.0 },
  sekolah: { label: 'Bangunan sekolah', k: 0.38, b: 48, br: 90, l: 1.6, other: 3.0 }
};
const MONTHS = []; for (let y = 2025; y <= 2026; y++) for (let m = 1; m <= 12; m++) MONTHS.push(`${y}-${String(m).padStart(2, '0')}`);
function series(base, trend, amp, seed) {
  return MONTHS.map((_, i) => Math.round((base * (1 + trend * i) + amp * Math.sin(i / 1.9 + seed) + amp * 0.4 * Math.cos(i * 1.3 + seed)) * 100) / 100);
}
const MATERIALS = [
  { id: 'besi', name: 'Besi tetulang (Y12)', unit: 'RM/tan', data: series(3320, 0.0042, 70, 1) },
  { id: 'simen', name: 'Simen Portland (50 kg)', unit: 'RM/beg', data: series(21.4, 0.0021, 0.35, 2) },
  { id: 'readymix', name: 'Konkrit siap bancuh G30', unit: 'RM/m³', data: series(305, 0.0030, 5, 3) },
  { id: 'pasir', name: 'Pasir sungai', unit: 'RM/tan', data: series(46, -0.0012, 1.6, 4) },
  { id: 'diesel', name: 'Diesel (industri)', unit: 'RM/liter', data: series(3.05, 0.0018, 0.07, 5) }
];
/* ---------------- CEA ---------------- */
const GRADE_LIMIT = { G1: 200e3, G2: 500e3, G3: 1e6, G4: 3e6, G5: 5e6, G6: 10e6, G7: Infinity };
const REGISTRY = {
  '0120201188-SL098712': { co: 'Seri Gemilang Bina Sdn Bhd', grade: 'G4', expiry: '2027-04-30' },
  '0120150923-JH045511': { co: 'Puncak Delima Construction', grade: 'G3', expiry: '2026-09-30' },
  '0120180611-SL077301': { co: 'Mega Tegap Engineering Sdn Bhd', grade: 'G7', expiry: '2027-11-30' },
  '0120120415-PG031290': { co: 'Ikhlas Jaya Enterprise', grade: 'G2', expiry: '2027-02-28' }
};
const SITES = [
  { id: 'T01', name: 'Kedai pejabat 3 tingkat (6 unit)', loc: 'Bangi', district: 'Hulu Langat', reg: '0120201188-SL098712', boardCo: 'SERI GEMILANG BINA SDN BHD', value: 4.6e6, ppp: false, workers: 38, pass: 31, lastDays: 410, complaints: 2, accidents: 0 },
  { id: 'T02', name: 'Gudang 1 tingkat', loc: 'Semenyih', district: 'Hulu Langat', reg: '0120150923-JH045511', boardCo: 'PUNCAK DELIMA CONSTRUCTION', value: 850e3, ppp: true, workers: 22, pass: 22, lastDays: 95, complaints: 0, accidents: 0 },
  { id: 'T03', name: 'Kondominium 28 tingkat', loc: 'Cheras', district: 'Hulu Langat', reg: '0120180611-SL077301', boardCo: 'MEGA TEGAP ENGINEERING SDN BHD', value: 182e6, ppp: true, workers: 410, pass: 392, lastDays: 60, complaints: 1, accidents: 1 },
  { id: 'T04', name: 'Banglo 2 tingkat', loc: 'Kajang', district: 'Hulu Langat', reg: '0120990000-SL000000', boardCo: 'CAHAYA TERANG RESOURCES', value: 1.4e6, ppp: false, workers: 14, pass: 6, lastDays: 999, complaints: 3, accidents: 0 },
  { id: 'T05', name: 'Sekolah tambahan 4 kelas', loc: 'Dengkil', district: 'Sepang', reg: '0120120415-PG031290', boardCo: 'IKHLAS JAYA ENTERPRISE', value: 980e3, ppp: true, workers: 18, pass: 17, lastDays: 220, complaints: 0, accidents: 0 },
  { id: 'T06', name: 'Jalan masuk taman industri', loc: 'Salak Tinggi', district: 'Sepang', reg: '0120180611-SL077301', boardCo: 'MEGA TEGAP ENGINEERING SDN BHD', value: 12.5e6, ppp: true, workers: 64, pass: 60, lastDays: 30, complaints: 0, accidents: 0 },
  { id: 'T07', name: 'Pusat komuniti', loc: 'Bangi', district: 'Hulu Langat', reg: '0120150923-JH045511', boardCo: 'PUNCAK DELIMA CONSTRUCTION', value: 2.2e6, ppp: true, workers: 26, pass: 19, lastDays: 300, complaints: 1, accidents: 0 },
  { id: 'T08', name: 'Rumah teres 40 unit', loc: 'Cyberjaya', district: 'Sepang', reg: '0120201188-SL098712', boardCo: 'SERI GEMILANG BINA SDN BHD', value: 9.8e6, ppp: true, workers: 85, pass: 70, lastDays: 180, complaints: 2, accidents: 1 },
  { id: 'T09', name: 'Ubah suai surau', loc: 'Kajang', district: 'Hulu Langat', reg: '0120120415-PG031290', boardCo: 'IKHLAS JAYA ENTERPRISE', value: 160e3, ppp: true, workers: 6, pass: 6, lastDays: 500, complaints: 0, accidents: 0 },
  { id: 'T10', name: 'Klinik desa', loc: 'Sungai Pelek', district: 'Sepang', reg: '0120150923-JH045511', boardCo: 'PUNCAK DELIMA CONSTRUCTION', value: 3.1e6, ppp: false, workers: 30, pass: 24, lastDays: 640, complaints: 0, accidents: 0 },
  { id: 'T11', name: 'Kilang 2 tingkat', loc: 'Balakong', district: 'Hulu Langat', reg: '0120180611-SL077301', boardCo: 'MEGA TEGAP ENGINEERING SDN BHD', value: 26e6, ppp: true, workers: 120, pass: 118, lastDays: 45, complaints: 0, accidents: 0 },
  { id: 'T12', name: 'Pagar & longkang taman', loc: 'Semenyih', district: 'Hulu Langat', reg: '0120990000-SL000000', boardCo: 'CAHAYA TERANG RESOURCES', value: 420e3, ppp: false, workers: 9, pass: 2, lastDays: 999, complaints: 4, accidents: 0 }
];
