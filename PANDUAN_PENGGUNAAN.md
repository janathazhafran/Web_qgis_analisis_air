# 📖 Panduan Penggunaan & Kustomisasi Web Portal Kekeringan Air

Portal ini dibuat untuk menyajikan **analisis spasial kerentanan kekeringan air** (studi kasus: Kabupaten Grobogan) dengan tampilan interaktif, animasi 3D (Three.js), efek parallax scroll, visualisasi grafik (Chart.js), dan integrasi peta GIS (Leaflet & QGIS).

---

## 🚀 1. Cara Menjalankan Website

Website ini dibuat **zero-dependency** dan langsung siap dijalankan:
1. **Cara Paling Mudah (Langsung dari File):**
   - Buka folder `web/`, lalu klik dua kali file **`index.html`** di browser apa pun (Google Chrome, Edge, Firefox).
   - Atau klik dua kali file `index.html` di folder utama `d:\kecamatan qgis\`.
2. **Menggunakan Local Server (Opsional):**
   - Jalankan terminal di folder project:
     ```bash
     python -m http.server 8000
     ```
   - Buka browser di `http://localhost:8000/web/`

---

## 🗺️ 2. Cara Menambahkan / Mengintegrasikan Peta dari QGIS

Halaman Peta telah dilengkapi **dua tab tampilan**:
1. **Tab 1: Peta WebGIS Interaktif (Default)**
   - Menampilkan 19 batas kecamatan Kabupaten Grobogan secara otomatis dari data `Grobogan.geojson`.
   - Dilengkapi filter status (*Kritis, Waspada, Aman*), dropdown pencarian nama kecamatan, informasi pop-up detail penduduk, defisit air, dan desa terdampak saat poligon diklik/di-hover.
2. **Tab 2: Integrasi Ekspor QGIS (qgis2web)**
   - Jika Anda ingin menampilkan proyek peta yang Anda atur langsung di aplikasi **QGIS** (`hasil.qgs`):
     1. Buka file `hasil.qgs` di QGIS.
     2. Pastikan plugin **qgis2web** terpasang (*Plugins &rarr; Manage and Install Plugins &rarr; ketik "qgis2web"*).
     3. Buka menu **Web &rarr; qgis2web &rarr; Create web map**.
     4. Pilih opsi **Leaflet** atau **OpenLayers**.
     5. Di tab *Export*, ubah folder export mengarah ke:  
        `d:\kecamatan qgis\web\qgis_map\`
     6. Klik **Export**.
     7. Hasil ekspor QGIS Anda akan otomatis tampil di tab "Integrasi Ekspor QGIS" pada website!

---

## ✏️ 3. Cara Mengubah & Menyesuaikan Konten (Setelah Data Final)

Semua konten dummy/awal telah ditata secara modular agar Anda dapat menggantinya dengan mudah setelah data olahan Anda final:

### A. Mengubah Teks Latar Belakang, Analisis, Sitasi, Tim & Kontak
- Buka berkas [web/index.html](file:///d:/kecamatan%20qgis/web/index.html) menggunakan teks editor (VS Code, Notepad++, atau IDE Anda).
- Cari ID bagian yang ingin diubah:
  - `#latar-belakang` : Mengubah narasi urgensi kekeringan, anomali curah hujan, karakteristik geologi.
  - `#analisis` : Mengubah penjelasan bobot AHP, indeks NDWI, SPI, dan temuan kunci.
  - `#metodologi` : Mengubah 5 langkah alur kerja pemrosesan data spasial.
  - `#sitasi` : Menambahkan atau mengubah daftar jurnal, pedoman BNPB/BMKG, dan format sitasi.
  - `#tim` : Mengganti nama anggota, peran/jabatan, dan foto/avatar peneliti.
  - `#kontak` : Menyesuaikan nomor hotline instansi atau alamat email.

### B. Mengubah Data Tabel & Statistik
- Buka berkas [web/js/charts-data.js](file:///d:/kecamatan%20qgis/web/js/charts-data.js):
  - Grafik curah hujan bulanan dapat disesuaikan pada fungsi `initRainfallChart()`.
  - Kebutuhan armada tangki air dapat disesuaikan pada fungsi `initWaterDeficitChart()`.
  - Faktor radar risiko dapat diubah pada fungsi `initRadarRiskChart()`.

### C. Mengubah Atribut atau Status Kecamatan
- Buka berkas [web/js/grobogan-geojson.js](file:///d:/kecamatan%20qgis/web/js/grobogan-geojson.js):
  - Anda dapat mengubah nilai `Status_Air` (`"Kritis"`, `"Waspada"`, `"Aman"`), jumlah penduduk, maupun defisit air untuk masing-masing kecamatan.
- Peta dan tabel akan otomatis menyesuaikan warnanya secara instan.

---

## 🎨 4. Fitur Interaktif & Animasi yang Tersedia

1. **Animasi 3D WebGL (Three.js) di Beranda:**
   - Visualisasi permukaan tanah bergelombang (wireframe relief kontur) dan partikel molekul air yang melayang secara dinamis.
   - Partikel dan tanah 3D merespons gerakan kursor mouse (*mouse-reactive tilt*) dan pergerakan scroll.
2. **Efek Parallax Scroll:**
   - Elemen blur gradien dinamis yang bergeser dengan kecepatan berbeda mengikuti pergerakan scroll halaman.
3. **Kartu Interaktif 3D Tilt:**
   - Kartu analisis, latar belakang, dan tim bergerak miring 3D mengikuti posisi kursor pengguna (*perspective tilt*).
4. **Fitur Ekspor CSV:**
   - Pengunjung dapat mengunduh data tabel 19 kecamatan ke format file spreadsheet `.csv` dengan sekali klik.
5. **Pencarian & Filter Cepat:**
   - Pencarian real-time nama kecamatan baik di peta maupun di tabel data.

