// NusaStat — dataset: angka resmi Indonesia yang diverifikasi dari rilis
// Badan Pusat Statistik (BPS), Bank Indonesia (BI), Kementerian Perdagangan,
// dan Ditjen Dukcapil Kemendagri. Setiap seri di bawah ini mencantumkan
// sumber dan tahunnya di halaman "Tentang Data". Tidak ada angka karangan:
// bila suatu tahun belum dirilis, seri berhenti di tahun terakhir yang ada.

export const META = {
  siteName: 'NusaStat',
  country: 'Indonesia',
  updated: '26 November 2026',
  note: 'Angka di situs ini disusun dari rilis resmi BPS, BI, Kemendag, dan Dukcapil. NusaStat adalah penyajian independen dan bukan situs resmi BPS.',
};

// ---------------------------------------------------------------- penduduk
// Jumlah penduduk pertengahan tahun, juta jiwa (BPS: Sensus Penduduk 2010 &
// 2020, Proyeksi Penduduk Interim 2020–2023, SUPAS 2025, proyeksi 2026).
export const POPULATION_SERIES = [
  { year: 2010, pop: 237.6, kind: 'Sensus' },
  { year: 2015, pop: 255.4, kind: 'Proyeksi' },
  { year: 2016, pop: 258.9, kind: 'Proyeksi' },
  { year: 2017, pop: 261.9, kind: 'Proyeksi' },
  { year: 2018, pop: 265.0, kind: 'Proyeksi' },
  { year: 2019, pop: 268.1, kind: 'Proyeksi' },
  { year: 2020, pop: 270.2, kind: 'Sensus' },
  { year: 2021, pop: 272.7, kind: 'Proyeksi' },
  { year: 2022, pop: 275.8, kind: 'Proyeksi' },
  { year: 2023, pop: 278.7, kind: 'Proyeksi' },
  { year: 2024, pop: 281.6, kind: 'Proyeksi' },
  { year: 2025, pop: 284.7, kind: 'SUPAS' },
  { year: 2026, pop: 287.2, kind: 'Proyeksi' },
];
export const POPULATION_2024 = 281.6; // juta jiwa, BPS
export const POPULATION_GROWTH_2024 = 1.04; // persen per tahun
export const SEX = { male: 50.46, female: 49.54, ratio: 102 }; // SUPAS 2025

// Struktur umur, SUPAS 2025 (BPS, BRS No. 51/05/Th. XXIX, 5 Mei 2026).
export const AGE_GROUPS = [
  { label: '0–14 tahun (anak)', share: 23.44, note: 'SP2010: 28,87%' },
  { label: '15–64 tahun (produktif)', share: 68.94, note: 'SP2010: 66,09%' },
  { label: '65 tahun ke atas (lansia)', share: 7.62, note: 'SP2010: 5,04%' },
];
export const DEPENDENCY_RATIO = 45.05; // per 100 penduduk produktif, SUPAS 2025
export const ELDERLY_SHARE_60PLUS = 11.97; // persen penduduk 60+, SUPAS 2025
export const TFR_2025 = 2.13; // angka kelahiran total, SUPAS 2025

// Generasi, SUPAS 2025 (persen penduduk).
export const GENERATIONS = [
  { label: 'Gen Z (1997–2012)', share: 24.93 },
  { label: 'Milenial (1981–1996)', share: 24.34 },
  { label: 'Gen X (1965–1980)', share: 19.70 },
  { label: 'Post Gen Z (2013 ke atas)', share: 19.65 },
  { label: 'Baby Boomer (1945–1964)', share: 10.31 },
  { label: 'Pre-Boomer (sebelum 1945)', share: 1.07 },
];

// Penduduk menurut pulau, Semester I 2024 (Dukcapil Kemendagri, DKB).
export const ISLANDS = [
  { label: 'Jawa', share: 55.93, pop: 157.39 },
  { label: 'Sumatera', share: 21.81, pop: 61.58 },
  { label: 'Sulawesi', share: 7.36, pop: 20.78 },
  { label: 'Kalimantan', share: 6.18, pop: 17.45 },
  { label: 'Bali & Nusa Tenggara', share: 5.56, pop: 15.71 },
  { label: 'Maluku & Papua', share: 3.16, pop: 8.89 },
];

