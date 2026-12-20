/* ==========================================================================
   DATA PORTOFOLIO — MUHAMMAD KHALIF AZZAHRA (M. KHALIF AZZAHRA)
   Disusun dari arsip folder Google Drive "Penghargaan" (23 file).
   ========================================================================== */
const DRIVE_URL = 'https://drive.google.com/drive/folders/1kAauofMqj29c1R_x98dqfA0Fm3YVWjEB';
const CONTACT_EMAIL = 'mkhalifazzahra@gmail.com';

const LKS_PHOTOS = [
  {
    src: 'assets/lks-tim-juara1.jpg',
    caption: 'Tim Juara 1 LKS SMK ke-34 Tingkat Kota Metro 2026 (Cyber Security) — M. Khalif Azzahra & Zaidan Hafidz Wibowo dari SMK Muhammadiyah 3 Metro.',
  },
  {
    src: 'assets/lks-piala-sertifikat.jpg',
    caption: 'Plakat Juara 1 LKS SMK ke-34 Kota Metro bidang Cyber Security beserta sertifikat resmi Nomor 001/CERT/LKS-SMK/METRO/2026.',
  },
  {
    src: 'assets/lks-lab-momen.jpg',
    caption: 'Momen dokumentasi di ruang laboratorium bersama piala, plakat Juara 1, dan sertifikat penghargaan (8 Juni 2026).',
  },
];

const USD_LETTER = {
  en: `
    <p>“I wanted to take a moment to express my gratitude about M. Khalif Azzahra. He has worked diligently to provide information on a previously undisclosed security vulnerability. The information provided was thorough, with links out to additional information on the vulnerability outlined.</p>
    <p>The information provided allowed the university to patch the issue. He then tested for the vulnerability a second time confirming the updates resolved the issue. I cannot tell you how nice it is to receive such thorough reports.</p>
    <p class="quote-highlight">M. Khalif Azzahra is a thorough tester. Any company would be lucky to employ him.”</p>
  `,
  id: `
    <p>“Saya ingin meluangkan waktu sejenak untuk menyampaikan rasa terima kasih atas kontribusi M. Khalif Azzahra. Ia telah bekerja dengan tekun untuk menyampaikan informasi mengenai kerentanan keamanan yang sebelumnya belum terungkap. Informasi yang diberikan sangat menyeluruh, lengkap dengan tautan referensi tambahan terkait kerentanan tersebut.</p>
    <p>Informasi tersebut memungkinkan universitas menambal celah dengan tepat. Ia kemudian menguji ulang kerentanan tersebut untuk kedua kalinya guna memastikan pembaruan telah menyelesaikan masalah. Sangat menyenangkan menerima laporan seteliti itu.</p>
    <p class="quote-highlight">M. Khalif Azzahra adalah penguji yang sangat teliti. Perusahaan mana pun akan beruntung dapat merekrutnya.”</p>
  `,
};

