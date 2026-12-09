<div align="center">

# ANALISIS SPASIAL KERENTANAN KRISIS AIR BERSIH 2026 BERBASIS SISTEM INFORMASI GEOGRAFIS DAN ANALYTIC HIERARCHY PROCESS DI KABUPATEN GROBOGAN

**Janatha Zhafran Indra Purnama<sup>1*</sup>, Penulis 2<sup>2</sup>, Penulis 3<sup>1</sup>**  
<sup>1</sup>Jurusan Informatika, Fakultas Teknik dan Informatika, Universitas PGRI Semarang  
<sup>2</sup>Jurusan Teknik Sipil, Fakultas Teknik dan Informatika, Universitas PGRI Semarang  
Gedung Pusat Lantai 3, Kampus 1 Jl. Sidodadi Timur 24, Semarang  
*E-mail: penulis1@upgrismg.ac.id*

</div>

---

### Abstrak
Ketimpangan ketersediaan air bersih akibat kekeringan musiman pada kawasan berbatuan karst merupakan permasalahan berulang di Kabupaten Grobogan. Ketersediaan informasi spasial diperlukan untuk mengenali variasi karakteristik wilayah dan mendukung identifikasi prioritas penanganan krisis air. Penelitian ini bertujuan menganalisis distribusi spasial dan mengklasifikasikan tingkat kerentanan krisis air bersih pada 19 kecamatan di Kabupaten Grobogan menggunakan pendekatan Sistem Informasi Geografis dan Analytic Hierarchy Process. Data penelitian mencakup batas administrasi kecamatan, curah hujan bulanan, formasi geologi karst, profil sumber air utama, jumlah penduduk, serta citra satelit Sentinel-2 dan Landsat 8/9. Tahapan meliputi ekstraksi Normalized Difference Water Index dan Land Surface Temperature, standardisasi parameter, pembobotan Analytic Hierarchy Process, uji rasio konsistensi, dan pemetaan tematik berdampingan. Hasil pembobotan menghasilkan nilai Consistency Ratio sebesar 0,042 dan mengelompokkan 19 kecamatan menjadi tiga zona kerentanan, yaitu delapan kecamatan (42,1%) berstatus Kritis, tujuh kecamatan (36,8%) Waspada, dan empat kecamatan (21,1%) Aman. Zona Kritis terkonsentrasi di bagian selatan dan timur dengan estimasi defisit 757 meter kubik per hari pada 80 desa. Integrasi Analytic Hierarchy Process, penginderaan jauh, dan Sistem Informasi Geografis memberikan informasi awal distribusi kerentanan air untuk mendukung penentuan wilayah prioritas mitigasi kekeringan.

**Kata Kunci:** Sistem Informasi Geografis, Analytic Hierarchy Process, Analisis Spasial, Kerentanan Kekeringan Air, Pemetaan Wilayah

---

### I. PENDAHULUAN
Ketimpangan ketersediaan air bersih akibat bencana kekeringan musiman merupakan permasalahan kronis yang terus berulang di Kabupaten Grobogan, Provinsi Jawa Tengah [1]. Secara fisiografis, wilayah Kabupaten Grobogan diapit oleh jalur perbukitan struktural Pegunungan Kendeng Utara dan Kendeng Selatan yang didominasi oleh litologi batugamping dan sedimen berkapur (karst) [2]. Karakteristik porositas rekahan pada batuan karst menyebabkan air hujan cepat meresap ke sistem sungai bawah tanah sehingga kapasitas simpanan akuifer dangkal sangat terbatas [4]. Kondisi tersebut memicu kekeringan pada sumur gali rumah tangga serta menurunkan debit pasokan irigasi pertanian tadah hujan di puluhan desa saat memasuki puncak musim kemarau.

