# ⚗️ Mutiara ChemLab — Portal Pembelajaran, Makmal Maya 3D & Pelaporan PBD Kimia KSSM (SPM 4541)

> **Panitia Kimia • SMK Mutiara, W.P. Labuan (Kod Sekolah: `WEE1015`)**  
> Portal pembelajaran interaktif berasaskan web bagi **Kimia KSSM Tingkatan 4 & Tingkatan 5 (SPM 4541)** — lengkap dengan **Penjajaran DSKP (SK & SP)**, **Nota Visual & Peta Minda**, **46/46 Amali Wajib (100% Simulasi Makmal 3D + Keselamatan & Pelupusan Sisa KPM)**, **Klinik Asas**, **Pemetaan PBD (`TP1–TP6`)**, **Penyegerakan Automatik Google Sheets**, serta **Mod Guru (CMS, Pemantauan PBD & Fail Eviden Panitia / `idMe`)**.

![Amali Wajib](https://img.shields.io/badge/Amali%20Wajib-46%2F46%20(100%25%203D)-10b981?style=for-the-badge)
![KSSM](https://img.shields.io/badge/Silibus-Kimia%20KSSM%20T4%20%26%20T5-0284c7?style=for-the-badge)
![PBD](https://img.shields.io/badge/PBD-TP1%E2%80%93TP6%20%2B%20Google%20Sheets-8b5cf6?style=for-the-badge)
![Bahasa](https://img.shields.io/badge/Bahasa-BM%20%7C%20EN%20%7C%20DLP-f59e0b?style=for-the-badge)
![Kod Sekolah](https://img.shields.io/badge/SMK%20Mutiara-WEE1015-059669?style=for-the-badge)

🌐 **Pautan Portal Utama (GitHub Pages):** https://foofieado.github.io/ChemLab/  
🏫 **Pautan Pantas Murid SMK Mutiara (`WEE1015`):** https://foofieado.github.io/ChemLab/?school=WEE1015  
📦 **Repositori GitHub:** https://github.com/foofieado/ChemLab

---

## 📑 Jadual Kandungan

1. [Aliran Kerja Keseluruhan Portal](#-1-aliran-kerja-keseluruhan-portal)
2. [Panduan Lengkap Untuk Murid (Dari Mula Hingga Tamat)](#-2-panduan-lengkap-untuk-murid-dari-mula-hingga-tamat)
   - [2.1 Langkah 1 — Mengisi Profil Pelajar ChemLab](#21-langkah-1--mengisi-profil-pelajar-chemlab)
   - [2.2 Langkah 2 — Mengenali Bar Kawalan Atas (Bahasa, Tema, Carian & Lampiran 4541)](#22-langkah-2--mengenali-bar-kawalan-atas-bahasa-tema-carian--lampiran-4541)
   - [2.3 Langkah 3 — Belajar Mengikut Bab (DSKP, Nota, 46 Amali 3D, Kuiz & SPM)](#23-langkah-3--belajar-mengikut-bab-dskp-nota-46-amali-3d-kuiz--spm)
   - [2.4 Langkah 4 — Menyemak Kad Diagnostik PBD (TP1–TP6) & Klinik Asas](#24-langkah-4--menyemak-kad-diagnostik-pbd-tp1tp6--klinik-asas)
   - [2.5 Langkah 5 — Penyegerakan Rekod Automatik & Mod Luar Talian](#25-langkah-5--penyegerakan-rekod-automatik--mod-luar-talian)
3. [Panduan Lengkap Untuk Guru (Dari PdP Kelas Hingga Pelaporan PBD & idMe)](#-3-panduan-lengkap-untuk-guru-dari-pdp-kelas-hingga-pelaporan-pbd--idme)
   - [3.1 Langkah 1 — Menggunakan Mod Projektor LCD di Hadapan Kelas](#31-langkah-1--menggunakan-mod-projektor-lcd-di-hadapan-kelas)
   - [3.2 Langkah 2 — Log Masuk Mod Guru (CMS) & Pintasan Skema](#32-langkah-2--log-masuk-mod-guru-cms--pintasan-skema)
   - [3.3 Langkah 3 — Mengurus Bahan PdP & Menyunting Nota DSKP/SP](#33-langkah-3--mengurus-bahan-pdp--menyunting-nota-dskpsp)
   - [3.4 Langkah 4 — Menetapkan Kelas & Berkongsi Pautan Murid (?school=WEE1015)](#34-langkah-4--menetapkan-kelas--berkongsi-pautan-murid-schoolwee1015)
   - [3.5 Langkah 5 — Memantau PBD Murid Secara Langsung (Tab 8)](#35-langkah-5--memantau-pbd-murid-secara-langsung-tab-8)
   - [3.6 Langkah 6 — Mencetak Pelaporan PBD Kelas (idMe) & Fail Eviden Panitia](#36-langkah-6--mencetak-pelaporan-pbd-kelas-idme--fail-eviden-panitia)
   - [3.7 Langkah 7 — Tetapan Sekolah Lain, URL Google Sheets & Sandaran Data](#37-langkah-7--tetapan-sekolah-lain-url-google-sheets--sandaran-data)
4. [Skala Pemetaan PBD (TP1–TP6) & Spesifikasi Integrasi Google Sheets](#-4-skala-pemetaan-pbd-tp1tp6--spesifikasi-integrasi-google-sheets)
5. [Soalan Lazim & Penyelesaian Masalah (FAQ)](#-5-soalan-lazim--penyelesaian-masalah-faq)
6. [Struktur Folder, Pemasangan Tempatan & Penerbitan GitHub Pages](#-6-struktur-folder-pemasangan-tempatan--penerbitan-github-pages)

---

## 🔄 1. Aliran Kerja Keseluruhan Portal

```mermaid
flowchart LR
    A["👨‍🎓 Murid Buka Portal\n(?school=WEE1015)"] --> B["👤 Isi Profil Pelajar\n(Kod Sekolah, Kelas, Nama)"]
    B --> C["📖 Belajar Bab & DSKP\n🧪 46 Amali 3D + Keselamatan KPM\n✅ Kuiz & 🆘 Klinik Asas"]
    C --> D["☁️ Auto-Sync HTTP POST\n(+ Giliran Luar Talian)"]
    D --> E[("📄 Google Sheets\nPanitia Kimia")]
    E --> F["👩‍🏫 Guru Buka Mod Guru\n📊 Tab 8: Pemantauan PBD"]
    F --> G["🖨️ Cetak Pelaporan Kelas (idMe)\n📊 Eksport CSV & Fail Eviden Panitia"]
```

---

## 👨‍🎓 2. Panduan Lengkap Untuk Murid (Dari Mula Hingga Tamat)

### 2.1 Langkah 1 — Mengisi Profil Pelajar ChemLab

1. **Buka pautan portal** yang dikongsikan oleh guru melalui pelayar (Google Chrome, Microsoft Edge atau Safari pada laptop, komputer makmal atau telefon pintar):
   - Pautan khas SMK Mutiara: **`https://foofieado.github.io/ChemLab/?school=WEE1015`**
   - Pautan umum: **`https://foofieado.github.io/ChemLab/`**
2. Pada lawatan pertama (apabila tiada profil disimpan dalam peranti), tetingkap **👤 Profil Pelajar ChemLab** akan terbuka secara automatik. Lengkapkan 3 medan berikut:
   - **Medan 1 — Kod Sekolah:**
     - Jika anda membuka pautan `?school=WEE1015` (atau `?school=WEE@1015`), medan ini akan diisi automatik sebagai **`WEE1015`** dan **dikunci** (`🔒`).
     - Jika anda membuka pautan umum tanpa `?school=`, klik butang hijau **`SMK Mutiara (WEE1015)`** di sebelah medan input untuk pengisian satu klik.
     - *Murid sekolah lain:* Taip kod sekolah anda (contoh `XEE1234`). Simbol `@`, huruf kecil dan ruang kosong akan diseragamkan secara automatik (contoh: `wee@1015` → `WEE1015`).
   - **Medan 2 — Kelas:**
     - Apabila Kod Sekolah ialah **`WEE1015`** (atau sekolah yang kelasnya telah ditetapkan guru), senarai pilihan **Tingkatan 4** dan **Tingkatan 5** akan dipaparkan secara automatik.
     - Jika kelas anda tiada dalam senarai, pilih **`Lain-lain (Taip Manual)`** dan taip nama kelas pada kotak yang muncul di bawahnya.
     - Jika Kod Sekolah ialah sekolah lain tanpa senarai kelas praset, taip nama kelas secara terus (contoh: `4 SAINS 1`).
   - **Medan 3 — Nama Penuh Murid:**
     - Taip nama penuh anda seperti dalam rekod sekolah (ditukar kepada **HURUF BESAR** secara automatik).
3. Klik **`💾 Simpan & Mula Belajar`**.
4. Nama, kelas dan kod sekolah aktif anda akan dipaparkan pada lencana di bar pengepala atas:  
   **`👤 ALI BIN ABU • 4 AL-BUKHARI (WEE1015) ⇄`**

> 💡 **Kegunaan Komputer Makmal Berkongsi:** Jika rakan lain hendak menggunakan komputer yang sama selepas anda, klik lencana profil di bar atas (`👤 ... ⇄`) atau widget **Profil Pelajar** di bahagian bawah panel sisi kiri untuk menukar nama dan kelas sebelum menjawab kuiz atau menanda amali.

---

### 2.2 Langkah 2 — Mengenali Bar Kawalan Atas (Bahasa, Tema, Carian & Lampiran 4541)

Di bahagian paling atas halaman, terdapat beberapa kawalan utama yang boleh digunakan pada bila-bila masa:

| Butang / Kawalan | Fungsi |
| :--- | :--- |
| **`[ BM \| EN \| DLP ]`** | **Togol Bahasa Pintar:** Pilih **`BM`** *(lalai)* untuk paparan Bahasa Melayu sahaja, **`EN`** untuk Bahasa Inggeris sahaja, atau **`DLP`** untuk paparan dwi-bahasa bertingkat gaya kertas peperiksaan SPM. Pilihan anda disimpan automatik. |
| **`⌕ Cari... (Ctrl K)`** | **Carian Pantas Global:** Tekan kekunci **`Ctrl + K`** (atau klik ikon **`⌕`** di telefon) untuk mencari tajuk bab, kod SP, formula kimia, amali 3D atau soalan SPM dalam kedua-dua bahasa. |
| **`📽️ Mod Projektor`** | Mengaktifkan mod skrin kontras tinggi (*Kertas Makmal*, saiz teks `A+`, panel sisi diruntuhkan) — amat berguna untuk pembentangan murid atau PdP kelas. |
| **`📋 Lampiran SPM`** | Membuka tetingkap rujukan pantas peperiksaan 4541: **Jadual Berkala & JAR**, **Jadual $E^\circ$ Piawai**, **Formula Ion & Garam**, **Analisis Kualitatif & Ujian Gas**, **Organik & Rumus SPM**, serta **24 Perangkap Skema Pemeriksa**. |
| **`👤 Profil Pelajar ⇄`** | Memaparkan profil murid aktif dan membolehkan pertukaran profil dengan cepat. |
| **`🎨` / `Aa` / `☀ ☾`** | Menukar 6 tema warna (*Sian Kuantum, Zamrud Bio, Plasma Ungu, Indikator Ros, Foton Ambar, Kertas Makmal*), saiz teks (`A-`, `A`, `A+`) dan mod terang/gelap. |

> 📱 **Pengguna Telefon Pintar (`≤ 768px`):** Jalur pilihan bab mendatar dan **bar navigasi terapung di bahagian bawah** (`Bab | Nota | Amali | 3D Lab | Kuiz`) akan muncul secara automatik bagi memudahkan sentuhan ibu jari (bar bawah ini disembunyikan sepenuhnya pada komputer/laptop).

---

### 2.3 Langkah 3 — Belajar Mengikut Bab (DSKP, Nota, 46 Amali 3D, Kuiz & SPM)

1. **Pilih Tingkatan & Bab:**
   - Pada bahagian atas ruang kerja, klik **`Tingkatan 4`**, **`Tingkatan 5`** atau **`Semua`**.
   - Pilih bab daripada panel sisi kiri (contoh: *T4 Bab 2.0 — Jirim dan Struktur Atom*). Anda juga boleh menggunakan butang **`← Sebelum`** dan **`Seterusnya →`** pada kad tajuk bab.
2. **Semak Penjajaran DSKP (SK & SP):**
   - Tepat di bawah tajuk bab, klik bar **`📘 Standard Kandungan (SK) & Standard Pembelajaran (SP)`** untuk mengembangkan senarai penuh SK dan SP rasmi KSSM serta **Nota / Catatan SP Guru** (jika ada). Klik semula untuk meruntuhkannya supaya skrin kekal kemas.
3. **Gunakan 6 Tab Kandungan Bab:**
   - **`📖 Nota & Peta Minda`**: Baca nota berstruktur, definisi, persamaan kimia, tip skor A+ SPM dan rajah SVG. Klik gambar/infografik untuk zum skrin penuh dan tanda **`✓ Sudah Baca`** selepas selesai.
   - **`🧪 Amali Wajib`**:
     - Setiap amali memaparkan tujuan, masalah, hipotesis, pemboleh ubah (`PM`, `PB`, `PD`), bahan/radas dan prosedur langkah demi langkah.
     - **Wajib semak blok amaran `⚠️ Langkah Berjaga-jaga & Pengurusan Sisa Bahan Kimia`** (menyatakan **Bahan Berbahaya & Risiko**, **PPE Wajib** seperti gogal/sarung tangan/kebuk wasap, dan **Kaedah Pelupusan Sisa Piawaian KPM**) sebelum prosedur atau sebelum memulakan simulasi.
     - Klik **`🔬 Jalankan Simulasi Makmal Interaktif & Visual Prosedur`** untuk menjalankan eksperimen 3D secara terus (seret untuk putar, tatal untuk zum).
     - Selepas selesai, tandakan kotak **`✓ Selesai`** pada kad amali — kemajuan `0/46` akan dikemas kini dan **dihantar secara automatik ke Google Sheets**.
   - **`🔬 Simulasi`**: Akses terus simulasi 3D makmal dan simulasi interaktif PhET Colorado yang berkaitan dengan bab tersebut.
   - **`✅ Kuiz Latihan`**:
     - Pilih penapis sumber (**ChemQuest 2025** / **Kuiz Asas KSSM**), penapis subtopik atau status (**Belum Dijawab** / **Semak Yang Salah**).
     - Klik pilihan jawapan untuk melihat semakan segera berserta penjelasan skema.
     - Anggaran **PBD (`TP1–TP6`)** bab ini akan dikemas kini secara langsung pada bar skor atas.
     - Apabila tamat menjawab semua soalan dalam set/bab — atau pada bila-bila masa dengan menekan **`☁️ Tamat & Hantar Skor Kuiz`** — skor peratus dan TP anda akan disegerakkan ke rekod guru.
   - **`⬇ Bahan & Modul`**: Muat turun lembaran kerja/modul bab atau cetak lembaran ulang kaji.
   - **`📄 Soalan & Percubaan SPM`**: Latihan Kertas 1 (termasuk Mod Peperiksaan bermasa), Kertas 2, Kertas 3 dan pautan koleksi kertas percubaan negeri.

> 💡 **Lencana Kiraan Bersih:** Nombor lencana pada 6 tab kandungan bab hanya dipaparkan apabila bilangan item lebih daripada `0`.

---

### 2.4 Langkah 4 — Menyemak Kad Diagnostik PBD (`TP1–TP6`) & Klinik Asas

1. Klik butang **`📊 Diagnostik`** di bahagian atas ruang kerja atau widget **`📊 Diagnostik PBD`** di bahagian bawah panel sisi kiri.
2. Pada **Kad Laporan Prestasi & Tahap Penguasaan PBD**, anda boleh melihat:
   - **Anggaran Tahap Penguasaan PBD keseluruhan (`TP1–TP6`)** dan anggaran gred SPM.
   - **3 Bab Paling Lemah** yang perlu diutamakan dahulu.
   - **Jadual Analisis Lengkap 13 Bab** (Nota dibaca, Amali selesai, Kuiz betul & lencana `TP1–TP6` setiap bab).
   - **Cadangan Intervensi Automatik:** Jika pencapaian keseluruhan atau mana-mana bab berada pada **`TP1–TP2 (0%–39%)`**, klik butang **`🆘 Buka Topik Klinik Asas Berkaitan`** untuk terus ke ruang pemulihan yang tepat.
3. Di dalam **`🆘 Klinik Asas`**:
   - **1. Lima Batu Asas & Kad Imbas (15 Kad):** Selak kad untuk menghafal konsep asas kimia dan tandakan **`✓ Saya Sudah Hafal`**.
   - **2. Bengkel Formula & Persamaan:** Bina formula kimia melalui kaedah silang dan berlatih menyeimbangkan persamaan kimia secara interaktif.
   - **3. Misi Lulus 15 Soalan:** Jawab 15 soalan asas berpetunjuk. Apabila semua 15 soalan dijawab (atau apabila anda klik **`☁️ Hantar Skor Klinik Asas`**), skor dan TP akan dihantar automatik ke awan.
   - **4. Pelan 7 Hari:** Senarai semak ulang kaji harian yang terarah.
4. Anda juga boleh menekan **`🖨 Cetak Kad Laporan`** untuk mencetak/simpan PDF kad prestasi bagi semakan guru atau ibu bapa.

---

### 2.5 Langkah 5 — Penyegerakan Rekod Automatik & Mod Luar Talian

- Setiap kali anda **menamatkan Kuiz Latihan**, **menamatkan Klinik Asas**, atau **menanda mana-mana daripada 46 Amali Wajib sebagai selesai**, portal menghantar rekod PBD anda secara automatik ke Google Sheets Panitia dan memaparkan notifikasi **`☁️ Rekod PBD disegerakkan ke awan`**.
- **Jika internet makmal terputus buat sementara waktu:**
  - Rekod tidak akan hilang! Ia disimpan dalam **giliran luar talian (`localStorage`)** dengan notifikasi **`📥 Luar talian — rekod PBD disimpan dalam giliran penyegerakan`**.
  - Sebaik sahaja sambungan internet pulih, semua rekod dalam giliran akan dihantar secara automatik.

---

## 👩‍🏫 3. Panduan Lengkap Untuk Guru (Dari PdP Kelas Hingga Pelaporan PBD & `idMe`)

### 3.1 Langkah 1 — Menggunakan Mod Projektor LCD di Hadapan Kelas

1. Sebelum memulakan PdP di makmal atau bilik darjah menggunakan projektor LCD, klik butang **`📽️ Mod Projektor`** di bar pengepala atas.
2. Portal akan melaraskan paparan secara serentak:
   - Menukar tema kepada **Kertas Makmal** (latar belakang kertas cerah kontras tinggi, teks gelap pekat yang jelas dari barisan belakang).
   - Membesarkan saiz tulisan kepada **`A+`**.
   - Meruntuhkan panel sisi kiri supaya nota, rajah SVG dan kanvas **Simulasi 3D** mendapat ruang maksimum.
3. Guru boleh menukar bahasa **`BM | EN | DLP`** secara langsung ketika mengajar kelas DLP/bukan DLP tanpa menutup simulasi 3D yang sedang dijalankan.
4. Setelah selesai mengajar, klik semula **`📽️ Mod Projektor`** untuk kembali ke tetapan asal (tema gelap/terang, saiz fon dan bar sisi sebelumnya).

---

### 3.2 Langkah 2 — Log Masuk Mod Guru (CMS) & Pintasan Skema

1. Klik butang **`⚙ Mod Guru`** di penjuru kanan atas bar pengepala.
2. Masukkan **kata laluan guru** pada modal pengesahan dan tekan **Enter** atau klik **`Masuk Mod Guru`**.
3. Setelah Mod Guru dibuka:
   - Guru dibawa ke **Panel Pengurusan Guru (CMS)** yang mempunyai 9 tab pengurusan lengkap.
   - Apabila guru kembali ke paparan pelajar (`← Paparan Pelajar`), butang pintasan **`📋 Lihat Skema`** akan muncul secara automatik pada setiap kad **Kuiz Latihan** dan **Amali Wajib** untuk semakan skema pemarkahan satu klik semasa perbincangan kelas.

---

### 3.3 Langkah 3 — Mengurus Bahan PdP & Menyunting Nota DSKP/SP

Dalam **Panel Pengurusan Guru**, guru boleh mengurus kandungan tanpa menyunting sebarang kod:

| Tab Mod Guru | Kegunaan Guru |
| :--- | :--- |
| **`1. Nota Bab`** | Tambah atau padam nota subtopik baharu (menyokong format `BM§§EN` untuk dwibahasa). |
| **`📘 DSKP & Nota SP`** | Pilih mana-mana daripada 13 bab untuk menulis **Nota / Catatan SP Guru** (contoh: fokus Kertas 2/3 atau tarikh pelaksanaan) dan menambah **SP Tambahan / Fokus Panitia**. Semua catatan terus terpapar pada bar DSKP bab murid. |
| **`2. Amali Wajib`** | Tambah aktiviti makmal/eksperimen tambahan atau urus senarai 46 Amali Wajib. |
| **`3. Simulasi & Embed`** | Tambah pautan embed simulasi HTML5 / PhET Colorado baharu mengikut bab. |
| **`4. Bank Soalan Kuiz`** | Tambah soalan objektif (A–D) berserta penjelasan jawapan atau padam soalan sedia ada. |
| **`5. Modul Muat Turun`** | Muat naik pautan Google Drive / PDF lembaran kerja dan modul ulang kaji mengikut bab. |
| **`6. Percubaan SPM`** | Tambah pautan Kertas Soalan & Skema Pemarkahan set percubaan SPM terkini. |
| **`7. Tema, Antara Muka & Sandaran`** | Eksport **Fail Eviden Panitia (CSV & PDF)**, sunting **URL Google Apps Script** & senarai kelas pukal, ubah tajuk/tema portal, dan eksport/import sandaran `.json`. |
| **`8. Pemantauan PBD Murid`** | Pantau pencapaian **TP1–TP6** murid secara langsung daripada Google Sheets, urus senarai kelas, muat turun CSV dan cetak **Pelaporan PBD Kelas (idMe)**. |

---

### 3.4 Langkah 4 — Menetapkan Kelas & Berkongsi Pautan Murid (`?school=WEE1015`)

1. Buka tab **`8. Pemantauan PBD Murid`** dalam Mod Guru.
2. Secara lalai, **Kod Sekolah** telah ditetapkan kepada **`WEE1015`** (**`SMK Mutiara, W.P. Labuan`**) berserta senarai kelas rasmi Tingkatan 4 (`4 AL-BUKHARI`, `4 AL-GHAZALI`, `4 AL-KHAWARIZMI`, `4 AS-SYAFIE`, `4 IBNU SINA`, `4 HEBAT`) dan Tingkatan 5 (`5 AL-BUKHARI`, `5 AL-GHAZALI`, `5 AL-KHAWARIZMI`, `5 AS-SYAFIE`, `5 IBNU SINA`).
3. **Untuk menambah atau mengubah senarai kelas:**
   - Klik panel **`✏️ Urus & Tambah Kelas Guru`** di dalam Tab 8.
   - Pilih **Tingkatan 4** atau **Tingkatan 5**, taip nama kelas baharu (contoh: `4 MUTIARA`), dan tekan **Enter** atau klik **`+ Tambah Kelas`**.
   - Untuk memadam kelas yang tidak digunakan, klik ikon **`✕`** pada cip kelas berkenaan.
   - *Alternatif suntingan pukal:* Di **Tab 7**, guru juga boleh menyunting keseluruhan senarai kelas T4 & T5 dipisahkan koma dan klik **`💾 Simpan Tetapan Sekolah & Awan`**.
4. **Berkongsi pautan kepada murid:**
   - Klik **`🔗 Salin Pautan (?school=WEE1015)`** di penjuru atas Tab 8 dan tampalkan ke dalam grup WhatsApp, Telegram atau Google Classroom kelas. Apabila murid membuka pautan tersebut, Kod Sekolah `WEE1015` terus terkunci automatik dan murid hanya perlu memilih kelas serta menaip nama.

---

### 3.5 Langkah 5 — Memantau PBD Murid Secara Langsung (Tab 8)

1. Di dalam tab **`8. Pemantauan PBD Murid`**:
   - **Kod Sekolah:** Pastikan kod sekolah ialah **`WEE1015`** (atau taip kod sekolah lain — input `WEE@1015` / `wee1015` akan diseragamkan kepada `WEE1015`).
   - **Penapis Kelas:** Pilih **`Semua Kelas`** atau pilih satu kelas khusus daripada dropdown (bagi sekolah tanpa senarai kelas tersimpan, taip nama kelas pada kotak penapis).
   - **Penapis Kategori TP:** Tapis semua murid atau fokus hanya kepada **`TP1–TP2 (Pemulihan)`**, **`TP3–TP4 (Pengukuhan)`**, atau **`TP5–TP6 (Pengayaan)`**.
2. Klik butang **`🔄 Muat Data PBD`**.
   - Portal akan melaksanakan panggilan HTTP `GET` ke Google Apps Script Web App (`?kodSekolah=WEE1015&kelas=...`) dan memuatkan semua rekod terkini murid daripada Google Sheets.
3. Semak paparan analisis di bawah panel penapis:
   - **3 Kad Statistik Ringkasan TP:** Memaparkan bilangan dan peratus murid mengikut kategori **`TP1–TP2`**, **`TP3–TP4`**, dan **`TP5–TP6`**.
   - **Jadual Rekod Murid:** Memaparkan **Nama Murid**, **Kelas**, **Bab / Aktiviti Terkini**, **Skor (%)**, **Bilangan Amali (`x/46`)**, dan **Lencana Tahap Penguasaan berwarna** (merah bagi `TP1–TP2`, kuning/jingga bagi `TP3–TP4`, hijau bagi `TP5–TP6`).

---

### 3.6 Langkah 6 — Mencetak Pelaporan PBD Kelas (`idMe`) & Fail Eviden Panitia

Portal menyediakan **dua jenis pelaporan rasmi** untuk memudahkan pengisian **idMe** dan dokumentasi **Fail Panitia Kimia / SKPM Kualiti@Sekolah**:

#### A. Pelaporan PBD Murid Mengikut Kelas (untuk Pengisian `idMe`) — *Tab 8*
1. Tapis **Kod Sekolah** dan **Kelas** yang dikehendaki, kemudian klik **`🔄 Muat Data PBD`**.
2. Pilih format eksport yang diperlukan:
   - **`📊 Muat Turun Rekod PBD (CSV)`**: Muat turun fail `.csv` (UTF-8 BOM, terus kemas dibuka dalam Microsoft Excel / Google Sheets) mengandungi ringkasan TP1–TP6 serta senarai lengkap murid, skor dan bilangan amali.
   - **`🖨️ Cetak Pelaporan PBD Kelas`**: Membuka halaman cetakan A4 rasmi berlogo sekolah dengan ringkasan peratus TP1–TP6, jadual penuh murid sedia untuk rujukan pengisian **idMe**, serta ruangan tandatangan **Guru Mata Pelajaran** dan **Ketua Panitia / GKMP Sains**. Klik **`🖨️ Cetak / Simpan PDF`** untuk mencetak atau menyimpan sebagai PDF.

#### B. Ringkasan Fail Eviden Panitia Kimia (46 Amali & 13 Bab) — *Tab 7*
1. Buka tab **`7. Tema, Antara Muka & Sandaran`**.
2. Pada kad **`📂 Laporan Eviden Panitia Kimia`**:
   - **`📊 Muat Turun Laporan Kemajuan (CSV)`**: Menjana fail Excel mengandungi Bahagian 1 (status muat naik bahan, penjajaran SK/SP DSKP & TP1–TP6 kesemua 13 bab) dan Bahagian 2 (rekod pelaksanaan & tahap risiko KPM kesemua 46 Amali Wajib).
   - **`🖨️ Cetak Ringkasan Fail Panitia (PDF / Print View)`**: Membuka laporan rasmi A4 berlogo **SMK Mutiara, W.P. Labuan (`WEE1015`)** lengkap dengan KPI keseluruhan, jadual liputan 13 bab, senarai semak 46 Amali Wajib dan ruangan pengesahan **Ketua Panitia Kimia** serta **Pengetua / GKMP Sains & Matematik**.

---

### 3.7 Langkah 7 — Tetapan Sekolah Lain, Profil Sekolah, Kod QR, Templat `Code.gs` & Pakej PLC

Portal kini menyokong kegunaan **multi-sekolah secara *plug-and-play*** untuk mana-mana guru Kimia di seluruh Malaysia:

- **Laluan Pantas Guru Sekolah Lain:**
  - Pada modal pertama (atau melalui butang **`⚙ Mod Guru`**), pilih **`🏫 Sediakan Sekolah Saya`** untuk mencipta **Kod Sekolah + PIN Sekolah** sendiri, atau pilih **`📋 Mod PdP Sahaja`** untuk membuka **Skema Jawapan (`📋 Lihat Skema`)** dan **Mod Projektor** tanpa menyentuh data murid.
- **Profil Sekolah Dinamik & Cetakan Berlogo Sekolah Sendiri (Tab 7):**
  - Tetapkan **Kod Sekolah**, **Nama Rasmi Sekolah**, **PPD/Negeri**, **Nama Guru/Ketua Panitia/Pengetua**, dan **muat naik Lencana Sekolah (PNG/JPG)**. Semua cetakan **Fail Eviden Panitia (CSV & PDF)** dan **Pelaporan PBD Kelas (`idMe`)** akan terus menggunakan identiti dan lencana sekolah anda.
- **Pemasangan Google Sheets Sekolah Sendiri dalam 3 Minit (Tab 7):**
  - Klik **`📋 Templat & Panduan Code.gs (3 Minit)`** (fail sumber juga tersedia di [`google-apps-script/Code.gs`](google-apps-script/Code.gs)) untuk menyalin atau memuat turun skrip Web App v2.0.
  - Tampal URL `/exec` sekolah anda, klik **`🔌 Uji Sambungan`**, dan klik **`☁️ Terbitkan Konfigurasi Sekolah ke Awan`** supaya senarai kelas T4/T5, nama rasmi sekolah dan nota SP guru dimuat secara automatik ke peranti murid.
- **Penjana Pautan Pintar & Kod QR Murid (Tab 7, Tab 8 & Kad Bab):**
  - Klik **`📱 Pautan Pintar & Kod QR`** untuk menjana pautan tersuai (`?school=XEE1234&name=...&kelas=4+SAINS+1&lang=dlp&gasId=...&bab=T4-B6&tab=amali`), memuat turun **QR (PNG)**, memaparkan **QR Skrin Penuh LCD**, atau berkongsi terus ke **WhatsApp** dan **Google Classroom / DELIMa**.
- **Pemantauan PBD Tanpa Timpa Rekod & Keserasian `idMe` (Tab 8):**
  - Rekod murid disimpan mengikut aktiviti/bab (tidak menimpa skor terdahulu) dengan 3 paparan: **Ringkasan Murid `idMe` (TP1–TP6 tunggal)**, **Matriks Murid × 13 Bab**, dan **Log Semua Aktiviti** lengkap dengan carian nama, tapisan bab dan isihan.
- **Perkongsian Bahan Panitia / PLC vs Sandaran Penuh (Tab 7):**
  - Gunakan **`📦 Eksport / Import Pakej Guru (.json)`** untuk berkongsi Nota, Catatan DSKP, Kuiz, Modul dan Senarai Kelas sesama guru panitia/daerah **tanpa membawa atau menimpa rekod murid**.
  - Gunakan **`⬇ Eksport / Import Penuh (.json)`** untuk sandaran keseluruhan peranti.

---

## 📊 4. Skala Pemetaan PBD (`TP1–TP6`) & Spesifikasi Integrasi Google Sheets

### Skala Tahap Penguasaan PBD KSSM Kimia

| Julat Skor (%) | Tahap Penguasaan (TP) | Kategori & Tindakan Intervensi Automatik |
| :---: | :---: | :--- |
| **`0% – 39%`** | **TP1 – TP2** | **Pemulihan / Klinik Asas** — Pautan terus automatik ke topik **Klinik Asas**, kad imbas & Misi Lulus 15 soalan. |
| **`40% – 69%`** | **TP3 – TP4** | **Pengukuhan & Aplikasi** — Latihan pengiraan, persamaan kimia & penyempurnaan simulasi 46 Amali Wajib 3D. |
| **`70% – 100%`** | **TP5 – TP6** | **Pengayaan & KBAT** — Fokus soalan KBAT Kertas 2/3 SPM dan semakan 24 Perangkap Skema Pemeriksa. |

### Spesifikasi Penghantaran `POST` & Pengambilan `GET` (Google Apps Script)

- **Endpoint Lalai Rasmi:**  
  `https://script.google.com/macros/s/AKfycbw4DY9PEPlhhbRrnn3kR9KUKTtAithAKZI0cLaJCOR71RIvA5XNbO0xmRAlExYTog3d/exec`
- **Penghantaran Automatik (`POST`):** Menggunakan `Content-Type: text/plain;charset=utf-8` (mengelakkan ralat CORS *preflight* pada Google Apps Script) dengan struktur JSON:
  ```json
  {
    "kodSekolah": "WEE1015",
    "namaSekolah": "SMK Mutiara, W.P. Labuan",
    "kelas": "4 AL-BUKHARI",
    "namaMurid": "ALI BIN ABU",
    "idAktiviti": "KUIZ_T4-B2",
    "jenisAktiviti": "Kuiz Latihan",
    "tajukBab": "T4 Bab 2.0 — Jirim dan Struktur Atom",
    "skorPeratus": 85,
    "tahapPenguasaan": "TP5 - TP6",
    "bilAmaliSelesai": 12,
    "bilKlinikSelesai": 14
  }
  ```
- **Pengambilan Data Guru (`GET`):**  
  `[URL_WEB_APP]?kodSekolah=WEE1015&kelas=4%20AL-BUKHARI`  
  *(Semua kod sekolah dinormalisasi melalui `normalisasiKodSekolah(kod)` sebelum dihantar.)*

---

## ❓ 5. Soalan Lazim & Penyelesaian Masalah (FAQ)

| Situasi / Masalah | Penyelesaian |
| :--- | :--- |
| **Murid tersilap taip kod sekolah seperti `WEE@1015` atau `wee 1015`** | Tidak perlu risau — sistem menyeragamkan kod secara automatik kepada **`WEE1015`** pada Profil Pelajar, pautan `?school=`, penghantaran `POST` dan penapisan `GET`. |
| **Tetingkap cetakan PDF tidak terbuka apabila klik butang Cetak** | Benarkan *Pop-up* bagi laman ini pada bar alamat pelayar (ikon tetingkap disekat di hujung kanan bar alamat Chrome/Edge), kemudian klik semula butang cetak. |
| **Internet makmal terputus ketika murid menjawab kuiz / menanda amali** | Rekod disimpan dalam giliran luar talian (`localStorage`). Apabila internet pulih, klik **`☁️ Segerak Giliran`** (atau muat semula portal ketika dalam talian) untuk menghantar rekod yang tertangguh. |
| **Komputer makmal dikongsi oleh beberapa orang murid berlainan kelas** | Setiap murid baharu perlu klik lencana profil **`👤 NAMA • KELAS (WEE1015) ⇄`** di bar atas untuk menukar nama dan kelas sebelum memulakan aktiviti. |
| **Kemaskini terbaharu belum kelihatan pada pelayar** | Lakukan muat semula paksa (*Hard Refresh*) dengan menekan **`Ctrl + F5`** (Windows) atau **`Cmd + Shift + R`** (Mac). |
| **Ingin menggunakan portal bagi sekolah lain selain SMK Mutiara** | Masukkan kod sekolah baharu di Profil Pelajar atau Tab 8, tambah senarai kelas sekolah tersebut melalui **`✏️ Urus & Tambah Kelas Guru`**, dan (jika mahu Google Sheets berasingan) tukar URL Web App di **Tab 7**. |

---

## 📂 6. Struktur Folder, Pemasangan Tempatan & Penerbitan GitHub Pages

### Struktur Folder Projek

```text
kimia-spm-web/
├── index.html                  # Halaman utama portal (sedia dimuat naik)
├── styles.css                  # Sistem reka bentuk HUD, Mod Projektor, Bahasa, DSKP, PBD & Responsif
├── bilingual.js                # Enjin togol bahasa pintar (BM | EN | DLP)
├── qr-svg.js                   # Penjana Kod QR SVG/PNG luar talian (ISO/IEC 18004)
├── curriculum-kssm.js          # DSKP 13 Bab, Keselamatan 46 Amali KPM, PBD TP1–TP6, Profil Multi-Sekolah & Laporan Panitia/idMe
├── google-apps-script/
│   └── Code.gs                 # Templat Web App Google Apps Script v2.0 (Rekod PBD + Konfigurasi Awan + PIN Sekolah)
├── app.js                      # Pengawal aplikasi utama (Profil, Auto-Sync GAS, Offline Queue, Carian & Mod Guru)
├── data.js                     # Data silibus 13 Bab, 46 Amali Wajib & senarai simulasi
├── simulations.js              # Peta integrasi 46/46 Amali ke 42 modul 3D & simulasi terbina
├── notes-t4.js                 # Nota lengkap Tingkatan 4 (Bab 1–8)
├── notes-t5.js                 # Nota lengkap Tingkatan 5 (Bab 1–5)
├── diagrams.js                 # Rajah visual SVG kimia interaktif
├── clinic-basic.js             # Modul Klinik Asas, Kad Imbas, Bengkel Persamaan & Misi Lulus 15 Soalan
├── quizzes-bank.js             # Bank soalan kuiz latihan
├── spm-bank.js                 # Bank soalan SPM Kertas 1, 2 & 3
├── spm-pro.js                  # Enjin diagnostik PBD (TP1–TP6), Jadual Berkala & 24 Perangkap Skema
├── chemquest/                  # 13 fail soalan latihan ChemQuest mengikut bab
├── assets/                     # Aset sokongan portal
└── src/
    └── components/
        └── 3d-lab/
            ├── vendor/         # three.min.js & OrbitControls.js (dimuatkan secara tempatan)
            ├── ApparatusLibrary.js  # Pustaka 49 fungsi radas 3D, label 512px & tangan makmal 3D
            └── *Lab3D.js       # 42 fail simulasi eksperimen makmal 3D KSSM T4 & T5
```

### Cara Menjalankan Secara Tempatan
Projek ini adalah **100% HTML/CSS/JavaScript statik** (tiada langkah *build* dan tiada `npm install`):
1. Klon atau muat turun repositori:
   ```bash
   git clone https://github.com/foofieado/ChemLab.git
   cd ChemLab
   ```
2. Buka fail `index.html` terus menggunakan **Google Chrome**, **Microsoft Edge**, **Firefox** atau **Safari** (atau jalankan melalui sambungan **Live Server** VS Code).

### Cara Muat Naik ke GitHub Pages
1. Muat naik semua fail dalam folder projek ke repositori GitHub anda (`branch: main`).
2. Buka **Settings → Pages** pada repositori GitHub.
3. Di bawah **Build and deployment → Source**, pilih **Deploy from a branch** → branch **`main`** → folder **`/ (root)`** → klik **Save**.
4. Tunggu 1–2 minit dan capai portal di **https://foofieado.github.io/ChemLab/** (atau pautan pantas murid **https://foofieado.github.io/ChemLab/?school=WEE1015**).

---

## 📄 Kredit & Kegunaan Pendidikan

Dibangunkan untuk kegunaan pendidikan **Panitia Kimia, SMK Mutiara, Wilayah Persekutuan Labuan (`WEE1015`)** bagi menyokong pengajaran, pembelajaran, pentaksiran PBD (`idMe`) dan pengurusan fail panitia **Kimia KSSM Tingkatan 4 & 5 (SPM 4541)**.