/* 17 Institusi Penerima Laporan Kerentanan (Hall of Fame & Apresiasi) */
const AWARDS = [
  {
    id: 'usd',
    org: 'University of San Diego',
    issuer: 'Information Technology Services (Amerika Serikat)',
    category: 'Internasional',
    badge: 'Surat Rekomendasi',
    badgeTone: 'cyan',
    ref: 'Library & Web Services Letter',
    date: '23 Nov 2026',
    sortDate: '2026-11-23',
    signer: 'Bryan Teague (Senior Web Administrator)',
    finding: 'Kerentanan keamanan yang belum pernah terungkap + pengujian ulang (retest) hingga terverifikasi tuntas.',
    summary:
      'Surat apresiasi dan rekomendasi resmi dari University of San Diego atas laporan kerentanan yang sangat menyeluruh, lengkap dengan tautan referensi tambahan dan pengujian ulang setelah patch diterapkan.',
    fileName: 'mkhalifazzahra.jpg',
  },
  {
    id: 'detikcom',
    org: 'detikcom',
    issuer: 'PT Trans Digital Media (detikcom)',
    category: 'Swasta',
    badge: 'Bug Bounty',
    badgeTone: 'accent',
    ref: 'Sertifikat Apresiasi detikcom',
    date: '8 Jun 2026',
    sortDate: '2026-06-08',
    signer: 'Bagus Setiawan (Direktur IT detikcom)',
    finding: 'Temuan bug kerentanan pada situs web detikcom.',
    summary:
      'Sertifikat apresiasi resmi dari detikcom atas kontribusi menemukan dan melaporkan celah kerentanan pada situs web detikcom secara bertanggung jawab.',
    fileName: 'M.khalif Azzahra.png',
  },
  {
    id: 'anteraja',
    org: 'Anteraja',
    issuer: 'Anteraja Bug Bounty Program',
    category: 'Swasta',
    badge: 'Bug Bounty',
    badgeTone: 'accent',
    ref: 'Certificate of Appreciation',
    date: '2026',
    sortDate: '2026-12-01',
    signer: 'Tim Keamanan Anteraja',
    finding: 'Partisipasi dan temuan keamanan pada Anteraja Bug Bounty Program.',
    summary:
      'Sertifikat apresiasi atas partisipasi aktif dan kontribusi temuan keamanan bernilai dalam program Bug Bounty resmi milik Anteraja.',
    fileName: 'Certificate Bug Bounty - M. Khalif azzahra.jpg',
  },
  {
    id: 'kemenag',
    org: 'Kementerian Agama RI',
    issuer: 'Kemenag-CSIRT / Pusdatin',
    category: 'Kementerian',
    badge: 'CSIRT Nasional',
    badgeTone: 'accent',
    ref: 'B/307-16/B.III/HM.01/11/2026',
    date: '11 Nov 2026',
    sortDate: '2026-11-11',
    signer: 'Abdul Rouf (Kepala Pusdatin Kemenag RI)',
    finding: 'Penemuan dan pelaporan kerentanan keamanan secara etis.',
    summary:
      'Sertifikat apresiasi dari Kementerian Agama Republik Indonesia (Kemenag-CSIRT) atas pelaporan kerentanan keamanan secara etis pada sistem elektronik kementerian.',
    fileName: 'Sertifikat Apresiasi Temuan Kerentanan a.n M. Khalif Azzahra.jpg',
  },
  {
    id: 'kemenpu',
    org: 'Kementerian Pekerjaan Umum',
    issuer: 'PU-CSIRT / PUSDATIN KemenPU',
    category: 'Kementerian',
    badge: 'CSIRT Nasional',
    badgeTone: 'accent',
    ref: 'KP0902/B/Sd1/2026/472',
    date: '2 Sep 2026',
    sortDate: '2026-09-02',
    signer: 'Yohanes Richwanto (Koordinator PU-CSIRT)',
    finding: 'Temuan kerentanan pada sistem/aplikasi Kementerian PU.',
    summary:
      'Sertifikat apresiasi dari Tim Tanggap Insiden Siber Kementerian Pekerjaan Umum (PU-CSIRT) atas kontribusi menemukan dan melaporkan kerentanan pada aplikasi kementerian.',
    fileName: 'IMG-20260909-WA0308.jpg',
  },
  {
    id: 'kaltara',
    org: 'Pemprov Kalimantan Utara',
    issuer: 'Kaltaraprov-CSIRT / DKISP',
    category: 'Pemprov',
    badge: 'XSS · Tinggi',
    badgeTone: 'danger',
    ref: '500.12.10/14/DKISP/SERT/CYBERSEC-VUL/IX/2026',
    date: 'Sep 2026',
    sortDate: '2026-09-07',
    signer: 'Dr. H. Iskandar, S.IP., M.Si',
    finding: 'Cross-Site Scripting (XSS) — Tingkat Keparahan: Tinggi (divalidasi pada halaman 2/2).',
    summary:
      'Sertifikat apresiasi disertai dokumen tabel hasil validasi resmi dari Kaltaraprov-CSIRT atas pelaporan celah keamanan Cross-Site Scripting (XSS) berlevel Tinggi pada sistem Pemprov Kalimantan Utara.',
    fileName: 'Screenshot_20260907_190902_Samsung Notes(1).jpg & Halaman Validasi',
  },
  {
    id: 'jambi',
    org: 'Pemprov Jambi',
    issuer: 'JAMBIPROV-CSIRT / Diskominfo',
    category: 'Pemprov',
    badge: 'CSIRT Provinsi',
    badgeTone: 'accent',
    ref: '450/DISKOMINFO-5.2/VI/2026',
    date: 'Jun 2026',
    sortDate: '2026-06-22',
    signer: 'Diskominfo Provinsi Jambi a.n. JAMBIPROV-CSIRT',
    finding: 'Partisipasi aktif menjaga keamanan siber Provinsi Jambi.',
    summary:
      'Sertifikat penghargaan atas kontribusi dan partisipasi dalam upaya menjaga keamanan siber di lingkungan Pemerintah Provinsi Jambi.',
    fileName: 'Screenshot_20260622_090836_Drive.jpg',
  },
  {
    id: 'tanjungpinang',
    org: 'Pemkot Tanjungpinang',
    issuer: 'Tanjungpinangkota-CSIRT / Diskominfo',
    category: 'Pemkot/Pemkab',
    badge: 'CSIRT Daerah',
    badgeTone: 'accent',
    ref: '555.815/083/5.16.04/SERTIFIKAT/2026',
    date: '3 Des 2026',
    sortDate: '2026-12-03',
    signer: 'Boby Wira Satria, S.STP., M.Si',
    finding: 'Penemuan & pelaporan etis kerentanan sistem elektronik Pemkot Tanjungpinang.',
    summary:
      'Sertifikat apresiasi atas penemuan dan pelaporan kerentanan secara etis untuk mendukung pengamanan sistem elektronik Pemerintah Kota Tanjungpinang.',
    fileName: '20261209110157M. Khalif Azzahra(1)_1.jpg',
  },
  {
    id: 'magelang',
    org: 'Pemkot Magelang',
    issuer: 'CSIRT Kota Magelang / Diskominsta',
    category: 'Pemkot/Pemkab',
    badge: 'CSIRT Daerah',
    badgeTone: 'accent',
    ref: '500.12.10.3/595/320',
    date: '6 Nov 2026',
    sortDate: '2026-11-06',
    signer: 'Muchamad Abdul Azis, S.H.',
    finding: 'Penemuan & pelaporan kerentanan etis sistem elektronik Pemkot Magelang.',
    summary:
      'Sertifikat apresiasi dari CSIRT Kota Magelang / Diskominsta atas laporan kerentanan keamanan secara bertanggung jawab.',
    fileName: 'M. Khalif Azzahra_sign(2).jpg',
  },
  {
    id: 'solok',
    org: 'Pemkot Solok',
    issuer: 'SolokKota-CSIRT / Diskominfo',
    category: 'Pemkot/Pemkab',
    badge: 'CSIRT Daerah',
    badgeTone: 'accent',
    ref: '500.12.10.1/81/DKOMINFO-2026',
    date: '29 Okt 2026',
    sortDate: '2026-10-29',
    signer: 'Nurzal Gustim, S.STP, M.Si',
    finding: 'Pelaporan etis kerentanan terkoordinasi bersama SolokKota-CSIRT.',
    summary:
      'Sertifikat apresiasi dari Dinas Komunikasi dan Informatika Kota Solok atas pelaporan kerentanan yang terkoordinasi bersama SolokKota-CSIRT.',
    fileName: 'SERTIFIKAT_APRESIASI_500_12_10_1_______DKOMINFO-2026_M__Khalif_Azzahra.jpg',
  },
  {
    id: 'karanganyar',
    org: 'Pemkab Karanganyar',
    issuer: 'Karanganyarkab-CSIRT / Diskominfo',
    category: 'Pemkot/Pemkab',
    badge: 'Severity: Medium',
    badgeTone: 'amber',
    ref: '500.12/22',
    date: '14 Okt 2026',
    sortDate: '2026-10-14',
    signer: 'Isnan Nur Aziz, S.Kom.',
    finding: 'Kerentanan risiko Medium pada sistem informasi publik Pemkab Karanganyar.',
    summary:
      'Sertifikat apresiasi sebagai Ethical Hacker atas kontribusi melaporkan kerentanan berisiko MEDIUM pada sistem Pemkab Karanganyar.',
    fileName: '20261014072950Sertifikat Apresiasi CSIRT Khalif.jpg',
  },
  {
    id: 'kukar',
    org: 'Pemkab Kutai Kartanegara',
    issuer: 'Diskominfo Kukarkab (Bidang Persandian)',
    category: 'Pemkot/Pemkab',
    badge: '★ Hall of Fame',
    badgeTone: 'amber',
    ref: 'B-379/DISKOMINFO/000.6/09/2026',
    date: '13 Okt 2026',
    sortDate: '2026-10-13',
    signer: 'Diskominfo Kab. Kutai Kartanegara',
    finding: 'Terdaftar di Hall of Fame Kukarkab — pelaporan etis terkoordinasi atas celah keamanan Sistem Elektronik (SE).',
    summary:
      'Masuk dalam Hall of Fame Pemerintah Kabupaten Kutai Kartanegara (Kukarkab) serta menerima sertifikat apresiasi resmi atas pelaporan etis yang terkoordinasi terkait celah keamanan pada Sistem Elektronik.',
    fileName: 'M. Khalif azzahra.jpg',
  },
  {
    id: 'surakarta',
    org: 'Pemkot Surakarta',
    issuer: 'Diskominfo SP Kota Surakarta',
    category: 'Pemkot/Pemkab',
    badge: 'Responsible Report',
    badgeTone: 'accent',
    ref: 'B/500.12.10.3/2165',
    date: '30 Sep 2026',
    sortDate: '2026-09-30',
    signer: 'Lusia Sari Murniati',
    finding: 'Penemuan & pelaporan potensi kerentanan situs Pemkot Surakarta.',
    summary:
      'Sertifikat apresiasi dari Pemerintah Kota Surakarta atas penemuan dan pelaporan potensi kerentanan keamanan secara bertanggung jawab.',
    fileName: 'sertifikat khalif.jpg',
  },
  {
    id: 'batanghari',
    org: 'Pemkab Batang Hari',
    issuer: 'Diskominfo Kab. Batang Hari',
    category: 'Pemkot/Pemkab',
    badge: 'Piagam Penghargaan',
    badgeTone: 'accent',
    ref: '860/276/Diskominfo/2026',
    date: '23 Sep 2026',
    sortDate: '2026-09-23',
    signer: 'H. Amir Hamzah, SE, M.Si.',
    finding: 'Pelaporan kerentanan keamanan pada situs web Pemkab Batang Hari.',
    summary:
      'Piagam penghargaan resmi atas kontribusi melaporkan kerentanan keamanan pada website Pemerintah Daerah Kabupaten Batang Hari.',
    fileName: 'PIAGAM PENGHARGAAN DARI DISKOMINFO KABUPATEN BATANG HARI - M.KHALIF AZZAHRA.jpg',
  },
  {
    id: 'bandaaceh',
    org: 'Pemkot Banda Aceh',
    issuer: 'Diskominfo Statistik (Bidang E-Gov)',
    category: 'Pemkot/Pemkab',
    badge: 'Ethical Hacker',
    badgeTone: 'cyan',
    ref: 'Sertifikat Penghargaan Pemkot',
    date: '16 Sep 2026',
    sortDate: '2026-09-16',
    signer: 'Asna Mardhia, S.STP (Kabid E-Government)',
    finding: 'Analisis kerentanan Sistem Informasi Digital Pemkot Banda Aceh.',
    summary:
      'Sertifikat penghargaan yang mengakui M. Khalif Azzahra sebagai ETHICAL HACKER atas analisis kerentanan pada Sistem Informasi Digital Pemerintah Kota Banda Aceh.',
    fileName: 'M. Khalif Azzahra_sign(1).jpg',
  },
  {
    id: 'tuban',
    org: 'Pemkab Tuban',
    issuer: 'Diskominfo SP Kab. Tuban',
    category: 'Pemkot/Pemkab',
    badge: 'Sertifikat Apresiasi',
    badgeTone: 'accent',
    ref: '1008-2026',
    date: 'Sep 2026',
    sortDate: '2026-09-10',
    signer: 'Awang Kusumo, S.H., M.H. (Koordinator Keamanan Informasi)',
    finding: 'Temuan & laporan kerentanan pada sistem elektronik Pemkab Tuban.',
    summary:
      'Sertifikat apresiasi dari Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Tuban atas kontribusi pelaporan kerentanan.',
    fileName: 'DOC-20260910-WA0006(1).jpg',
  },
  {
    id: 'muaraenim',
    org: 'Pemkab Muara Enim',
    issuer: 'Diskominfo SP Kab. Muara Enim',
    category: 'Pemkot/Pemkab',
    badge: 'Piagam Penghargaan',
    badgeTone: 'accent',
    ref: '046/417/DISKOMINFO SP-IV/2026',
    date: '2026',
    sortDate: '2026-09-01',
    signer: 'Vivi Mariani, S.Si., M.Bmd., Apt.',
    finding: 'Pelaporan kerentanan keamanan sistem elektronik Pemkab Muara Enim.',
    summary:
      'Piagam penghargaan resmi yang mencantumkan identitas M. Khalif Azzahra sebagai Siswa SMK Muhammadiyah 3 Metro atas kontribusi pelaporan celah keamanan.',
    fileName: '1788858823823-0a9855a7-e82e-4c87-ae0d-f68e031c8722_1.jpg',
  },
];