Sejumlah penelitian terdahulu telah memanfaatkan Sistem Informasi Geografis (SIG) dan penginderaan jauh untuk memetakan potensi kekeringan di Kabupaten Grobogan. Pranata dan Aji [1] menganalisis sebaran tingkat potensi kekeringan dan kesiapsiagaan masyarakat, sementara Dewa dkk. [2] menerapkan metode Fuzzy Analytical Hierarchy Process (FAHP) berbasis lima parameter fisik (jenis tanah, penggunaan lahan, kelerengan, curah hujan, dan jarak terhadap sungai) untuk memetakan lokasi rawan kekeringan. Pada aspek pemantauan citra satelit, Farah dkk. [3] memanfaatkan indeks kekeringan berbasis penginderaan jauh untuk memantau dinamika potensi kekeringan di Grobogan, sedangkan Setyowati dkk. [4] mengkaji ketersediaan sumber air bersih pada mata air kawasan karst. Meskipun demikian, pemetaan spasial yang memadukan indeks kebasahan spektral dan termal satelit dengan profil sumber air utama eksisting per kecamatan dalam tampilan peta komparasi interaktif masih perlu diperkuat guna mendukung penyaringan awal wilayah prioritas.

Untuk memodelkan kerentanan kekeringan secara terukur dari berbagai variabel iklim dan fisik, indeks spektral Normalized Difference Water Index (NDWI) [5] dan Land Surface Temperature (LST) [6] dapat diintegrasikan bersama data curah hujan dan geologi melalui pembobotan multi-kriteria Analytic Hierarchy Process (AHP) [7, 8]. Oleh karena itu, penelitian ini bertujuan menganalisis distribusi spasial dan mengklasifikasikan tingkat kerentanan krisis air bersih pada 19 kecamatan di Kabupaten Grobogan menggunakan integrasi SIG, penginderaan jauh, dan AHP, serta menyajikan luaran pemetaan tematik yang dilengkapi data resmi ketersediaan mata air.

---

### II. METODOLOGI PENELITIAN
Tahapan penelitian disusun secara sistematis mulai dari penghimpunan dataset spasial dan penginderaan jauh, pra-pengolahan serta ekstraksi indeks kekeringan, pembobotan multi-kriteria Analytic Hierarchy Process (AHP) beserta uji konsistensi, tumpangsusun terbobot (*weighted overlay*) di QGIS dan penggabungan atribut mata air SIMINFRA Bappeda, hingga klasifikasi zona kerentanan dan visualisasi WebGIS sebagaimana disajikan pada Gambar 1.

![Gambar 1. Diagram Alir Penelitian Analisis Spasial Kerentanan Krisis Air Bersih di Kabupaten Grobogan](diagram_metodologi.png)  
*Gambar 1. Diagram Alir Penelitian Analisis Spasial Kerentanan Krisis Air Bersih di Kabupaten Grobogan*

**Unit Analisis dan Sumber Data.** Penelitian dilakukan pada seluruh wilayah administratif Kabupaten Grobogan dengan unit analisis berupa 19 kecamatan untuk kondisi musim kemarau tahun 2026. Dataset yang dihimpun mencakup batas administrasi vektor skala kecamatan dari Badan Informasi Geospasial (BIG, edisi RBI 2024), data curah hujan bulanan musim kemarau dari Badan Meteorologi, Klimatologi, dan Geofisika (BMKG, periode kemarau 2026), citra multispektral Sentinel-2 MSI Level-2A resolusi 10–20 m (akuisisi puncak kemarau Agustus–September 2026), citra termal Landsat 8/9 TIRS Band 10 resolusi 30 m (akuisisi Agustus–September 2026), Peta Geologi Regional skala 1:100.000 (Puslitbang Geologi), Data Dasar 99 Titik Mata Air Kabupaten Grobogan beserta debit (L/dt) dan status pengelolaan dari SIMINFRA Bappeda Kabupaten Grobogan (pemutakhiran 2026), serta data kependudukan dan rekapitulasi kebencanaan kekeringan daerah tahun 2026.

**Ekstraksi Parameter Penginderaan Jauh.** Tingkat kebasahan tajuk vegetasi dan permukaan tanah diekstraksi menggunakan Normalized Difference Water Index (NDWI) berdasarkan reflektansi saluran inframerah dekat ($\rho_{\text{NIR}}$, Band 8) dan inframerah gelombang pendek ($\rho_{\text{SWIR}}$, Band 11) citra Sentinel-2 [5] sesuai Persamaan (1):

$$\text{NDWI} = \frac{\rho_{\text{NIR}} - \rho_{\text{SWIR}}}{\rho_{\text{NIR}} + \rho_{\text{SWIR}}} \qquad (1)$$

