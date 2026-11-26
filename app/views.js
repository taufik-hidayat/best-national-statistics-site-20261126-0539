// NusaStat — page renderers. Each route renders its own page into #app and
// wires its controls (range buttons, chart-type toggles, search, sort, CSV
// download, province picker). Nothing here fetches anything: every figure
// comes from data.js.

import {
  META, POPULATION_SERIES, POPULATION_2024, POPULATION_GROWTH_2024, SEX,
  AGE_GROUPS, DEPENDENCY_RATIO, ELDERLY_SHARE_60PLUS, TFR_2025, GENERATIONS,
  ISLANDS, PROVINCES_POP, PROVINCES_IPM, DENSITY_NATIONAL, GDP_GROWTH,
  GDP_NOMINAL, SECTORS, TRADE, TRADE_STREAK_MONTHS, EXPORT_MANUFACTURING_SHARE_2025,
  MONETARY, INFLATION, UNEMPLOYMENT, LABOUR, POVERTY, POVERTY_LINE_MAR_2026,
  POVERTY_LINE_MAR_2025, POVERTY_LINE_SEP_2025, POVERTY_URBAN_SEP_2024,
  POVERTY_RURAL_SEP_2024, GINI, HDI, HDI_COMPONENTS, RELEASES, INDICATORS,
} from './data.js';
import { lineChart, barChart, hbarChart, groupedBarChart, donutChart, esc } from './charts.js';

const fmt = (v, d = 0) => Number(v).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtRp = (t) => `Rp${fmt(t, 1).replace(',0', '')} triliun`;

function kpi(value, label, sub, route) {
  const inner = `<div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div>`;
  return route ? `<a class="kpi" href="${route}">${inner}</a>` : `<div class="kpi">${inner}</div>`;
}

function source(text) { return `<p class="source">Sumber: ${text}</p>`; }

function chartCard(title, sub, chartHtml, src) {
  return `<section class="card chart-card"><h3>${title}</h3><p class="card-sub">${sub}</p>${chartHtml}${source(src)}</section>`;
}