/* 5 Sertifikasi, Pelatihan & Webinar */
const CERTIFICATIONS = [
  {
    id: 'bjmbk',
    title: 'Ethical Hacking Technical Assessment',
    issuer: 'Tim CyberSecurity BJMBK',
    badge: 'Skor 100%',
    badgeTone: 'accent',
    featured: true,
    ref: 'VS2RfczKdbOshdxX516rcZ2zMh63',
    date: '14 Des 2026',
    location: 'Barito Kuala',
    desc: 'Menyelesaikan rangkaian soal teknis di bidang Ethical Hacking dengan pencapaian skor sempurna 100%.',
    fileName: 'Sertifikat-BJMBK-1797246606442.jpg',
  },
  {
    id: 'darucore',
    title: 'Cyber Security & Penetration Testing (3 Hari)',
    issuer: 'Darucore Learning Center',
    badge: 'Training',
    badgeTone: 'cyan',
    featured: true,
    ref: '004/DCL/CS/X/2026',
    date: '26 Okt 2026',
    location: 'Trainer: Muhammad Arsyad Ridho, C.C.E.P.',
    desc: 'Pelatihan intensif 3 hari yang mencakup web reconnaissance, vulnerability assessment, dan penggunaan penetration testing tools.',
    fileName: 'M Khalif Azzahra.jpg',
  },
  {
    id: 'merdeka-2',
    title: 'Mastering High-Impact Web Bugs: Access Control & App-Dos',
    issuer: 'Merdeka Siber',
    badge: 'Webinar',
    badgeTone: 'amber',
    featured: false,
    ref: 'MS-WBNR1001-2026-010',
    date: '4 Okt 2026',
    location: 'Pemateri: Artha Suratinoyo (Bug Bounty Hunter)',
    desc: 'Sesi berbagi teknis mendalam mengenai celah web berdampak tinggi seperti Broken Access Control dan App-DoS.',
    fileName: 'MS-WBNR1001-2026-010.jpg',
  },
  {
    id: 'merdeka-1',
    title: 'One Vulnerability, Big Impact!',
    issuer: 'Merdeka Siber',
    badge: 'Webinar',
    badgeTone: 'amber',
    featured: false,
    ref: 'MS-WBNR0904-2026-060',
    date: '27 Sep 2026',
    location: 'Pemateri: Rafasha Alfiandi Passage (Pentester)',
    desc: 'Sesi berbagi mengenai metodologi analisis dampak dari satu celah kerentanan web dalam praktik bug bounty.',
    fileName: 'MS-WBNR0904-2026-060.jpg',
  },
  {
    id: 'jagoansiber',
    title: 'Basic Cybersecurity',
    issuer: 'JagoanSiber / CODEPOLITAN',
    badge: 'Course',
    badgeTone: 'accent',
    featured: false,
    ref: 'CPJS-CR/2026/IX/0994',
    date: '23 Sep 2026',
    location: 'CEO: Kresna Galuh D. Herlangga',
    desc: 'Menyelesaikan kelas fondasi keamanan siber pada program JagoanSiber oleh CODEPOLITAN.',
    fileName: 'DOC-20260923-WA0035.jpg',
  },
];