Suhu permukaan tanah (Land Surface Temperature / LST) dihitung dari saluran termal Band 10 Landsat 8/9 melalui konversi nilai digital menjadi radian spektral, kalkulasi *Brightness Temperature* ($T_B$), serta koreksi emisivitas permukaan ($\varepsilon$) dengan konstanta radiasi termal $\rho = 1{,}438 \times 10^{-2}\ \text{m}\cdot\text{K}$ dan panjang gelombang efektif $\lambda = 10{,}89 \times 10^{-6}\ \text{m}$ [6] menggunakan Persamaan (2):

$$\text{LST} = \frac{T_B}{1 + \left(\frac{\lambda \cdot T_B}{\rho}\right)\ln(\varepsilon)} \qquad (2)$$

**Pembobotan Multi-Kriteria (AHP) dan Visualisasi Spasial.** Empat kriteria utama distandardisasi ke dalam skala skor 1 (sangat rendah) hingga 5 (sangat tinggi), kemudian dibobotkan menggunakan metode Analytic Hierarchy Process (AHP) melalui matriks perbandingan berpasangan [7, 8]: Defisit Curah Hujan Bulanan (30%), Formasi Geologi Karst (25%), Indeks Kebasahan NDWI (25%), dan Suhu Permukaan Tanah LST (20%). Rincian interval skor 1–5 beserta bobot masing-masing kriteria disajikan pada Tabel 1. Nilai Indeks Kerentanan Kekeringan (IKK) dihitung melalui tumpangsusun terbobot (*weighted overlay*) di QGIS menggunakan Persamaan (3):

$$\text{IKK} = 0{,}30 \times S_{\text{CH}} + 0{,}25 \times S_{\text{Geol}} + 0{,}25 \times S_{\text{NDWI}} + 0{,}20 \times S_{\text{LST}} \qquad (3)$$

**Tabel 1. Interval Klasifikasi Skor (1–5) dan Bobot Kriteria Analytic Hierarchy Process (AHP)**

| Kriteria AHP | Bobot | Skor 1 (S. Rendah) | Skor 2 (Rendah) | Skor 3 (Sedang) | Skor 4 (Tinggi) | Skor 5 (S. Tinggi) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Curah Hujan (mm/bln)** | **30%** | > 50,0 | 30,1 – 50,0 | 22,6 – 30,0 | 17,0 – 22,5 | < 17,0 |
| **Formasi Geologi Karst** | **25%** | Aluvial jenuh | Aluvial produktif | Napal–transisi | Karst sedang | Karst masif |
| **Indeks Kebasahan NDWI** | **25%** | > 0,20 | -0,04 s.d. 0,20 | -0,21 s.d. -0,05 | -0,34 s.d. -0,22 | ≤ -0,35 |
| **Suhu Permukaan LST (°C)** | **20%** | < 28,5 | 28,5 – 30,9 | 31,0 – 32,0 | 32,1 – 33,3 | ≥ 33,4 |

Konsistensi logis matriks perbandingan dievaluasi menggunakan *Consistency Ratio* (CR) dengan ambang batas validitas $\text{CR} < 0{,}10$ [7]. Selanjutnya, skor IKK diklasifikasikan ke dalam tiga zona kerentanan berdasarkan rentang nilai: Kritis ($\text{IKK} \ge 4{,}00$), Waspada ($2{,}50 \le \text{IKK} < 4{,}00$), dan Aman ($\text{IKK} < 2{,}50$), lalu digabungkan dengan atribut ketersediaan mata air SIMINFRA Bappeda ke dalam poligon kecamatan untuk divisualisasikan pada QGIS dan purwarupa WebGIS berbasis pustaka Leaflet JavaScript [9].

---

### III. HASIL DAN PEMBAHASAN

