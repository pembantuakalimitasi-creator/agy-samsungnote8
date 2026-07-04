# AgyDroid Note 8 - Antigravity CLI Installer & Troubleshooting Portal

Aplikasi web interaktif berbasis HTML, CSS, dan Javascript yang dirancang sebagai panduan lengkap untuk melakukan instalasi **Antigravity CLI** di perangkat **Samsung Galaxy Note 8** (ARM64) dengan Android 9 (Stock ROM) maupun Custom ROM Android 10-13.

Aplikasi ini menyajikan solusi untuk memecahkan masalah (*troubleshooting*) limitasi memori virtual **39-bit** pada kernel Samsung Note 8 yang menyebabkan crash default pada allocator memori **TCMalloc** bawaan Google Antigravity.

---

## 🚀 Fitur Utama
- **Profil Perangkat (Device Profiling):** Informasi spesifikasi teknis Note 8 (Exynos 8895/Snapdragon 835) beserta penjelasan akar penyebab crash `MmapAligned() failed`.
- **Panduan Instalasi Native (Patched):** Langkah demi langkah memasang Antigravity CLI secara langsung di Termux menggunakan patch memori 39-bit komunitas (Direkomendasikan & Ringan).
- **Panduan Instalasi Ubuntu PRoot (Alternatif):** Langkah-langkah menjalankan lingkungan virtual distro Linux Ubuntu di Termux sebagai alternatif.
- **Pusat Troubleshooting Interaktif:** Panel akordeon berisi daftar kode error (seperti `TCMalloc crash`, `proot warning: signal 11`, `faccessat2: Function not implemented`, dan `Samsung background task killed`) lengkap dengan solusi perintahnya.
- **Generator Skrip Otomatis:** Alat pembuat perintah sekali salin yang menyesuaikan versi Android dan metode instalasi Anda.

---

## 🛠️ Cara Menjalankan Aplikasi Secara Lokal
Aplikasi ini menggunakan Python HTTP server sederhana untuk berjalan di localhost port `8080`.

1. Pastikan Anda telah memasang Python di Termux:
   ```bash
   pkg install python -y
   ```
2. Jalankan skrip peluncur:
   ```bash
   chmod +x start_app.sh
   ./start_app.sh
   ```
3. Buka peramban (browser) di HP Anda dan akses alamat:
   👉 **[http://localhost:8080](http://localhost:8080)**

---

## 📁 Struktur Berkas Proyek
- `index.html` - Struktur utama halaman dan konten teks panduan.
- `styles.css` - Desain bergaya neon-cyberpunk & glassmorphism.
- `app.js` - Logika pemindahan tab, akordeon, copy-to-clipboard, dan generator skrip.
- `start_app.sh` - Skrip peluncur server lokal.
- `banner.png` - Aset visual dasbor terminal futuristik pada layar Samsung Note 8.

---

*Aplikasi ini dikembangkan untuk memfasilitasi pengguna Termux dan komunitas pengembang Antigravity CLI.*