/* 3 Kelompok Keahlian */
const SKILLS = [
  {
    title: 'Web Application Security',
    desc: 'Identifikasi dan validasi celah keamanan umum hingga berdampak tinggi pada aplikasi web modern.',
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    tags: ['Cross-Site Scripting (XSS)', 'Broken Access Control', 'App-DoS Analysis', 'OWASP Top 10'],
  },
  {
    title: 'Reconnaissance & Pentesting',
    desc: 'Pemetaan aset dan penilaian kerentanan terstruktur menggunakan metodologi ethical hacking.',
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    tags: ['Web Reconnaissance', 'Vulnerability Assessment', 'Penetration Testing Tools', 'Patch Retesting'],
  },
  {
    title: 'Responsible Disclosure',
    desc: 'Komunikasi teknis yang rapi bersama tim IT, pengelola bug bounty, dan CSIRT pemerintah.',
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
    tags: ['Technical Reporting', 'Coordinated Disclosure', 'CSIRT Coordination', 'Reference Documentation'],
  },
];

/* ==========================================================================
   Helper
   ========================================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ==========================================================================
   Render Dinamis
   ========================================================================== */
let activeCategory = 'Semua';
let searchQuery = '';

function getBadgeClass(tone) {
  if (tone === 'cyan') return 'tag tag-cyan';
  if (tone === 'amber') return 'tag tag-amber';
  if (tone === 'danger') return 'tag tag-danger';
  return 'tag tag-accent';
}