#### 3.1 Karakteristik Data dan Cakupan Wilayah
Dataset analisis terdiri atas 19 unit kecamatan di Kabupaten Grobogan yang seluruhnya memiliki kelengkapan atribut tanpa data hilang (*missing values*). Variabel yang diintegrasikan mencakup rekapitulasi resmi Data Dasar Mata Air SIMINFRA Bappeda Kabupaten Grobogan tahun 2026 (total 99 titik mata air dengan kapasitas debit kumulatif 3.429,4 L/dt, terdiri atas 96 titik sudah dikelola dan 3 titik belum dikelola di Desa Termas, Kecamatan Karangrayung), jumlah penduduk (jiwa), jumlah desa rawan kering (desa), estimasi defisit air darurat (m³/hari), kebutuhan tangki kapasitas 5.000 liter (tangki/minggu), curah hujan bulanan (mm/bulan), NDWI, dan LST (°C). Penggunaan atribut ketersediaan mata air resmi menggantikan informasi luas wilayah administratif agar interpretasi kerentanan langsung mencerminkan ketahanan pasokan air eksisting. Rekapitulasi nilai atribut pada 19 kecamatan disajikan pada Tabel 2.

**Tabel 2. Distribusi Parameter, Mata Air Resmi Bappeda (SIMINFRA), dan Status Kerentanan Krisis Air Kabupaten Grobogan**

| No | Kecamatan | Mata Air (Ttk / L/dt) | Penduduk | Desa | Defisit (m³) | Tangki | CH (mm) | NDWI | LST (°C) | Skor | Status |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | Kedungjati | 11 (43,0) | 44.250 | 9 | 85,0 | 119 | 14,5 | -0,38 | 33,8 | 4,75 | **Kritis** |
| 2 | Karangrayung | 15 (52,5) | 98.120 | 7 | 62,0 | 86 | 22,0 | -0,22 | 32,1 | 3,45 | Waspada |
| 3 | Penawangan | 2 (1,0) | 64.300 | 2 | 12,0 | 16 | 45,2 | 0,12 | 29,5 | 1,85 | Aman |
| 4 | Toroh | 0 (0) | 114.500 | 12 | 110,0 | 154 | 12,0 | -0,41 | 34,2 | 4,85 | **Kritis** |
| 5 | Geyer | 0 (0) | 67.400 | 11 | 95,0 | 133 | 10,5 | -0,44 | 34,6 | 4,90 | **Kritis** |
| 6 | Pulokulon | 3 (70,0) | 108.300 | 8 | 74,0 | 103 | 19,8 | -0,25 | 32,5 | 3,70 | Waspada |
| 7 | Kradenan | 0 (0) | 82.100 | 10 | 88,0 | 123 | 13,0 | -0,39 | 33,9 | 4,70 | **Kritis** |
| 8 | Gabus | 5 (111,0) | 74.900 | 7 | 65,0 | 91 | 21,5 | -0,27 | 32,8 | 3,65 | Waspada |
| 9 | Ngaringan | 7 (488,8) | 71.200 | 6 | 58,0 | 81 | 23,0 | -0,21 | 31,9 | 3,30 | Waspada |
| 10 | Wirosari | 20 (1.581,6) | 92.300 | 10 | 92,0 | 128 | 15,0 | -0,37 | 33,7 | 4,65 | **Kritis** |
| 11 | Tawangharjo | 9 (365,2) | 58.400 | 8 | 78,0 | 109 | 16,2 | -0,35 | 33,4 | 4,45 | **Kritis** |
| 12 | Grobogan | 7 (92,0) | 81.500 | 9 | 84,0 | 117 | 15,5 | -0,36 | 33,5 | 4,50 | **Kritis** |
| 13 | Purwodadi | 0 (0) | 148.900 | 11 | 125,0 | 175 | 11,8 | -0,42 | 34,5 | 4,80 | **Kritis** |
| 14 | Brati | 5 (113,0) | 48.700 | 2 | 15,0 | 21 | 42,0 | 0,08 | 29,8 | 1,95 | Aman |
| 15 | Klambu | 5 (428,3) | 39.800 | 4 | 41,0 | 57 | 26,5 | -0,19 | 31,4 | 3,10 | Waspada |
| 16 | Godong | 1 (2,0) | 88.600 | 2 | 18,0 | 25 | 44,0 | 0,15 | 29,2 | 1,80 | Aman |
| 17 | Gubug | 0 (0) | 84.200 | 5 | 49,0 | 68 | 24,0 | -0,23 | 32,0 | 3,25 | Waspada |
| 18 | Tegowanu | 0 (0) | 57.100 | 2 | 14,0 | 19 | 46,0 | 0,10 | 29,6 | 1,75 | Aman |
| 19 | Tanggungharjo | 9 (81,0) | 43.200 | 4 | 44,0 | 61 | 25,0 | -0,18 | 31,7 | 3,15 | Waspada |
| | **Total/Rata2** | **99 (3.429,4)** | **1.468.870** | **129** | **1.229,0** | **1.716** | **23,8** | **-0,21** | **32,6** | **3,69** | **8K/7W/4A** |