function downloadCsv(filename, header, rows) {
  const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [header.map(q).join(';')].concat(rows.map((r) => r.map(q).join(';'))).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function csvButton(id) {
  return `<button class="btn" type="button" data-csv="${id}">Unduh CSV</button>`;
}

// ---------------------------------------------------------------- beranda
export function viewHome() {
  const lastGdp = GDP_GROWTH[GDP_GROWTH.length - 1];
  const lastPop = POPULATION_SERIES[POPULATION_SERIES.length - 1];
  return `
  <section class="hero">
    <p class="eyebrow">Portal Statistik Indonesia &middot; Data resmi BPS, BI &amp; Kemendag</p>
    <h1>Indonesia dalam angka.</h1>
    <p class="lede">Penduduk, ekonomi, harga, pekerjaan, dan kesejahteraan — 287 juta jiwa
    dalam satu tempat. Semua angka di bawah ini angka resmi yang bisa dilacak
    ke rilisnya, diperbarui ${META.updated}.</p>
    <div class="search-box">
      <label for="indicator-search">Cari indikator</label>
      <input id="indicator-search" type="search" placeholder="Contoh: inflasi, IPM, ekspor…" autocomplete="off">
      <ul id="indicator-results" class="search-results" aria-live="polite"></ul>
    </div>
  </section>

  <section class="kpi-grid" aria-label="Angka utama">
    ${kpi(fmt(POPULATION_2024, 1) + ' jt', 'Penduduk', '2024 · tumbuh 1,04%/tahun', '#/penduduk')}
    ${kpi(fmt(lastGdp.v, 2) + '%', 'Pertumbuhan ekonomi', 'PDB 2025 · Rp23.821,1 triliun', '#/ekonomi')}
    ${kpi('1,57%', 'Inflasi', 'Desember 2024 (yoy) · sasaran BI 2,5±1%', '#/harga-kerja')}
    ${kpi('4,75%', 'Pengangguran terbuka', 'Agustus 2026 · 7,38 juta orang', '#/harga-kerja')}
    ${kpi('8,07%', 'Penduduk miskin', 'Maret 2026 · 22,93 juta jiwa', '#/masyarakat')}
    ${kpi('76,59', 'Indeks Pembangunan Manusia', '2026 · kategori tinggi', '#/masyarakat')}
  </section>

  <div class="grid-2">
    ${chartCard('Pertumbuhan ekonomi, 2015–2025',
      'PDB harga konstan, persen per tahun. Kontraksi 2020 adalah pandemi COVID-19.',
      lineChart(GDP_GROWTH.map((d) => ({ x: String(d.year), y: d.v })), { unit: '%', color: '#0e6b5c' }),
      'BPS, Berita Resmi Statistik PDB.')}
    ${chartCard('Jumlah penduduk, 2010–2026',
      'Juta jiwa, pertengahan tahun. 2025 hasil SUPAS, 2026 proyeksi.',
      barChart(POPULATION_SERIES.map((d) => ({ x: String(d.year), y: d.pop })), { unit: ' jt', decimals: 1 }),
      'BPS: Sensus Penduduk, Proyeksi Interim, SUPAS 2025.')}
  </div>

  <div class="grid-2">
    ${chartCard('Di mana penduduk tinggal',
      'Pangsa penduduk menurut pulau, Semester I 2024. Jawa menampung lebih dari separuh penduduk.',
      donutChart(ISLANDS.map((d) => ({ label: d.label, value: d.share }))),
      'Ditjen Dukcapil Kemendagri, Data Kependudukan Bersih Semester I 2024.')}
    <section class="card">
      <h3>Rilis terbaru</h3>
      <p class="card-sub">Yang baru diumumkan lembaga statistik.</p>
      <ul class="releases">
        ${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-title">${esc(r.title)}</span><span class="rel-src">${esc(r.source)}</span></li>`).join('')}
      </ul>
      <p class="card-sub">Terakhir diperbarui ${META.updated}. Lihat daftar lengkap sumber di
      <a href="#/tentang-data">Tentang Data</a>.</p>
    </section>
  </div>

  <section class="card">
    <h3>Jelajahi menurut topik</h3>
    <p class="card-sub">Lima halaman topik, masing-masing dengan grafik, tabel, dan sumber.</p>
    <div class="topic-links">
      <a href="#/penduduk"><strong>Penduduk</strong><span>287,2 juta jiwa (2026) · struktur umur · provinsi</span></a>
      <a href="#/ekonomi"><strong>Ekonomi</strong><span>PDB, sektor, perdagangan &amp; moneter</span></a>
      <a href="#/harga-kerja"><strong>Harga &amp; Kerja</strong><span>Inflasi, BI-Rate &amp; pengangguran</span></a>
      <a href="#/masyarakat"><strong>Masyarakat</strong><span>Kemiskinan, IPM &amp; pendidikan</span></a>
      <a href="#/provinsi"><strong>Provinsi</strong><span>Bandingkan 38 provinsi menurut IPM</span></a>
    </div>
  </section>`;
}

export function bindHome() {
  const input = document.getElementById('indicator-search');
  const list = document.getElementById('indicator-results');
  if (!input || !list) return;
  const render = () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      list.innerHTML = '<li class="hint">Ketik minimal 2 huruf — misalnya “inflasi” atau “IPM”.</li>';
      return;
    }
    const hits = INDICATORS.filter((d) => (d.name + ' ' + d.desc).toLowerCase().includes(q)).slice(0, 8);
    list.innerHTML = hits.length
      ? hits.map((d) => `<li><a href="${d.route}">${esc(d.name)} <span>${esc(d.desc)}</span></a></li>`).join('')
      : '<li class="hint">Tidak ada indikator yang cocok. Coba “penduduk”, “ekspor”, atau “kemiskinan”.</li>';
  };
  input.addEventListener('input', render);
  render();
}

// ---------------------------------------------------------------- penduduk
export function viewPopulation() {
  const ranges = { all: [2010, 2026], mid: [2015, 2026], recent: [2020, 2026] };
  const state = { range: 'all' };
  const chartFor = (key) => {
    const [a, b] = ranges[key];
    return barChart(
      POPULATION_SERIES.filter((d) => d.year >= a && d.year <= b).map((d) => ({ x: String(d.year), y: d.pop })),
      { unit: ' jt', decimals: 1 },
    );
  };
  return `
  <section class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Penduduk</h1>
    <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhannya
    melambat — dari 1,43% per tahun pada 2010 menjadi sekitar 1% pada 2025 — sementara
    penduduk usia produktif masih mendominasi.</p>
  </section>

  <section class="kpi-grid" aria-label="Angka utama penduduk">
    ${kpi(fmt(POPULATION_2024, 1) + ' jt', 'Penduduk 2024', 'Proyeksi BPS · 2025: 284,7 jt (SUPAS)')}
    ${kpi(fmt(POPULATION_GROWTH_2024, 2) + '%', 'Laju pertumbuhan', '2024 · 2010: 1,43% per tahun')}
    ${kpi(fmt(DENSITY_NATIONAL) + '/km²', 'Kepadatan nasional', '2024 · DKI Jakarta: 16.165/km²')}
    ${kpi(SEX.ratio + ' : 100', 'Rasio jenis kelamin', '102 laki-laki per 100 perempuan (SUPAS 2025)')}
  </section>

  <section class="card chart-card">
    <h3>Jumlah penduduk menurut tahun</h3>
    <p class="card-sub">Juta jiwa, pertengahan tahun. Pilih rentang untuk memperbesar.</p>
    <div class="controls" role="group" aria-label="Rentang tahun">
      <button type="button" data-range="all" class="chip active">2010–2026</button>
      <button type="button" data-range="mid" class="chip">2015–2026</button>
      <button type="button" data-range="recent" class="chip">2020–2026</button>
    </div>
    <div id="pop-chart">${chartFor('all')}</div>
    ${source('BPS: Sensus Penduduk 2010 &amp; 2020, Proyeksi Penduduk Interim 2020–2023, SUPAS 2025.')}
    <div class="table-wrap">
      <table class="data-table">
        <caption>Jumlah penduduk (juta jiwa) dan status data</caption>
        <thead><tr><th>Tahun</th><th>Penduduk</th><th>Status data</th></tr></thead>
        <tbody>${POPULATION_SERIES.map((d) => `<tr><td>${d.year}</td><td>${fmt(d.pop, 1)}</td><td>${d.kind}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p>${csvButton('pop-csv')}</p>
  </section>

  <div class="grid-2">
    ${chartCard('Struktur umur, SUPAS 2025',
      'Persen penduduk. Rasio ketergantungan 45,05 — setiap 100 penduduk produktif menanggung 45 penduduk nonproduktif.',
      hbarChart(AGE_GROUPS.map((d) => ({ label: d.label, value: d.share })), { unit: '%', decimals: 2, max: 80 }),
      'BPS, Hasil SUPAS 2025 (BRS No. 51/05/Th. XXIX, 5 Mei 2026).')}
    ${chartCard('Penduduk menurut generasi, 2025',
      'Persen penduduk. Gen Z dan Milenial bersama-sama 49,27% dari penduduk.',
      hbarChart(GENERATIONS.map((d) => ({ label: d.label, value: d.share })), { unit: '%', decimals: 2, max: 30 }),
      'BPS, Hasil SUPAS 2025.')}
  </div>

  <section class="card">
    <h3>Bonus demografi — dan penuaan</h3>
    <p>Sebanyak <strong>68,94%</strong> penduduk berada pada usia produktif (15–64 tahun) menurut
    SUPAS 2025, naik dari 66,09% pada 2010. Itu bonus demografi: jendela ketika penduduk
    yang bekerja jauh lebih banyak daripada yang ditanggung. Namun jendela itu mulai
    menyempit: penduduk 65 tahun ke atas naik dari 5,04% (2010) menjadi 7,62% (2025),
    dan penduduk berusia 60 tahun ke atas sudah <strong>${fmt(ELDERLY_SHARE_60PLUS, 2)}%</strong> —
    Indonesia resmi memasuki fase <em>ageing population</em>. Angka kelahiran total (TFR)
    turun ke <strong>${fmt(TFR_2025, 2)}</strong> anak per perempuan, dari 2,18 pada Sensus 2020.</p>
    <p>Lima provinsi terbesar — Jawa Barat, Jawa Timur, Jawa Tengah, Sumatera Utara, dan
    Banten — menampung 122,07 juta jiwa atau 43,3% penduduk. Lihat
    <a href="#/provinsi">halaman Provinsi</a> untuk perbandingan lengkap.</p>
  </section>`;

  // bind is done by the returned binder below (kept separate for clarity)
  void state;
}

export function bindPopulation() {
  const ranges = { all: [2010, 2026], mid: [2015, 2026], recent: [2020, 2026] };
  const host = document.getElementById('pop-chart');
  if (!host) return;
  document.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-range]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const [a, b] = ranges[btn.dataset.range];
      host.innerHTML = barChart(
        POPULATION_SERIES.filter((d) => d.year >= a && d.year <= b).map((d) => ({ x: String(d.year), y: d.pop })),
        { unit: ' jt', decimals: 1 },
      );
    });
  });
  const csvBtn = document.querySelector('[data-csv="pop-csv"]');
  if (csvBtn) csvBtn.addEventListener('click', () => downloadCsv(
    'penduduk-indonesia-2010-2026.csv',
    ['Tahun', 'Penduduk (juta jiwa)', 'Status data'],
    POPULATION_SERIES.map((d) => [d.year, d.pop, d.kind]),
  ));
}

