# ⚗️ Mutiara ChemLab — Portal Pembelajaran & Makmal Maya 3D Kimia KSSM (SPM 4541)

> **Panitia Kimia • SMK Mutiara, Labuan**  
> Portal pembelajaran interaktif berasaskan web bagi **Kimia KSSM Tingkatan 4 & Tingkatan 5 (SPM 4541)** — merangkumi **Nota Visual & Peta Minda**, **46/46 Amali Wajib dengan 100% Simulasi Makmal 3D (Three.js)**, **Klinik Asas**, **Kad Laporan Diagnostik**, **Bank Soalan & Percubaan SPM**, serta **Mod Guru (CMS)**.

![Status](https://img.shields.io/badge/Amali%20Wajib-46%2F46%20(100%25%203D)-10b981?style=for-the-badge)
![KSSM](https://img.shields.io/badge/Silibus-Kimia%20KSSM%20T4%20%26%20T5-0284c7?style=for-the-badge)
![Three.js](https://img.shields.io/badge/Enjin%203D-Three.js%20Prosedural-06b6d4?style=for-the-badge)
![Responsif](https://img.shields.io/badge/Paparan-Laptop%20%7C%20Projektor%20%7C%20Telefon%20Pintar-f59e0b?style=for-the-badge)

🌐 **Pautan Portal Langsung (GitHub Pages):** https://foofieado.github.io/ChemLab/  
📦 **Repositori GitHub:** https://github.com/foofieado/ChemLab

---

## ✨ Ciri-Ciri Utama

### 🔬 1. 46/46 Amali Wajib KSSM — 100% Simulasi Makmal 3D Interaktif
- **42 modul simulasi makmal 3D prosedural** (`Three.js` + `OrbitControls`, sifar fail `.glb`/`.gltf` luaran — muat pantas & boleh dibuka terus secara luar talian).
- **Pustaka Radas Kongsi (`ApparatusLibrary.js`):** Kelalang kon, kelalang volumetrik, buret, pipet, bikar berlabel, silinder penyukat, tabung uji, tiub-U, kaki retort, penunu Bunsen, termometer (termasuk `0–360 °C`), ammeter, voltmeter, penimbang elektronik, cawan polistirena, botol pencuci, kertas litmus dua-zon beranimasi, kayu uji berbara/bernyala, dan **model tangan makmal 3D bersarung tangan biru** yang mengendalikan radas.
- **Mengikut Prosedur DSKP KSSM:** Lengkap dengan langkah demi langkah, penjejakan kemajuan masa nyata (`0/46`), tolok kemajuan bulat HUD, paparan **Grid / Senarai**, penapis pantas (**Semua / Selesai / Belum Selesai**), dan graf/jadual pemerhatian pasca-makmal.

### 📖 2. Nota Visual, Peta Minda & Bank Soalan SPM
- **13 Bab Lengkap (Tingkatan 4 Bab 1–8 & Tingkatan 5 Bab 1–5):** Nota berstruktur, persamaan kimia, tip skor SPM, dan rajah SVG interaktif.
- **Klinik Asas & Misi Lulus:** Latih tubi berfokus untuk pelajar pemulihan/asas kimia.
- **Bank Kuiz & ChemQuest (13 Set Bab):** Penilaian kendiri dengan penerangan jawapan serta-merta.
- **Soalan & Percubaan SPM + Lampiran Rasmi:** Kertas 1, 2 & 3 berserta Jadual Berkala, Jadual $E^\circ$, formula ion/garam, analisis kualitatif, dan 24 perangkap skema.
- **Kad Laporan Diagnostik:** Mengira penguasaan pelajar mengikut bab dan memaparkan kemajuan terus pada setiap tajuk bab.

### 🖥️ 3. Reka Bentuk HUD Saintifik Futuristik (Projektor, Laptop & Telefon Pintar)
- **Mod Gelap Futuristik (`#070D19`):** Tona obsidian gelap dengan aksen sian (`#00F0FF`) dan zamrud (`#10B981`), dioptimumkan tanpa kesan *blur* berat supaya lancar pada PC makmal spesifikasi rendah.
- **Mod Cerah Projektor (`#F8FAFC`):** Kontras tinggi teks `#0F172A` dengan sempadan kad tegas supaya mudah dibaca pelajar di barisan belakang kelas melalui projektor LCD.
- **Antara Muka Telefon Pintar (`< 768px`):** Jalur Bab mendatar boleh tatal, dok navigasi bawah mesra ibu jari (*thumb-zone*), sasaran sentuhan `≥ 44px`, dan penukar pratonton pantas **💻 Laptop / 📱 Telefon**.
- **Carian Pintar (`Ctrl + K`):** Satu kotak carian untuk mencari kod SP, tajuk amali, nota, simulasi, dan soalan serentak.

### 👩‍🏫 4. Mod Guru (CMS & Pintasan Skema)
- Panel pengurusan kandungan terbina untuk menambah/menyunting/mengeksport sandaran nota, amali, simulasi, soalan, dan pautan modul tanpa menyunting kod.
- **Pintasan `"📋 Lihat Skema"`:** Apabila Mod Guru diaktifkan, butang skema muncul terus pada setiap kad soalan dan amali untuk semakan pantas satu klik di hadapan kelas.

---

## 📂 Struktur Folder Projek

```text
kimia-spm-web/
├── index.html                  # Halaman utama portal (sedia dimuat naik)
├── styles.css                  # Sistem reka bentuk HUD Futuristik, Projektor & Telefon Pintar
├── app.js                      # Pengawal aplikasi utama (Pelajar, Diagnostik, Carian & Mod Guru)
├── data.js                     # Data silibus 13 Bab, 46 Amali Wajib & senarai simulasi
├── simulations.js              # Peta integrasi 46/46 Amali ke 42 modul 3D & simulasi terbina
├── notes-t4.js                 # Nota lengkap Tingkatan 4 (Bab 1–8)
├── notes-t5.js                 # Nota lengkap Tingkatan 5 (Bab 1–5)
├── diagrams.js                 # Rajah visual SVG kimia interaktif
├── clinic-basic.js             # Modul Klinik Asas & Misi Lulus
├── quizzes-bank.js             # Bank soalan kuiz latihan
├── spm-bank.js                 # Bank soalan SPM Kertas 1, 2 & 3
├── spm-pro.js                  # Enjin diagnostik & kad laporan prestasi
├── chemquest/                  # 13 fail soalan latihan ChemQuest mengikut bab
├── assets/                     # Aset sokongan portal
└── src/
    └── components/
        └── 3d-lab/
            ├── vendor/         # three.min.js & OrbitControls.js (dimuatkan secara tempatan)
            ├── ApparatusLibrary.js  # Pustaka 49 fungsi radas 3D, label 512px & tangan makmal 3D
            └── *Lab3D.js       # 42 fail simulasi eksperimen makmal 3D KSSM T4 & T5
```

---

## 🚀 Cara Menjalankan Secara Tempatan

Projek ini adalah **100% HTML/CSS/JavaScript statik** (tiada langkah *build*, tiada `npm install`, dan tiada pelayan pangkalan data diperlukan):

1. Muat turun atau klon repositori ini:
   ```bash
   git clone https://github.com/foofieado/ChemLab.git
   cd ChemLab
   ```
2. Buka fail `index.html` terus menggunakan pelayar moden (**Google Chrome**, **Microsoft Edge**, **Firefox**, atau **Safari**).
   - *Pilihan (pelayan tempatan):* Anda juga boleh menggunakan sambungan **Live Server** (VS Code) atau `python -m http.server 8080`.

---

## 🌐 Cara Muat Naik ke Website

### Pilihan 1: GitHub Pages (Percuma & Terus daripada Repositori)
1. Muat naik keseluruhan kandungan folder projek ini ke repositori GitHub anda.
2. Pergi ke **Settings** $\rightarrow$ **Pages** dalam repositori GitHub.
3. Di bawah **Build and deployment** $\rightarrow$ **Source**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, kemudian klik **Save**.
5. Tunggu 1–2 minit; portal anda boleh dicapai di **https://foofieado.github.io/ChemLab/**.

### Pilihan 2: Netlify (Seret & Lepas / Auto-Deploy GitHub)
1. Layari [Netlify Drop](https://app.netlify.com/drop) atau sambungkan terus ke repositori GitHub anda.
2. Seret keseluruhan folder `kimia-spm-web` (atau tetapkan *Publish directory* kepada `.` tanpa *build command*).
3. Portal anda sedia digunakan oleh pelajar di komputer makmal dan telefon pintar.

---

## 🛠️ Teknologi Digunakan

- **HTML5, CSS3 & Vanilla JavaScript (ES6+)** — ringan, pantas dan mudah diselenggara.
- **Three.js + OrbitControls** — enjin simulasi makmal kimia 3D prosedural (berjalan sepenuhnya di sisi pelayar).
- **LocalStorage API** — menyimpan kemajuan amali (`0/46`), skor kuiz, nota dibaca, tetapan tema, dan data Mod Guru secara automatik.

---

## 📄 Kredit & Kegunaan Pendidikan

Dibangunkan untuk kegunaan pendidikan **Panitia Kimia, SMK Mutiara, Labuan** bagi menyokong pengajaran dan pembelajaran **Kimia KSSM Tingkatan 4 & 5 (SPM 4541)**.
