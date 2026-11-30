// Data layanan 
const info = {
  pentest:  { judul:'Penetration Testing', ringkas:'Simulasi serangan untuk menemukan celah sebelum peretas.',
              isi:'Tim ethical hacker kami menguji aplikasi web, jaringan, dan infrastruktur Anda dengan metode yang sama seperti penyerang sungguhan, lalu memberikan laporan celah beserta rekomendasi perbaikannya.',
              poin:['Web & mobile app testing','Network & wireless testing','Laporan teknis + ringkasan eksekutif','Retest setelah perbaikan'] },
  soc:      {judul:'Security Monitoring (SOC)', ringkas:'Pemantauan ancaman nonstop oleh analis keamanan.',
              isi:'Security Operations Center kami memantau log dan lalu lintas jaringan secara real-time, mendeteksi aktivitas mencurigakan, dan memberi peringatan sebelum menjadi insiden.',
              poin:['Pemantauan 24/7','Deteksi anomali berbasis SIEM','Peringatan dini real-time','Laporan bulanan'] },
  ir:       { judul:'Incident Response', ringkas:'Penanganan cepat saat terjadi serangan atau kebocoran data.',
              isi:'Saat insiden terjadi, tim tanggap darurat kami membatasi dampak, membersihkan sistem, memulihkan layanan, dan menyusun analisis penyebab agar kejadian tidak terulang.',
              poin:['Respons kurang dari 1 jam','Digital forensics','Pemulihan sistem & data','Analisis akar masalah'] },
  audit:    { judul:'Audit & Kepatuhan', ringkas:'Penilaian keamanan sesuai standar dan regulasi.',
              isi:'Kami menilai kebijakan, proses, dan teknologi Anda terhadap standar keamanan informasi, lalu membantu menyusun roadmap perbaikan hingga siap sertifikasi.',
              poin:['Penyusunan kebijakan keamanan','Penilaian risiko','Pendampingan sertifikasi'] },
  training: { judul:'Security Awareness', ringkas:'Pelatihan karyawan agar tidak menjadi celah keamanan.',
              isi:'Faktor manusia adalah titik lemah terbesar. Kami menyelenggarakan pelatihan dan simulasi phishing agar karyawan mampu mengenali dan melaporkan ancaman.',
              poin:['Simulasi phishing','Workshop interaktif','Modul e-learning','Pengukuran tingkat kesadaran'] },
  cloud:    { judul:'Cloud Security', ringkas:'Amankan data dan aplikasi di AWS, Azure, dan GCP.',
              isi:'Kami meninjau konfigurasi cloud, mengatur kontrol akses, enkripsi, dan pemantauan agar migrasi dan operasional cloud Anda tetap aman.',
              poin:['Review konfigurasi cloud','Manajemen identitas & akses','Enkripsi data','Monitoring multi-cloud'] }
};

// Helper 
const $ = s => document.querySelector(s);
const halaman = document.body.dataset.page;
const users = () => JSON.parse(localStorage.getItem('cd_users') || '[]');
const sesi  = () => JSON.parse(sessionStorage.getItem('cd_sesi') || 'null');
const btn = 'bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-lg hover:bg-emerald-300';

function keluar() {
  sessionStorage.removeItem('cd_sesi');
  location.href = 'index.html';
}

function masuk(user) {
  sessionStorage.setItem('cd_sesi', JSON.stringify({ nama: user.nama, email: user.email }));
  location.href = 'menu.html';
}

// Navbar 
$('#nav').innerHTML = `
  <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
    <a href="index.html" class="text-xl font-bold">Null<span class="text-emerald-400">Forge</span></a>
    <nav class="flex items-center gap-4 text-sm">
      ${sesi()
        ? `<a href="menu.html" class="hover:text-emerald-400">Menu</a><button onclick="keluar()" class="${btn}">Keluar</button>`
        : `<a href="index.html" class="hover:text-emerald-400">Beranda</a><a href="login.html" class="hover:text-emerald-400">Masuk</a><a href="register.html" class="${btn}">Daftar</a>`}
    </nav>
  </div>`;

// layanan
if (halaman === 'home' || halaman === 'menu') {
  $('#layanan').innerHTML = Object.entries(info).map(([k, v]) => `
    <a href="detail.html?id=${k}" class="block bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-emerald-400 transition">
      <h1 class="font-semibold mb-1">${v.judul}</h1>
      <p class="text-slate-400 text-sm">${v.ringkas}</p>
      <span class="text-emerald-400 text-sm mt-3 inline-block">Selengkapnya →</span>
    </a>`).join('');
}

// Detail Halaman  
if (halaman === 'detail') {
  const d = info[new URLSearchParams(location.search).get('id')];
  if (!d) {
    location.href = 'index.html';
  } else {
    $('#detail').innerHTML = `
      <a href="index.html" class="text-emerald-400 text-sm">← Kembali</a>
      <div class="text-5xl my-4">${d.ikon}</div>
      <h2 class="text-3xl font-bold mb-3">${d.judul}</h2>
      <p class="text-slate-400 mb-6">${d.isi}</p>
      <ul class="space-y-2 mb-8">${d.poin.map(p => `<li class="bg-slate-900 border border-slate-800 rounded-lg px-4 py-3">✔ ${p}</li>`).join('')}</ul>
      <a href="${sesi() ? 'menu.html' : 'register.html'}" class="${btn}">${sesi() ? 'Ke Menu Utama' : 'Daftar untuk Konsultasi'}</a>`;
  }
}

// Halaman Menu
if (halaman === 'menu') {
  if (!sesi()) {
    location.href = 'login.html';
  } else {
    $('#welcome').textContent = sesi().nama;
  }
}

// Validasi Login
if (halaman === 'login') {
  $('#fLogin').onsubmit = e => {
    e.preventDefault();
    const email = $('#email').value.trim().toLowerCase();
    const pass  = $('#pass').value;
    const user  = users().find(u => u.email === email);

    if (email === '' || pass === '') {
      $('#pesan').textContent = 'Email dan password wajib diisi.';
    } else if (email === 'admin@nullforge.com' && pass === 'admin123') {
      masuk({ nama: 'Administrator', email });
    } else if (!user) {
      $('#pesan').textContent = 'Akun belum terdaftar.';
    } else if (user.pass !== pass) {
      $('#pesan').textContent = 'Password salah.';
    } else {
      masuk(user);
    }
  };
}

// ===== Validasi Registrasi =====
if (halaman === 'register') {
  $('#fReg').onsubmit = e => {
    e.preventDefault();
    const nama  = $('#nama').value.trim();
    const email = $('#email').value.trim().toLowerCase();
    const pass  = $('#pass').value;
    const daftar = users();

    if (nama === '' || email === '' || pass === '') {
      $('#pesan').textContent = 'Semua kolom wajib diisi.';
    } else if (pass.length < 8) {
      $('#pesan').textContent = 'Password minimal 8 karakter.';
    } else if (pass !== $('#pass2').value) {
      $('#pesan').textContent = 'Konfirmasi password tidak sama.';
    } else if (daftar.some(u => u.email === email)) {
      $('#pesan').textContent = 'Email sudah terdaftar.';
    } else {
      daftar.push({ nama, email, pass });
      localStorage.setItem('cd_users', JSON.stringify(daftar));
      alert('Registrasi berhasil! Silakan masuk.');
      location.href = 'login.html';
    }
  };
}