// ---------------------------------------------------------------- ekonomi
export function viewEconomy() {
  return `
  <section class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Ekonomi</h1>
    <p class="lede">Ekonomi terbesar di Asia Tenggara: PDB Rp23.821,1 triliun pada 2025, tumbuh
    5,11%. Industri pengolahan tetap lapangan usaha terbesar, dan neraca perdagangan
    sudah surplus 67 bulan beruntun.</p>
  </section>

  <section class="kpi-grid" aria-label="Angka utama ekonomi">
    ${kpi('5,11%', 'Pertumbuhan ekonomi', '2025 · 2024: 5,03%')}
    ${kpi(fmtRp(23821.1), 'PDB harga berlaku', '2025 · 2024: Rp22.139 triliun')}
    ${kpi('Rp83,7 jt', 'PDB per kapita', '2025 · setara US$5.083,4')}
    ${kpi('US$41,05 M', 'Surplus perdagangan', '2025 · ekspor US$282,91 miliar')}
  </section>

  <section class="card chart-card">
    <h3>Pertumbuhan ekonomi, 2015–2025</h3>
    <p class="card-sub">Persen per tahun (yoy). Ubah rentang atau jenis grafiknya.</p>
    <div class="controls" role="group" aria-label="Rentang tahun">
      <button type="button" data-grange="all" class="chip active">2015–2025</button>
      <button type="button" data-grange="recent" class="chip">2020–2025</button>
      <button type="button" data-grange="five" class="chip">2021–2025</button>
    </div>
    <div class="controls" role="group" aria-label="Jenis grafik">
      <button type="button" data-gtype="line" class="chip active">Garis</button>
      <button type="button" data-gtype="bar" class="chip">Batang</button>
    </div>
    <div id="gdp-chart"></div>
    ${source('BPS, Berita Resmi Statistik PDB Triwulan IV-2024 &amp; 2025.')}
  </section>

  <div class="grid-2">
    ${chartCard('Lapangan usaha terbesar, 2024',
      'Persen terhadap PDB. Lima lapangan usaha teratas menyumbang 61,6% PDB.',
      hbarChart(SECTORS.map((d) => ({ label: d.label, value: d.share })), { unit: '%', decimals: 1, max: 22 }),
      'BPS, PDB menurut lapangan usaha 2024.')}
    ${chartCard('Ekspor dan impor, 2021–2025',
      'Miliar dolar AS. Ekspor manufaktur 80,27% dari ekspor 2025.',
      groupedBarChart(TRADE.map((d) => ({ x: String(d.year), a: d.exports, b: d.imports })), 'Ekspor', 'Impor', { unit: ' M', decimals: 0 }),
      'BPS, diolah Kementerian Perdagangan.')}
  </div>

  <section class="card">
    <h3>Perdagangan luar negeri</h3>
    <div class="table-wrap">
      <table class="data-table">
        <caption>Ekspor, impor, dan surplus (miliar dolar AS)</caption>
        <thead><tr><th>Tahun</th><th>Ekspor</th><th>Impor</th><th>Surplus</th></tr></thead>
        <tbody>${TRADE.map((d) => `<tr><td>${d.year}</td><td>US$${fmt(d.exports, 2)}</td><td>US$${fmt(d.imports, 2)}</td><td>US$${fmt(d.surplus, 2)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p>Surplus perdagangan bertahan <strong>${TRADE_STREAK_MONTHS} bulan beruntun</strong> sampai
    November 2025 — rangkaian surplus terpanjang dalam sejarah. Negara penyumbang surplus
    terbesar 2024: India (US$14,67 miliar) dan Amerika Serikat. ${csvButton('trade-csv')}</p>
  </section>

  <section class="card">
    <h3>Moneter: BI-Rate 4,75%</h3>
    <p>Bank Indonesia menahan BI-Rate di <strong>${fmt(MONETARY.biRate, 2)}%</strong> pada Rapat Dewan
    Gubernur 21–22 Oktober 2025 — level terendah sejak 2022, setelah dipangkas 150 basis poin
    sejak September 2024. Suku bunga Deposit Facility ${fmt(MONETARY.depositFacility, 2)}% dan
    Lending Facility ${fmt(MONETARY.lendingFacility, 2)}%. Sasaran inflasi ${MONETARY.inflationTarget}.
    Cadangan devisa akhir September 2025 tercatat <strong>US$${fmt(MONETARY.reservesSep2025, 1)} miliar</strong>.</p>
    ${source('Bank Indonesia, Siaran Pers No. 27/250/DKom, Oktober 2025.')}
  </section>`;
}

export function bindEconomy() {
  const host = document.getElementById('gdp-chart');
  if (!host) return;
  const ranges = { all: [2015, 2025], recent: [2020, 2025], five: [2021, 2025] };
  let range = 'all';
  let type = 'line';
  const draw = () => {
    const [a, b] = ranges[range];
    const pts = GDP_GROWTH.filter((d) => d.year >= a && d.year <= b).map((d) => ({ x: String(d.year), y: d.v }));
    host.innerHTML = type === 'line'
      ? lineChart(pts, { unit: '%', color: '#0e6b5c' })
      : barChart(pts, { unit: '%', decimals: 2 });
  };
  draw();
  document.querySelectorAll('[data-grange]').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-grange]').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    range = btn.dataset.grange;
    draw();
  }));
  document.querySelectorAll('[data-gtype]').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-gtype]').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    type = btn.dataset.gtype;
    draw();
  }));
  const csvBtn = document.querySelector('[data-csv="trade-csv"]');
  if (csvBtn) csvBtn.addEventListener('click', () => downloadCsv(
    'perdagangan-indonesia-2021-2025.csv',
    ['Tahun', 'Ekspor (miliar USD)', 'Impor (miliar USD)', 'Surplus (miliar USD)'],
    TRADE.map((d) => [d.year, d.exports, d.imports, d.surplus]),
  ));
}

// ---------------------------------------------------------------- harga & kerja
export function viewPricesLabour() {
  return `
  <section class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Harga &amp; Kerja</h1>
    <p class="lede">Inflasi Desember 2024 hanya 1,57% — terendah dalam satu dekade — dan
    pengangguran terbuka turun ke 4,75% pada Agustus 2026, terendah sejak sebelum pandemi.
    Tantangannya bergeser ke kualitas pekerjaan: hampir 58% pekerja masih informal.</p>
  </section>

  <section class="kpi-grid" aria-label="Angka utama harga dan kerja">
    ${kpi('1,57%', 'Inflasi', 'Desember 2024 (yoy) · 2022 sempat 5,51%')}
    ${kpi(fmt(MONETARY.biRate, 2) + '%', 'BI-Rate', 'Oktober 2025 · ditahan')}
    ${kpi('4,75%', 'Pengangguran terbuka', 'Agustus 2026 · 7,38 juta orang')}
    ${kpi(fmt(LABOUR.aug2026.informal, 2) + '%', 'Pekerja informal', 'Agustus 2026 · 57,95% pada 2024')}
  </section>

  <div class="grid-2">
    ${chartCard('Inflasi, 2015–2024',
      'Persen, Desember terhadap Desember tahun sebelumnya (yoy).',
      lineChart(INFLATION.map((d) => ({ x: String(d.year), y: d.v })), { unit: '%', color: '#b3402e' }),
      'BPS, Berita Resmi Statistik Inflasi.')}
    ${chartCard('Pengangguran terbuka, 2015–2026',
      'Persen angkatan kerja, Agustus setiap tahun. Puncak pandemi: 7,07% (2020).',
      lineChart(UNEMPLOYMENT.map((d) => ({ x: String(d.year), y: d.v })), { unit: '%', color: '#0e6b5c' }),
      'BPS, Survei Angkatan Kerja Nasional (Sakernas) Agustus.')}
  </div>

  <section class="card">
    <h3>Pasar kerja Agustus 2026</h3>
    <p>Angkatan kerja <strong>${fmt(LABOUR.aug2026.labourForce, 2)} juta orang</strong>, yang bekerja
    ${fmt(LABOUR.aug2026.employed, 2)} juta dan menganggur ${fmt(LABOUR.aug2026.unemployed, 2)} juta.
    Setengah pengangguran (pekerja &lt;35 jam/minggu yang masih mencari kerja tambahan) mencapai
    ${fmt(LABOUR.aug2026.underemployed, 2)}% atau 12,84 juta orang. Menurut pendidikan, pengangguran
    tertinggi justru pada lulusan universitas: ${fmt(LABOUR.graduateTpt2024, 2)}% pada Agustus 2024.</p>
    <div class="table-wrap">
      <table class="data-table">
        <caption>Tingkat Pengangguran Terbuka, Agustus (%)</caption>
        <thead><tr><th>Tahun</th><th>TPT</th><th>Tahun</th><th>TPT</th></tr></thead>
        <tbody>
          ${[0, 1, 2, 3, 4, 5].map((i) => {
            const a = UNEMPLOYMENT[i];
            const b = UNEMPLOYMENT[i + 6];
            return `<tr><td>${a.year}</td><td>${fmt(a.v, 2)}%</td><td>${b.year}</td><td>${fmt(b.v, 2)}%</td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
    <p>${csvButton('tpt-csv')}</p>
    ${source('BPS, Booklet Sakernas Agustus 2024 &amp; rilis Sakernas Agustus 2026.')}
  </section>`;
}

export function bindPricesLabour() {
  const csvBtn = document.querySelector('[data-csv="tpt-csv"]');
  if (csvBtn) csvBtn.addEventListener('click', () => downloadCsv(
    'pengangguran-terbuka-2015-2026.csv',
    ['Tahun', 'TPT Agustus (%)'],
    UNEMPLOYMENT.map((d) => [d.year, d.v]),
  ));
}

// ---------------------------------------------------------------- masyarakat
export function viewSociety() {
  return `
  <section class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Masyarakat</h1>
    <p class="lede">Kemiskinan turun ke titik terendah sepanjang sejarah pencatatan BPS — 8,07%
    pada Maret 2026 — dan Indeks Pembangunan Manusia naik tujuh tahun beruntun ke 76,59.</p>
  </section>

  <section class="kpi-grid" aria-label="Angka utama masyarakat">
    ${kpi('8,07%', 'Penduduk miskin', 'Maret 2026 · 22,93 juta jiwa')}
    ${kpi('Rp' + fmt(POVERTY_LINE_MAR_2026), 'Garis kemiskinan', 'Per kapita per bulan, Mar 2026')}
    ${kpi('76,59', 'IPM 2026', 'Naik 0,69 poin dari 75,90 (2025)')}
    ${kpi(fmt(HDI_COMPONENTS[2].uhh, 2) + ' thn', 'Umur harapan hidup', '2026 · 2024: 74,15 tahun')}
  </section>

  <div class="grid-2">
    ${chartCard('Kemiskinan, 2020–2026',
      'Persen penduduk, Maret dan September. Terendah sejak BPS mencatat kemiskinan (1960).',
      lineChart(POVERTY.map((d) => ({ x: d.label, y: d.v })), { unit: '%', color: '#0e6b5c' }),
      'BPS, Profil Kemiskinan di Indonesia.')}
    ${chartCard('Indeks Pembangunan Manusia, 2020–2026',
      'Skala 0–100, kategori “tinggi” sejak 2022. Naik setiap tahun.',
      lineChart(HDI.map((d) => ({ x: String(d.year), y: d.v })), { unit: '', decimals: 2, color: '#2563eb', ymin: 70 }),
      'BPS, Berita Resmi Statistik IPM.')}
  </div>

  <section class="card">
    <h3>Kemiskinan menurut wilayah dan ketimpangan</h3>
    <p>Pada September 2024 kemiskinan perkotaan ${fmt(POVERTY_URBAN_SEP_2024, 2)}% dan perdesaan
    ${fmt(POVERTY_RURAL_SEP_2024, 2)}% — kesenjangan desa-kota masih hampir dua kali lipat.
    Garis kemiskinan naik dari Rp${fmt(POVERTY_LINE_MAR_2025)} (Maret 2025) menjadi
    Rp${fmt(POVERTY_LINE_SEP_2025)} (September 2025) dan Rp${fmt(POVERTY_LINE_MAR_2026)}
    (Maret 2026) per kapita per bulan; sekitar tiga perempat garis itu adalah kebutuhan makanan.
    Rasio gini pengeluaran membaik dari 0,375 (Maret 2025) menjadi 0,363 (September 2025).</p>
    <div class="table-wrap">
      <table class="data-table">
        <caption>Kemiskinan: persen dan jumlah (juta jiwa)</caption>
        <thead><tr><th>Periode</th><th>Tingkat kemiskinan</th><th>Jumlah penduduk miskin</th></tr></thead>
        <tbody>${POVERTY.map((d) => `<tr><td>${d.label}</td><td>${fmt(d.v, 2)}%</td><td>${fmt(d.poor, 2)} juta</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p>${csvButton('poverty-csv')}</p>
  </section>

  <section class="card">
    <h3>Komponen IPM</h3>
    <p>IPM disusun dari tiga dimensi: umur panjang dan hidup sehat, pengetahuan, dan standar
    hidup layak.</p>
    <div class="table-wrap">
      <table class="data-table">
        <caption>Komponen IPM Indonesia</caption>
        <thead><tr><th>Tahun</th><th>Umur harapan hidup (tahun)</th><th>Harapan lama sekolah (tahun)</th><th>Rata-rata lama sekolah (tahun)</th></tr></thead>
        <tbody>${HDI_COMPONENTS.map((d) => `<tr><td>${d.year}</td><td>${fmt(d.uhh, 2)}</td><td>${fmt(d.hls, 2)}</td><td>${fmt(d.rls, 2)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p>Rata-rata lama sekolah penduduk 25 tahun ke atas baru ${fmt(HDI_COMPONENTS[2].rls, 2)} tahun
    pada 2026 — setara kelas 9 SMP — sementara harapan lama sekolah anak usia 7 tahun sudah
    ${fmt(HDI_COMPONENTS[2].hls, 2)} tahun. Kesenjangan antarprovinsi besar: IPM DKI Jakarta 84,15,
    Papua 54,43. Lihat <a href="#/provinsi">halaman Provinsi</a>.</p>
    ${source('BPS, Berita Resmi Statistik IPM 2024–2026.')}
  </section>`;
}

export function bindSociety() {
  const csvBtn = document.querySelector('[data-csv="poverty-csv"]');
  if (csvBtn) csvBtn.addEventListener('click', () => downloadCsv(
    'kemiskinan-indonesia-2020-2026.csv',
    ['Periode', 'Tingkat kemiskinan (%)', 'Jumlah penduduk miskin (juta jiwa)'],
    POVERTY.map((d) => [d.label, d.v, d.poor]),
  ));
}

// ---------------------------------------------------------------- provinsi
function ipmCategory(v) {
  if (v >= 80) return 'Sangat tinggi';
  if (v >= 70) return 'Tinggi';
  if (v >= 60) return 'Sedang';
  return 'Rendah';
}

export function viewProvinces() {
  const top = [...PROVINCES_IPM].sort((a, b) => b.ipm - a.ipm).slice(0, 10);
  const bottom = [...PROVINCES_IPM].sort((a, b) => a.ipm - b.ipm).slice(0, 10);
  return `
  <section class="page-head">
    <p class="eyebrow">Topik</p>
    <h1>Provinsi</h1>
    <p class="lede">Bandingkan 38 provinsi. Cari provinsi, urutkan menurut penduduk atau IPM,
    lalu klik barisnya untuk melihat rinciannya. Penduduk 2024 untuk 14 provinsi
    terbesar dan terkecil; IPM 2024 tersedia untuk semua 38 provinsi.</p>
  </section>

  <section class="card chart-card">
    <h3>IPM menurut provinsi, 2024</h3>
    <p class="card-sub">Skala 0–100. DKI Jakarta tertinggi (84,15), Papua terendah (54,43) — selisih 29,72 poin.</p>
    <div class="controls" role="group" aria-label="Tampilkan IPM">
      <button type="button" data-ipm="top" class="chip active">10 tertinggi</button>
      <button type="button" data-ipm="bottom" class="chip">10 terendah</button>
      <button type="button" data-ipm="all" class="chip">Semua 38</button>
    </div>
    <div id="ipm-chart">${hbarChart(top.map((d) => ({ label: d.name, value: d.ipm })), { unit: '', decimals: 2, max: 90 })}</div>
    ${source('BPS, Indeks Pembangunan Manusia menurut provinsi 2024.')}
  </section>

  <section class="card">
    <h3>Penduduk menurut provinsi, 2024</h3>
    <p class="card-sub">Klik baris untuk rincian provinsi. Kepadatan hanya ditampilkan bila dirilis BPS.</p>
    <div class="controls">
      <input id="prov-search" type="search" placeholder="Cari provinsi…" aria-label="Cari provinsi">
      <select id="prov-sort" aria-label="Urutkan provinsi">
        <option value="pop">Urutkan: penduduk terbanyak</option>
        <option value="ipm">Urutkan: IPM tertinggi</option>
        <option value="name">Urutkan: nama A–Z</option>
      </select>
    </div>
    <div class="table-wrap">
      <table class="data-table" id="prov-table">
        <thead><tr><th>Provinsi</th><th>Penduduk (ribu jiwa)</th><th>Pangsa</th><th>Kepadatan (/km²)</th><th>IPM 2024</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="prov-count" class="card-sub"></p>
    <div id="prov-detail" class="detail" aria-live="polite"></div>
    ${source('BPS, Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun) &amp; IPM 2024.')}
    <p>${csvButton('prov-csv')}</p>
  </section>`;
}

export function bindProvinces() {
  const top = [...PROVINCES_IPM].sort((a, b) => b.ipm - a.ipm).slice(0, 10);
  const bottom = [...PROVINCES_IPM].sort((a, b) => a.ipm - b.ipm).slice(0, 10);
  const all = [...PROVINCES_IPM].sort((a, b) => b.ipm - a.ipm);
  const host = document.getElementById('ipm-chart');
  const sets = {
    top: top.map((d) => ({ label: d.name, value: d.ipm })),
    bottom: bottom.map((d) => ({ label: d.name, value: d.ipm })),
    all: all.map((d) => ({ label: d.name, value: d.ipm })),
  };
  document.querySelectorAll('[data-ipm]').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-ipm]').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    if (host) host.innerHTML = hbarChart(sets[btn.dataset.ipm], { unit: '', decimals: 2, max: 90 });
  }));

  const tbody = document.querySelector('#prov-table tbody');
  const count = document.getElementById('prov-count');
  const detail = document.getElementById('prov-detail');
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  if (!tbody) return;

  const renderRows = () => {
    const q = (search.value || '').trim().toLowerCase();
    let rows = PROVINCES_POP.filter((p) => p.name.toLowerCase().includes(q));
    if (sort.value === 'pop') rows.sort((a, b) => b.pop - a.pop);
    if (sort.value === 'ipm') rows.sort((a, b) => b.ipm - a.ipm);
    if (sort.value === 'name') rows.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    tbody.innerHTML = rows.length ? rows.map((p) => `
      <tr data-prov="${esc(p.name)}" tabindex="0">
        <td><strong>${esc(p.name)}</strong></td>
        <td>${fmt(p.pop, 1)}</td>
        <td>${fmt(p.share, 2)}%</td>
        <td>${p.density === null ? '—' : fmt(p.density)}</td>
        <td>${fmt(p.ipm, 2)}</td>
      </tr>`).join('')
      : '<tr><td colspan="5">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
    count.textContent = `Menampilkan ${rows.length} dari ${PROVINCES_POP.length} provinsi dalam tabel ini (IPM 38 provinsi ada pada grafik di atas).`;
    tbody.querySelectorAll('tr[data-prov]').forEach((tr) => {
      const show = () => {
        const p = PROVINCES_POP.find((x) => x.name === tr.dataset.prov);
        if (!p || !detail) return;
        detail.innerHTML = `
          <h4>${esc(p.name)}</h4>
          <dl>
            <div><dt>Penduduk 2024</dt><dd>${fmt(p.pop, 1)} ribu jiwa (${fmt(p.share, 2)}% dari Indonesia)</dd></div>
            <div><dt>Kepadatan</dt><dd>${p.density === null ? 'Tidak dirilis BPS pada publikasi ini' : fmt(p.density) + ' jiwa/km²'}</dd></div>
            <div><dt>IPM 2024</dt><dd>${fmt(p.ipm, 2)} — kategori ${ipmCategory(p.ipm)} (nasional 75,02)</dd></div>
            <div><dt>Posisi penduduk</dt><dd>Peringkat ${PROVINCES_POP.indexOf(p) + 1} dari 38 provinsi</dd></div>
          </dl>`;
        detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      tr.addEventListener('click', show);
      tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') show(); });
    });
  };
  search.addEventListener('input', renderRows);
  sort.addEventListener('change', renderRows);
  renderRows();

  const csvBtn = document.querySelector('[data-csv="prov-csv"]');
  if (csvBtn) csvBtn.addEventListener('click', () => downloadCsv(
    'provinsi-indonesia-2024.csv',
    ['Provinsi', 'Penduduk 2024 (ribu jiwa)', 'Pangsa (%)', 'Kepadatan (jiwa/km2)', 'IPM 2024'],
    PROVINCES_POP.map((p) => [p.name, p.pop, p.share, p.density === null ? '' : p.density, p.ipm]),
  ));
}

// ---------------------------------------------------------------- tentang data
export function viewAbout() {
  return `
  <section class="page-head">
    <p class="eyebrow">Tentang situs ini</p>
    <h1>Tentang Data</h1>
    <p class="lede">NusaStat adalah penyajian independen atas statistik resmi Indonesia. Situs ini
    bukan situs resmi Badan Pusat Statistik dan tidak berafiliasi dengan BPS, Bank Indonesia,
    atau Kementerian Perdagangan. Semua angka di bawah ini bisa dilacak ke rilis aslinya.</p>
  </section>

  <section class="card">
    <h3>Sumber angka</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Indikator</th><th>Sumber</th><th>Rilis / publikasi</th></tr></thead>
        <tbody>
          <tr><td>Jumlah penduduk 2010–2026</td><td>BPS</td><td>Sensus Penduduk 2010 &amp; 2020; Proyeksi Interim 2020–2023; SUPAS 2025</td></tr>
          <tr><td>Struktur umur &amp; generasi</td><td>BPS</td><td>SUPAS 2025, BRS No. 51/05/Th. XXIX, 5 Mei 2026</td></tr>
          <tr><td>Penduduk menurut pulau</td><td>Dukcapil Kemendagri</td><td>Data Kependudukan Bersih Semester I 2024</td></tr>
          <tr><td>Penduduk &amp; kepadatan provinsi</td><td>BPS</td><td>Proyeksi Penduduk Interim; publikasi provinsi 2024</td></tr>
          <tr><td>Pertumbuhan ekonomi &amp; PDB</td><td>BPS</td><td>Berita Resmi Statistik PDB, 5 Feb 2025 &amp; 5 Feb 2026</td></tr>
          <tr><td>Ekspor, impor &amp; surplus</td><td>BPS / Kemendag</td><td>Perkembangan Ekspor-Impor; siaran pers Kemendag 6 Feb 2026</td></tr>
          <tr><td>BI-Rate &amp; cadangan devisa</td><td>Bank Indonesia</td><td>Siaran Pers No. 27/250/DKom, 22 Okt 2025</td></tr>
          <tr><td>Inflasi</td><td>BPS</td><td>Berita Resmi Statistik Inflasi, Desember 2015–2024</td></tr>
          <tr><td>Pengangguran &amp; pasar kerja</td><td>BPS</td><td>Sakernas Agustus 2015–2026; Booklet Sakernas 2024</td></tr>
          <tr><td>Kemiskinan &amp; garis kemiskinan</td><td>BPS</td><td>Profil Kemiskinan di Indonesia, Mar 2020–Mar 2026</td></tr>
          <tr><td>IPM &amp; komponennya</td><td>BPS</td><td>Berita Resmi Statistik IPM 2024–2026; IPM provinsi 2024</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="card">
    <h3>Cara membaca angka</h3>
    <ul class="notes">
      <li><strong>Sensus vs proyeksi vs survei.</strong> Angka 2010 dan 2020 adalah hasil Sensus
      Penduduk (dihitung). Angka 2015–2019 dan 2021–2024 adalah proyeksi interim dari sensus.
      Angka 2025 adalah hasil Survei Penduduk Antar Sensus (SUPAS) — diukur, bukan proyeksi —
      sehingga sedikit berbeda dari proyeksi lama (284,67 juta vs 284,44 juta).</li>
      <li><strong>Inflasi</strong> diukur Desember terhadap Desember tahun sebelumnya (yoy).</li>
      <li><strong>TPT</strong> (Tingkat Pengangguran Terbuka) adalah penganggur dibagi angkatan kerja,
      diukur setiap Agustus (dan Februari) lewat Sakernas.</li>
      <li><strong>Garis kemiskinan</strong> adalah rupiah minimum per kapita per bulan untuk memenuhi
      kebutuhan dasar makanan dan nonmakanan; sekitar 75% garis itu adalah makanan.</li>
      <li><strong>IPM</strong> memakai metode baru BPS: rata-rata geometrik indeks kesehatan, pendidikan,
      dan pengeluaran. Kategori: &ge;80 sangat tinggi, 70–79 tinggi, 60–69 sedang.</li>
      <li><strong>Tahun fiskal vs tahun kalender.</strong> Semua seri di situs ini memakai tahun kalender.</li>
    </ul>
    <p>Terakhir diperbarui ${META.updated}. Angka akan diperbarui mengikuti rilis BPS berikutnya
    (PDB triwulanan, inflasi bulanan, Sakernas Februari, dan kemiskinan September).</p>
  </section>

  <section class="card">
    <h3>Teknis situs</h3>
    <p>NusaStat adalah situs statis: HTML, CSS, dan JavaScript biasa tanpa build step dan tanpa
    permintaan jaringan. Semua grafik digambar sebagai SVG dari data yang tersimpan di file situs
    sendiri, sehingga situs tetap berfungsi penuh saat dibuka dari berkas lokal sekalipun. Tabel
    dapat diunduh sebagai CSV langsung dari peramban.</p>
  </section>`;
}

export function bindAbout() {}