// 14 provinsi: penduduk 2024 (ribu jiwa, BPS Proyeksi Interim) + IPM 2024 (BPS).
// Kepadatan 2024 (jiwa/km²) hanya untuk yang dirilis BPS di publikasi provinsi.
export const PROVINCES_POP = [
  { name: 'Jawa Barat', pop: 50345.2, share: 17.88, density: 1359, ipm: 74.92 },
  { name: 'Jawa Timur', pop: 41814.5, share: 14.85, density: 870, ipm: 75.35 },
  { name: 'Jawa Tengah', pop: 37892.3, share: 13.46, density: 1104, ipm: 73.87 },
  { name: 'Sumatera Utara', pop: 15588.5, share: 5.54, density: 215, ipm: 75.76 },
  { name: 'Banten', pop: 12431.4, share: 4.41, density: 1329, ipm: 76.35 },
  { name: 'DKI Jakarta', pop: 10684.9, share: 3.79, density: 16165, ipm: 84.15 },
  { name: 'Sulawesi Selatan', pop: 9463.4, share: 3.36, density: 209, ipm: 75.18 },
  { name: 'Lampung', pop: 9419.6, share: 3.34, density: 281, ipm: 73.13 },
  { name: 'Sumatera Selatan', pop: 8837.3, share: 3.14, density: null, ipm: 73.84 },
  { name: 'Riau', pop: 6728.1, share: 2.39, density: null, ipm: 75.67 },
  { name: 'Sumatera Barat', pop: 5836.2, share: 2.07, density: 139, ipm: 76.43 },
  { name: 'Kalimantan Barat', pop: 5695.5, share: 2.02, density: null, ipm: 71.19 },
  { name: 'Kalimantan Utara', pop: 739.8, share: 0.26, density: null, ipm: 73.41 },
  { name: 'Papua Selatan', pop: 542.1, share: 0.19, density: null, ipm: 68.86 },
];
export const DENSITY_NATIONAL = 149; // jiwa/km², 2024, BPS

// IPM menurut provinsi 2024 (BPS). Urutan alfabetis seperti tabel BPS.
export const PROVINCES_IPM = [
  { name: 'Aceh', ipm: 75.36 }, { name: 'Sumatera Utara', ipm: 75.76 },
  { name: 'Sumatera Barat', ipm: 76.43 }, { name: 'Riau', ipm: 75.67 },
  { name: 'Jambi', ipm: 74.36 }, { name: 'Sumatera Selatan', ipm: 73.84 },
  { name: 'Bengkulu', ipm: 74.91 }, { name: 'Lampung', ipm: 73.13 },
  { name: 'Kep. Bangka Belitung', ipm: 74.55 }, { name: 'Kep. Riau', ipm: 79.89 },
  { name: 'DKI Jakarta', ipm: 84.15 }, { name: 'Jawa Barat', ipm: 74.92 },
  { name: 'Jawa Tengah', ipm: 73.87 }, { name: 'DI Yogyakarta', ipm: 81.62 },
  { name: 'Jawa Timur', ipm: 75.35 }, { name: 'Banten', ipm: 76.35 },
  { name: 'Bali', ipm: 78.63 }, { name: 'Nusa Tenggara Barat', ipm: 73.10 },
  { name: 'Nusa Tenggara Timur', ipm: 69.14 }, { name: 'Kalimantan Barat', ipm: 71.19 },
  { name: 'Kalimantan Tengah', ipm: 74.28 }, { name: 'Kalimantan Selatan', ipm: 75.19 },
  { name: 'Kalimantan Timur', ipm: 78.79 }, { name: 'Kalimantan Utara', ipm: 73.41 },
  { name: 'Sulawesi Utara', ipm: 75.68 }, { name: 'Sulawesi Tengah', ipm: 72.24 },
  { name: 'Sulawesi Selatan', ipm: 75.18 }, { name: 'Sulawesi Tenggara', ipm: 73.62 },
  { name: 'Gorontalo', ipm: 72.01 }, { name: 'Sulawesi Barat', ipm: 70.46 },
  { name: 'Maluku', ipm: 73.40 }, { name: 'Maluku Utara', ipm: 71.84 },
  { name: 'Papua Barat', ipm: 67.69 }, { name: 'Papua Barat Daya', ipm: 69.65 },
  { name: 'Papua Selatan', ipm: 68.86 }, { name: 'Papua Tengah', ipm: 73.83 },
  { name: 'Papua Pegunungan', ipm: 60.25 }, { name: 'Papua', ipm: 54.43 },
];