function renderAwards() {
  const grid = $('#hofGrid');
  const empty = $('#hofEmpty');
  const q = searchQuery.trim().toLowerCase();

  const filtered = AWARDS.filter((item) => {
    const matchCat = activeCategory === 'Semua' || item.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = `${item.org} ${item.issuer} ${item.category} ${item.badge} ${item.ref} ${item.finding} ${item.signer}`.toLowerCase();
    return haystack.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map(
      (item) => `
      <button type="button" class="award-card reveal visible" data-award-id="${item.id}" aria-label="Lihat detail apresiasi ${item.org}">
        <div class="award-card-top">
          <span class="${getBadgeClass(item.badgeTone)}">${item.badge}</span>
          <span class="tag">${item.category}</span>
        </div>
        <h3 class="award-title">${item.org}</h3>
        <p class="award-issuer">${item.issuer}</p>
        <p class="award-ref" title="${item.ref}">${item.ref}</p>
        <div class="award-foot">
          <span class="award-date">${item.date}</span>
          <span class="award-cta">
            Detail
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </span>
        </div>
      </button>
    `
    )
    .join('');

  $$('.award-card', grid).forEach((btn) => {
    btn.addEventListener('click', () => {
      const award = AWARDS.find((a) => a.id === btn.dataset.awardId);
      if (award) openAwardModal(award, btn);
    });
  });
}

function renderCertifications() {
  const grid = $('#certGrid');
  grid.innerHTML = CERTIFICATIONS.map(
    (cert) => `
      <button type="button" class="cert-card ${cert.featured ? 'cert-card-featured' : ''} reveal" data-cert-id="${cert.id}" aria-label="Lihat detail sertifikat ${cert.title}">
        <div class="cert-head">
          <span class="${getBadgeClass(cert.badgeTone)}">${cert.badge}</span>
          <span class="mono-pill">${cert.date}</span>
        </div>
        <h3 class="cert-title">${cert.title}</h3>
        <p class="cert-issuer">${cert.issuer}</p>
        <p class="cert-desc">${cert.desc}</p>
        <div class="cert-foot">
          <span>ID: ${cert.ref}</span>
          <span class="award-cta">Detail →</span>
        </div>
      </button>
    `
  ).join('');

  $$('.cert-card', grid).forEach((btn) => {
    btn.addEventListener('click', () => {
      const cert = CERTIFICATIONS.find((c) => c.id === btn.dataset.certId);
      if (cert) openCertModal(cert, btn);
    });
  });
}

function renderSkills() {
  const grid = $('#skillsGrid');
  grid.innerHTML = SKILLS.map(
    (skill) => `
      <article class="skill-card reveal">
        <div class="skill-icon" aria-hidden="true">${skill.icon}</div>
        <h3>${skill.title}</h3>
        <p>${skill.desc}</p>
        <div class="skill-tags">
          ${skill.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
      </article>
    `
  ).join('');
}

/* ==========================================================================
   Modal Detail
   ========================================================================== */
let lastTrigger = null;

function openModal({ badgesHtml, title, issuer, summary, metaRows }, triggerEl) {
  lastTrigger = triggerEl || document.activeElement;
  $('#modalBadges').innerHTML = badgesHtml;
  $('#modalTitle').textContent = title;
  $('#modalIssuer').textContent = issuer;
  $('#modalSummary').textContent = summary;
  $('#modalMetaGrid').innerHTML = metaRows
    .map((r) => `<div><dt>${r.label}</dt><dd>${r.value}</dd></div>`)
    .join('');

  const modal = $('#detailModal');
  modal.hidden = false;
  document.body.classList.add('modal-open');
  $('#modalCloseBtn').focus();
}

function openAwardModal(item, triggerEl) {
  openModal(
    {
      badgesHtml: `<span class="${getBadgeClass(item.badgeTone)}">${item.badge}</span><span class="tag">${item.category}</span>`,
      title: item.org,
      issuer: item.issuer,
      summary: item.summary,
      metaRows: [
        { label: 'Nomor / Referensi', value: item.ref },
        { label: 'Tanggal', value: item.date },
        { label: 'Penandatangan', value: item.signer },
        { label: 'Temuan', value: item.finding },
        { label: 'File Arsip Drive', value: item.fileName },
        { label: 'Penerima', value: 'M. Khalif Azzahra' },
      ],
    },
    triggerEl
  );
}

function openCertModal(cert, triggerEl) {
  openModal(
    {
      badgesHtml: `<span class="${getBadgeClass(cert.badgeTone)}">${cert.badge}</span><span class="tag">Sertifikasi & Pelatihan</span>`,
      title: cert.title,
      issuer: cert.issuer,
      summary: cert.desc,
      metaRows: [
        { label: 'Nomor / ID Sertifikat', value: cert.ref },
        { label: 'Tanggal Terbit', value: cert.date },
        { label: 'Keterangan', value: cert.location },
        { label: 'File Arsip Drive', value: cert.fileName },
      ],
    },
    triggerEl
  );
}

function closeModal() {
  const modal = $('#detailModal');
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
}

/* ==========================================================================
   Interaksi UI
   ========================================================================== */
function setupThemeToggle() {
  $('#themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('mka-theme', next);
    showToast(next === 'dark' ? 'Mode gelap diaktifkan' : 'Mode terang diaktifkan');
  });
}

function setupMobileMenu() {
  const btn = $('#mobileMenuBtn');
  const drawer = $('#mobileDrawer');
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  $$('.mobile-link', drawer).forEach((link) => link.addEventListener('click', () => setOpen(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 720) setOpen(false); });
}

function setupLangToggle() {
  const buttons = $$('.lang-btn');
  const quoteEl = $('#usdQuote');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      quoteEl.innerHTML = USD_LETTER[btn.dataset.lang];
    });
  });
}

