CREATE DATABASE IF NOT EXISTS nullforge_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE nullforge_db;

DROP TABLE IF EXISTS layanan;
CREATE TABLE layanan (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  judul   VARCHAR(100) NOT NULL,
  ringkas VARCHAR(255) NOT NULL,
  isi     TEXT NOT NULL,
  poin    TEXT           
);

INSERT INTO layanan (judul, ringkas, isi, poin) VALUES
('Penetration Testing', 'Simulasi serangan untuk menemukan celah sebelum peretas.',
 'Tim ethical hacker kami menguji aplikasi web, jaringan, dan infrastruktur Anda dengan metode yang sama seperti penyerang sungguhan, lalu memberikan laporan celah beserta rekomendasi perbaikannya.',
 '["Web & mobile app testing","Network & wireless testing","Laporan teknis + ringkasan eksekutif","Retest setelah perbaikan"]'),
('Security Monitoring (SOC)', 'Pemantauan ancaman nonstop oleh analis keamanan.',
 'Security Operations Center kami memantau log dan lalu lintas jaringan secara real-time, mendeteksi aktivitas mencurigakan, dan memberi peringatan sebelum menjadi insiden.',
 '["Pemantauan 24/7","Deteksi anomali berbasis SIEM","Peringatan dini real-time","Laporan bulanan"]'),
('Incident Response', 'Penanganan cepat saat terjadi serangan atau kebocoran data.',
 'Saat insiden terjadi, tim tanggap darurat kami membatasi dampak, membersihkan sistem, memulihkan layanan, dan menyusun analisis penyebab agar kejadian tidak terulang.',
 '["Respons kurang dari 1 jam","Digital forensics","Pemulihan sistem & data","Analisis akar masalah"]'),
('Audit & Kepatuhan', 'Penilaian keamanan sesuai standar dan regulasi.',
 'Kami menilai kebijakan, proses, dan teknologi Anda terhadap standar keamanan informasi, lalu membantu menyusun roadmap perbaikan hingga siap sertifikasi.',
 '["Penyusunan kebijakan keamanan","Penilaian risiko","Pendampingan sertifikasi"]'),
('Security Awareness', 'Pelatihan karyawan agar tidak menjadi celah keamanan.',
 'Faktor manusia adalah titik lemah terbesar. Kami menyelenggarakan pelatihan dan simulasi phishing agar karyawan mampu mengenali dan melaporkan ancaman.',
 '["Simulasi phishing","Workshop interaktif","Modul e-learning","Pengukuran tingkat kesadaran"]'),
('Cloud Security', 'Amankan data dan aplikasi di AWS, Azure, dan GCP.',
 'Kami meninjau konfigurasi cloud, mengatur kontrol akses, enkripsi, dan pemantauan agar migrasi dan operasional cloud Anda tetap aman.',
 '["Review konfigurasi cloud","Manajemen identitas & akses","Enkripsi data","Monitoring multi-cloud"]');