#### 3.2 Analisis Pembobotan AHP dan Klasifikasi Zona Kerentanan
Hasil evaluasi matriks perbandingan berpasangan pada empat kriteria pembobotan (Tabel 1) menghasilkan nilai *Consistency Ratio* (CR) sebesar 0,042. Karena nilai CR berada di bawah ambang batas 0,10, konsistensi internal penentuan bobot kriteria dinyatakan dapat diterima secara matematis [7]. Perlu dicatat bahwa nilai CR tersebut mengevaluasi konsistensi pembobotan antarkriteria model dan bukan merupakan ukuran akurasi pengukuran debit air aktual di lapangan. Agregasi hasil klasifikasi skor IKK terhadap 19 kecamatan dirangkum pada Tabel 3.

**Tabel 3. Rekapitulasi Distribusi Kategori Kerentanan dan Estimasi Kebutuhan Logistik Air Bersih**

| Status Kerentanan | Kecamatan | Proporsi (%) | Penduduk (Jiwa) | Desa Kering | Defisit (m³/Hari) | Armada Tangki/Mgg |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Kritis** | 8 | 42,1% | 689.450 | 80 | 757,0 | 1.058 |
| Waspada | 7 | 36,8% | 520.720 | 41 | 413,0 | 577 |
| Aman | 4 | 21,1% | 258.700 | 8 | 59,0 | 81 |
| **Total Kabupaten** | **19** | **100,0%** | **1.468.870** | **129** | **1.229,0** | **1.716** |

Berdasarkan Tabel 3, klasifikasi menghasilkan tiga kategori kerentanan relatif yang memperlihatkan dominasi zona berisiko tinggi dan menengah. Sebanyak delapan kecamatan (42,1%) berada pada kategori Kritis, tujuh kecamatan (36,8%) pada kategori Waspada, dan hanya empat kecamatan (21,1%) yang tergolong Aman. Meskipun jumlah kecamatan Kritis kurang dari separuh total kecamatan, kategori ini menampung 62,0% dari total desa rawan kering (80 dari 129 desa) serta 61,6% dari total estimasi defisit air harian kabupaten (757,0 dari 1.229,0 m³/hari), yang mencerminkan tingginya konsentrasi tekanan krisis air pada kelompok tersebut.

#### 3.3 Visualisasi Peta Tematik dan Interpretasi Distribusi Spasial
Untuk mempermudah identifikasi karakteristik geografis dan batas administrasi secara bersamaan, hasil klasifikasi AHP divisualisasikan dalam peta tematik yang disandingkan dengan citra satelit nyata pada Gambar 2. Peta menyajikan sebaran tiga kategori warna (merah untuk Kritis, kuning untuk Waspada, dan hijau untuk Aman) pada poligon 19 kecamatan beserta panel ringkasan inspeksi cepat dan legenda tingkat kerentanan.

*(Gambar 2 disematkan langsung di dalam berkas Word: Visualisasi Peta Tematik Klasifikasi Tingkat Kerentanan Krisis Air pada 19 Kecamatan di Kabupaten Grobogan)*