function setupHofFilters() {
  const buttons = $$('#hofFilters .filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.dataset.filter;
      renderAwards();
    });
  });

  $('#hofSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderAwards();
  });
}

function setupScrollEffects() {
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  const navLinks = $$('.nav-link');
  const sections = navLinks.map((l) => $(l.getAttribute('href'))).filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 24);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0}%`;

    let activeId = '';
    sections.forEach((sec) => {
      if (y + 150 >= sec.offsetTop) activeId = `#${sec.id}`;
    });
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === activeId));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function animateCounter(el) {
  const target = Number(el.dataset.count) || 0;
  const suffix = el.dataset.suffix || '';
  const duration = 950;
  const start = performance.now();

  const step = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setupObservers() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    $$('.reveal').forEach((el) => el.classList.add('visible'));
    $$('.stat-number').forEach((el) => { el.textContent = `${el.dataset.count}${el.dataset.suffix || ''}`; });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        $$('.stat-number', entry.target).forEach((el) => animateCounter(el));
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  $$('.reveal').forEach((el) => observer.observe(el));
}

function setupCopyEmail() {
  const btn = $('#copyEmailBtn');
  const label = $('.copy-label', btn);
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      label.textContent = 'Tersalin ✓';
      showToast('Alamat email berhasil disalin!');
      setTimeout(() => { label.textContent = 'Salin'; }, 2200);
    } catch {
      showToast(`Salin manual: ${CONTACT_EMAIL}`);
    }
  });
}