// ---------------------------------------------------------------- ekonomi
// Pertumbuhan ekonomi (PDB harga konstan), persen yoy (BPS).
export const GDP_GROWTH = [
  { year: 2015, v: 4.88 }, { year: 2016, v: 5.03 }, { year: 2017, v: 5.07 },
  { year: 2018, v: 5.17 }, { year: 2019, v: 5.02 }, { year: 2020, v: -2.07 },
  { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 }, { year: 2025, v: 5.11 },
];
// PDB harga berlaku, triliun rupiah; PDB per kapita (BPS).
export const GDP_NOMINAL = [
  { year: 2023, gdp: 20892, perCapitaRp: 74900000, perCapitaUsd: 4823 },
  { year: 2024, gdp: 22139, perCapitaRp: 78620000, perCapitaUsd: 4960.3 },
  { year: 2025, gdp: 23821.1, perCapitaRp: 83700000, perCapitaUsd: 5083.4 },
];
// Pangsa lapangan usaha terhadap PDB 2024, persen (BPS).
export const SECTORS = [
  { label: 'Industri pengolahan', share: 18.7 },
  { label: 'Perdagangan besar & eceran', share: 12.9 },
  { label: 'Pertanian, kehutanan & perikanan', share: 12.2 },
  { label: 'Konstruksi', share: 9.9 },
  { label: 'Pertambangan & penggalian', share: 7.9 },
  { label: 'Lapangan usaha lainnya', share: 38.4 },
];
// Perdagangan luar negeri, miliar dolar AS (BPS, diolah Kemendag).
export const TRADE = [
  { year: 2021, exports: 231.61, imports: 196.27, surplus: 35.34 },
  { year: 2022, exports: 291.90, imports: 237.44, surplus: 54.46 },
  { year: 2023, exports: 258.82, imports: 221.93, surplus: 36.89 },
  { year: 2024, exports: 264.70, imports: 233.66, surplus: 31.04 },
  { year: 2025, exports: 282.91, imports: 241.86, surplus: 41.05 },
];
export const TRADE_STREAK_MONTHS = 67; // bulan surplus beruntun s.d. Nov 2025
export const EXPORT_MANUFACTURING_SHARE_2025 = 80.27; // persen ekspor 2025

// Moneter (Bank Indonesia, RDG 21–22 Okt 2025).
export const MONETARY = {
  biRate: 4.75, depositFacility: 3.75, lendingFacility: 5.50,
  inflationTarget: '2,5±1%',
  reservesSep2025: 148.7, // miliar dolar AS
  rateCutSinceSep2024: 150, // basis poin
};

// ---------------------------------------------------------------- harga
// Inflasi Desember (yoy), persen (BPS).
export const INFLATION = [
  { year: 2015, v: 3.35 }, { year: 2016, v: 3.02 }, { year: 2017, v: 3.61 },
  { year: 2018, v: 3.13 }, { year: 2019, v: 2.72 }, { year: 2020, v: 1.68 },
  { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 }, { year: 2023, v: 2.61 },
  { year: 2024, v: 1.57 },
];

// ---------------------------------------------------------------- kerja
// Tingkat Pengangguran Terbuka, Agustus, persen (BPS Sakernas).
export const UNEMPLOYMENT = [
  { year: 2015, v: 6.18 }, { year: 2016, v: 5.61 }, { year: 2017, v: 5.50 },
  { year: 2018, v: 5.34 }, { year: 2019, v: 5.23 }, { year: 2020, v: 7.07 },
  { year: 2021, v: 6.49 }, { year: 2022, v: 5.86 }, { year: 2023, v: 5.32 },
  { year: 2024, v: 4.91 }, { year: 2025, v: 4.84 }, { year: 2026, v: 4.75 },
];
export const LABOUR = {
  aug2024: { employed: 144.64, unemployed: 7.47, labourForce: 152.11, informal: 57.95 },
  aug2026: { employed: 147.99, unemployed: 7.38, labourForce: 155.37, informal: 57.93, underemployed: 8.68 },
  graduateTpt2024: 5.63, // TPT lulusan universitas, Agustus 2024 — tertinggi menurut pendidikan
};

// ---------------------------------------------------------------- masyarakat
// Kemiskinan, persen penduduk (BPS). Maret & September.
export const POVERTY = [
  { label: 'Mar 2020', v: 9.78, poor: 26.42 }, { label: 'Sep 2020', v: 10.19, poor: 27.55 },
  { label: 'Mar 2021', v: 10.14, poor: 27.54 }, { label: 'Sep 2021', v: 9.71, poor: 26.50 },
  { label: 'Mar 2022', v: 9.54, poor: 26.16 }, { label: 'Sep 2022', v: 9.57, poor: 26.36 },
  { label: 'Mar 2023', v: 9.36, poor: 25.90 }, { label: 'Sep 2023', v: 9.36, poor: 25.79 },
  { label: 'Mar 2024', v: 9.03, poor: 25.22 }, { label: 'Sep 2024', v: 8.57, poor: 24.06 },
  { label: 'Mar 2025', v: 8.47, poor: 23.85 }, { label: 'Sep 2025', v: 8.25, poor: 23.36 },
  { label: 'Mar 2026', v: 8.07, poor: 22.93 },
];
export const POVERTY_LINE_MAR_2026 = 669235; // Rp/kapita/bulan, BPS
export const POVERTY_LINE_MAR_2025 = 609160; // Rp/kapita/bulan, BPS
export const POVERTY_LINE_SEP_2025 = 641443; // Rp/kapita/bulan, BPS
export const GINI = [
  { label: 'Mar 2024', v: 0.379 }, { label: 'Sep 2024', v: 0.381 },
  { label: 'Mar 2025', v: 0.375 }, { label: 'Sep 2025', v: 0.363 },
]; // rasio gini pengeluaran, BPS
export const POVERTY_URBAN_SEP_2024 = 6.66;
export const POVERTY_RURAL_SEP_2024 = 11.34;