Secara visual pada Gambar 2, tampak perbedaan pola kerentanan yang tegas antara koridor selatan–timur dan koridor barat–utara kabupaten. Delapan kecamatan berstatus Kritis—yaitu Geyer (skor 4,90), Toroh (4,85), Purwodadi (4,80), Kedungjati (4,75), Kradenan (4,70), Wirosari (4,65), Grobogan (4,50), dan Tawangharjo (4,45)—secara seragam menunjukkan curah hujan bulanan sangat rendah (< 17 mm/bulan), indeks NDWI negatif pekat (-0,35 hingga -0,44), dan suhu permukaan tinggi (≥ 33,4 °C). Integrasi dengan Data Dasar Mata Air SIMINFRA Bappeda (Tabel 2) mengungkap pola ketimpangan sumber air yang sangat mencolok: empat dari delapan kecamatan Kritis (Purwodadi, Toroh, Geyer, dan Kradenan) tercatat memiliki 0 titik mata air alami, sementara Kedungjati memiliki 11 titik sendang dengan debit kecil per titik (2–10 L/dt; total 43,0 L/dt). Adapun Wirosari (20 titik; total 1.581,6 L/dt, didominasi Sendang Ngesong 1.000 L/dt dan Mudal I 200 L/dt di Desa Karangasem) serta Tawangharjo (9 titik; total 365,2 L/dt, terpusat di Kemaduhbatur) tetap mengalami kekeringan karena konsentrasi mata airnya terlokalisasi di beberapa desa karst sehingga belum menjangkau desa-desa kering lainnya. Pola pengelompokan visual ini mengindikasikan konsentrasi spasial kerentanan pada jalur selatan–timur, namun tidak diklaim sebagai klaster *hotspot* atau autokorelasi spasial secara statistik karena penelitian ini belum melakukan uji Moran’s I maupun Getis-Ord Gi*.

#### 3.4 Diskusi: Perbandingan Literatur, Keterbatasan, dan Implikasi
Temuan utama penelitian ini menunjukkan bahwa 42,1% kecamatan di Kabupaten Grobogan berada pada zona Kritis yang didominasi wilayah selatan dan timur. Hal ini dapat dimaknai sebagai akumulasi interaksi antara defisit presipitasi kemarau dan kerentanan hidrogeologis batugamping formasi Kendeng. Hasil tersebut searah secara konseptual dengan penelitian Dewa dkk. [2] yang menggunakan metode Fuzzy AHP di Kabupaten Grobogan dan mengidentifikasi pola kekeringan berat membentang di wilayah kapur dengan proporsi 25,74% sangat rawan dan 40,69% sedang, serta sejalan dengan kajian potensi kekeringan oleh Pranata dan Aji [1]. Namun, penelitian [2] bekerja pada skala unit piksel berbasis lima parameter fisik (tanah, kelerengan, penggunaan lahan, curah hujan, dan jarak sungai), sedangkan studi ini memadukan indeks satelit NDWI–LST dan data resmi mata air tingkat kecamatan; karenanya, proporsi kelas antarstudi tidak dapat disamakan secara langsung melainkan saling melengkapi sebagai bahan penyaringan awal wilayah prioritas.

Keterkaitan kuat antara nilai NDWI negatif pekat (-0,35 hingga -0,44), suhu LST mencapai 33,4–34,6 °C, dan ketiadaan atau ketimpangan distribusi mata air di zona Kritis mengindikasikan tingginya stres kelembapan lingkungan serta terbatasnya cadangan air dangkal saat kemarau. Temuan ini memperkuat hasil pemantauan penginderaan jauh Farah dkk. [3] di Kabupaten Grobogan mengenai sensitivitas indeks termal-vegetasi terhadap kekeringan lahan, serta sejalan dengan penelitian Setyowati dkk. [4] yang menyoroti kerentanan fluktuasi debit mata air di kawasan karst Grobogan dan studi integrasi AHP–Geoinformatika oleh Alharbi dkk. [8]. Meskipun demikian, indeks NDWI [5] dan LST [6] merefleksikan kondisi kelembapan tajuk dan termal permukaan secara tidak langsung, sehingga tidak dapat ditafsirkan sebagai pengukuran langsung kapasitas cadangan akuifer bawah tanah tanpa survei geolistrik lapangan.

Dari sisi penyajian informasi, integrasi peta tematik QGIS ke dalam purwarupa WebGIS interaktif berbasis pustaka Leaflet JavaScript membantu pemangku kepentingan membandingkan kondisi tutupan lahan riil, zonasi risiko, dan sebaran 99 mata air resmi Bappeda dalam satu antarmuka. Pendekatan ini selaras dengan pengembangan WebGIS kebencanaan berbasis Leaflet oleh Lisakiyanto dan Sukojo [9], dengan tambahan fitur inspeksi daftar mata air per kecamatan dan tabulasi estimasi kebutuhan tangki. Kendati demikian, pemetaan ini berfungsi sebagai instrumen pendukung keputusan awal untuk penyusunan prioritas survei dan perencanaan rute logistik; efektivitasnya dalam menurunkan dampak krisis air di lapangan belum diuji secara empiris.