function setupContactForm() {
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#nameError').textContent = '';
    $('#emailError').textContent = '';
    $('#messageError').textContent = '';

    const name = $('#senderName').value.trim();
    const email = $('#senderEmail').value.trim();
    const topic = $('#topic').value;
    const message = $('#message').value.trim();

    let valid = true;
    if (name.length < 2) {
      $('#nameError').textContent = 'Mohon isi nama atau instansi Anda.';
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $('#emailError').textContent = 'Mohon masukkan email yang valid.';
      valid = false;
    }
    if (message.length < 10) {
      $('#messageError').textContent = 'Mohon tulis pesan minimal 10 karakter.';
      valid = false;
    }
    if (!valid) return;

    const subject = encodeURIComponent(`[Portofolio] ${topic} — ${name}`);
    const body = encodeURIComponent(
      `Halo M. Khalif Azzahra,\n\nNama/Instansi: ${name}\nEmail Balasan: ${email}\nTopik: ${topic}\n\n${message}\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    showToast('Membuka aplikasi email Anda dengan draf pesan...');
  });
}

function setupModalEvents() {
  const modal = $('#detailModal');
  $('#modalCloseBtn').addEventListener('click', closeModal);
  $('#modalDoneBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ==========================================================================
   Lightbox Galeri Foto LKS
   ========================================================================== */
let currentPhotoIndex = 0;
let lastPhotoTrigger = null;

function renderLightboxPhoto() {
  const photo = LKS_PHOTOS[currentPhotoIndex];
  $('#lightboxImage').src = photo.src;
  $('#lightboxImage').alt = photo.caption;
  $('#lightboxCaption').textContent = `${currentPhotoIndex + 1} / ${LKS_PHOTOS.length} — ${photo.caption}`;
}

function openLightbox(index, triggerEl) {
  currentPhotoIndex = index;
  lastPhotoTrigger = triggerEl || document.activeElement;
  renderLightboxPhoto();
  $('#photoLightbox').hidden = false;
  document.body.classList.add('modal-open');
  $('#lightboxCloseBtn').focus();
}

function closeLightbox() {
  const box = $('#photoLightbox');
  if (box.hidden) return;
  box.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastPhotoTrigger && typeof lastPhotoTrigger.focus === 'function') {
    lastPhotoTrigger.focus();
  }
}

function stepLightbox(delta) {
  currentPhotoIndex = (currentPhotoIndex + delta + LKS_PHOTOS.length) % LKS_PHOTOS.length;
  renderLightboxPhoto();
}

function setupLightbox() {
  const box = $('#photoLightbox');
  $$('[data-photo-index]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.photoIndex), btn));
  });
  $('#lightboxCloseBtn').addEventListener('click', closeLightbox);
  $('#lightboxPrevBtn').addEventListener('click', () => stepLightbox(-1));
  $('#lightboxNextBtn').addEventListener('click', () => stepLightbox(1));
  box.addEventListener('click', (e) => {
    if (e.target === box) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  $('#currentYear').textContent = new Date().getFullYear();

  renderAwards();
  renderCertifications();
  renderSkills();

  setupThemeToggle();
  setupMobileMenu();
  setupLangToggle();
  setupHofFilters();
  setupScrollEffects();
  setupObservers();
  setupCopyEmail();
  setupContactForm();
  setupModalEvents();
  setupLightbox();
});