// IPM (BPS, metode baru). 2020–2026.
export const HDI = [
  { year: 2020, v: 71.94 }, { year: 2021, v: 72.29 }, { year: 2022, v: 73.77 },
  { year: 2023, v: 74.39 }, { year: 2024, v: 75.02 }, { year: 2025, v: 75.90 },
  { year: 2026, v: 76.59 },
];
// Komponen IPM (BPS): umur harapan hidup (tahun), harapan lama sekolah
// (tahun), rata-rata lama sekolah (tahun).
export const HDI_COMPONENTS = [
  { year: 2024, uhh: 74.15, hls: 13.21, rls: 8.85 },
  { year: 2025, uhh: 74.47, hls: 13.30, rls: 9.07 },
  { year: 2026, uhh: 74.68, hls: 13.34, rls: 9.16 },
];

// ---------------------------------------------------------------- rilis terbaru
export const RELEASES = [
  { date: '5 Nov 2026', title: 'IPM Indonesia 2026 mencapai 76,59', source: 'BPS' },
  { date: '5 Agu 2026', title: 'Kemiskinan Maret 2026 turun ke 8,07% (22,93 juta jiwa)', source: 'BPS' },
  { date: '5 Mei 2026', title: 'SUPAS 2025: penduduk 284,67 juta jiwa', source: 'BPS' },
  { date: '5 Feb 2026', title: 'Ekonomi 2025 tumbuh 5,11%; PDB Rp23.821,1 triliun', source: 'BPS' },
  { date: '6 Feb 2026', title: 'Surplus perdagangan 2025 US$41,05 miliar', source: 'Kemendag' },
  { date: '22 Okt 2025', title: 'BI-Rate ditahan 4,75%', source: 'Bank Indonesia' },
];

// Daftar indikator untuk kotak pencarian di beranda (nama → rute).
export const INDICATORS = [
  { name: 'Jumlah penduduk', route: '#/penduduk', desc: '281,6 juta jiwa (2024)' },
  { name: 'Pertumbuhan penduduk', route: '#/penduduk', desc: '1,04% per tahun (2024)' },
  { name: 'Struktur umur & bonus demografi', route: '#/penduduk', desc: '68,94% usia produktif' },
  { name: 'Penduduk menurut provinsi', route: '#/provinsi', desc: '14 provinsi terbesar' },
  { name: 'Kepadatan penduduk', route: '#/provinsi', desc: 'DKI Jakarta 16.165 jiwa/km²' },
  { name: 'Pertumbuhan ekonomi (PDB)', route: '#/ekonomi', desc: '5,11% (2025)' },
  { name: 'PDB per kapita', route: '#/ekonomi', desc: 'Rp83,7 juta (2025)' },
  { name: 'Lapangan usaha / sektor', route: '#/ekonomi', desc: 'Industri 18,7% dari PDB' },
  { name: 'Ekspor & impor', route: '#/ekonomi', desc: 'Surplus US$41,05 miliar (2025)' },
  { name: 'Inflasi', route: '#/harga-kerja', desc: '1,57% (Des 2024, yoy)' },
  { name: 'BI-Rate', route: '#/harga-kerja', desc: '4,75% (Okt 2025)' },
  { name: 'Pengangguran terbuka (TPT)', route: '#/harga-kerja', desc: '4,75% (Agu 2026)' },
  { name: 'Pekerja informal', route: '#/harga-kerja', desc: '57,93% (Agu 2026)' },
  { name: 'Kemiskinan', route: '#/masyarakat', desc: '8,07% (Mar 2026)' },
  { name: 'Garis kemiskinan', route: '#/masyarakat', desc: 'Rp669.235/kapita/bulan' },
  { name: 'Indeks Pembangunan Manusia (IPM)', route: '#/masyarakat', desc: '76,59 (2026)' },
  { name: 'Umur harapan hidup', route: '#/masyarakat', desc: '74,68 tahun (2026)' },
  { name: 'IPM menurut provinsi', route: '#/provinsi', desc: 'DKI Jakarta tertinggi 84,15' },
];