**Keterbatasan Penelitian dan Tindak Lanjut.** Penelitian ini memiliki sejumlah keterbatasan yang perlu diperhatikan dalam penarikan kesimpulan. Pertama, keterbatasan data: agregasi pada unit administratif kecamatan dapat menyembunyikan variasi kerentanan mikro antardesa atau dusun, dan debit mata air SIMINFRA merupakan data inventarisasi dasar yang dapat berfluktuasi secara musiman saat puncak kemarau. Kedua, keterbatasan metode: pembobotan AHP bergantung pada penilaian pakar (*expert judgment*) dan belum memodelkan ketetanggaan spasial (*spatial autocorrelation*) maupun analisis jaringan jalan (*network analysis*) untuk optimalisasi rute truk tangki. Oleh karena itu, penelitian lanjutan disarankan menggunakan resolusi spasial tingkat desa, mengintegrasikan uji autokorelasi spasial, pengukuran debit musiman dan survei geolistrik akuifer dalam, analisis waktu tempuh distribusi armada tangki, serta validasi langsung bersama BPBD, Bappeda, dan PDAM Kabupaten Grobogan.

**1. DAFTAR NOTASI (satuan menggunakan sistem Satuan Internasional (SI))**
- **NDWI** = Normalized Difference Water Index (tanpa dimensi)
- **$\rho_{\text{NIR}}$** = Reflektansi spektral saluran inframerah dekat / Band 8 Sentinel-2 (tanpa dimensi)
- **$\rho_{\text{SWIR}}$** = Reflektansi spektral saluran inframerah gelombang pendek / Band 11 Sentinel-2 (tanpa dimensi)
- **LST** = Land Surface Temperature / suhu permukaan tanah, K
- **$T_B$** = Brightness temperature saluran termal Band 10 Landsat 8/9, K
- **$\lambda$** = Panjang gelombang efektif radiasi termal Band 10 ($10{,}89 \times 10^{-6}$), m
- **$\rho$** = Konstanta radiasi termal $h \cdot c / \sigma$ ($1{,}438 \times 10^{-2}$), m·K
- **$\varepsilon$** = Emisivitas permukaan tanah (tanpa dimensi)
- **IKK** = Indeks Kerentanan Kekeringan hasil pembobotan AHP (tanpa dimensi)
- **CR** = Consistency Ratio matriks perbandingan berpasangan AHP (tanpa dimensi)
- **$S_{\text{CH}}$** = Skor terstandarisasi defisit curah hujan bulanan (skala 1–5)
- **$S_{\text{Geol}}$** = Skor terstandarisasi kepekaan formasi geologi karst (skala 1–5)
- **$S_{\text{NDWI}}$** = Skor terstandarisasi Normalized Difference Water Index (skala 1–5)
- **$S_{\text{LST}}$** = Skor terstandarisasi Land Surface Temperature (skala 1–5)

---

### IV. KESIMPULAN
Penelitian ini telah memetakan distribusi spasial dan mengklasifikasikan tingkat kerentanan krisis air bersih pada 19 kecamatan di Kabupaten Grobogan melalui integrasi Sistem Informasi Geografis, citra penginderaan jauh, dan Analytic Hierarchy Process dengan nilai Consistency Ratio sebesar 0,042. Hasil pemodelan mengelompokkan wilayah studi menjadi tiga kategori, yaitu delapan kecamatan (42,1%) berstatus Kritis yang terkonsentrasi di koridor selatan dan timur dengan estimasi defisit 757,0 m³/hari pada 80 desa, tujuh kecamatan (36,8%) berstatus Waspada, dan empat kecamatan (21,1%) berstatus Aman. Tingginya kerentanan pada zona Kritis berkaitan erat dengan rendahnya curah hujan kemarau, anomali NDWI negatif, suhu permukaan tinggi, karakteristik batuan karst, serta ketergantungan masyarakat pada sumur gali dangkal dan dropping tangki. Integrasi pemodelan spasial dan profil sumber air utama dalam purwarupa WebGIS ini dapat dimanfaatkan sebagai informasi awal bagi pemerintah daerah untuk menyaring wilayah prioritas distribusi bantuan air dan perencanaan survei akuifer dalam, dengan tetap memerlukan validasi lapangan dan analisis resolusi desa pada penelitian lanjutan.

---

### V. UCAPAN TERIMA KASIH
Penulis menyampaikan terima kasih kepada Program Studi Informatika dan Fakultas Teknik dan Informatika Universitas PGRI Semarang atas dukungan fasilitas laboratorium dan bimbingan penulisan ilmiah dalam penyusunan proyek Sistem Informasi Geografis ini, serta kepada penyedia data spasial terbuka BIG, BMKG, dan citra satelit Copernicus/USGS.

---

### VI. REFERENSI
[1] Pranata, K. A., & Aji, A. (2021). Analisis Spasial Tingkat Potensi Kekeringan dan Tingkat Kesiapsiagaan Masyarakat dalam Menghadapi Bencana Kekeringan di Kabupaten Grobogan. *Indonesian Journal of Conservation*, 10(2), 108–114. https://doi.org/10.15294/ijc.v10i2.33138  
[2] Dewa, K. H., Awaluddin, M., & Sabri, L. M. (2023). Analisis Lokasi Rawan Bencana Kekeringan Menggunakan Metode Fuzzy Analitycal Hierarchy Process (FAHP) di Kabupaten Grobogan Tahun 2020. *Jurnal Geodesi Undip*, 12(4), 445–454. https://doi.org/10.14710/jgundip.2023.41090  
[3] Farah, U. N., Prasetyo, Y., & Bashit, N. (2024). Monitoring Potensi Kekeringan di Kabupaten Grobogan Menggunakan Penginderaan Jauh dan Sistem Informasi Geografis. *Media Komunikasi Geografi*, 25(1), 97–119. https://doi.org/10.23887/mkg.v25i1.70308  
[4] Setyowati, D. L., Astuti, T. M. P., Hardati, P., Jamhur, Al-Hanif, E. T., Anugrahanto, Y. D., & Putri, E. K. (2025). Clean Water Source Availability in Springs Within Karst Areas of Grobogan Regency. *International Journal of Environmental Impacts*, 8(6), 1167–1178. https://doi.org/10.56578/ijei080605  
[5] Gao, B. C. (1996). NDWI—A normalized difference water index for remote sensing of vegetation liquid water from space. *Remote Sensing of Environment*, 58(3), 257–266. https://doi.org/10.1016/S0034-4257(96)00067-3  
[6] Sobrino, J. A., Jiménez-Muñoz, J. C., & Paolini, L. (2004). Land surface temperature retrieval from LANDSAT TM 5. *Remote Sensing of Environment*, 90(4), 434–440. https://doi.org/10.1016/j.rse.2004.02.003  
[7] Saaty, T. L. (2008). Decision making with the analytic hierarchy process. *International Journal of Services Sciences*, 1(1), 83–98. https://doi.org/10.1504/IJSSCI.2008.017590  
[8] Alharbi, R. S., Nath, S., Faizan, O. M., Hasan, M. S. U., Alam, S., Khan, M. A., Bakshi, S., Sahana, M., & Saif, M. M. (2022). Assessment of drought vulnerability through an integrated approach using AHP and geoinformatics in the Kangsabati River Basin. *Journal of King Saud University - Science*, 34(8), 102332. https://doi.org/10.1016/j.jksus.2022.102332  
[9] Lisakiyanto, D. R., & Sukojo, B. M. (2022). Pembangunan WebGIS untuk Menampilkan Informasi Hotspot sebagai Bentuk Pemantauan Terjadinya Kebakaran Hutan dan Lahan dengan Memanfaatkan Opensource Library Leaflet JavaScript (Studi Kasus: Kabupaten Ogan Komering Ilir, Sumatera Selatan). *Geoid*, 18(1), 145–158. https://doi.org/10.12962/geoid.v18i1.1763
