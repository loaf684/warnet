---
name: Warnet 100T
description: Situs warnet sederhana — HTML, CSS, dan JavaScript dasar tanpa framework.
colors:
  teks: "#222222"
  halaman: "#f5f7fa"
  permukaan: "#ffffff"
  kepala-tabel: "#eef2f7"
  garis: "#dddddd"
  aksen: "#2563eb"
  aksen-teks: "#ffffff"
  galat: "#b00020"
typography:
  judul:
    fontFamily: "system-ui, -apple-system, Segoe UI, Arial, sans-serif"
    fontSize: "1.8rem"
    fontWeight: 700
    lineHeight: 1.2
  subjudul:
    fontFamily: "system-ui, -apple-system, Segoe UI, Arial, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.3
  isi:
    fontFamily: "system-ui, -apple-system, Segoe UI, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  kecil: "4px"
spacing:
  rapat: "8px"
  sedang: "16px"
  lebar: "24px"
components:
  tombol:
    backgroundColor: "{colors.aksen}"
    textColor: "{colors.aksen-teks}"
    rounded: "{rounded.kecil}"
    padding: "8px 14px"
  tombol-polos:
    backgroundColor: "{colors.latar}"
    textColor: "{colors.aksen}"
    rounded: "{rounded.kecil}"
    padding: "8px 14px"
  kolom-isian:
    backgroundColor: "{colors.latar}"
    textColor: "{colors.teks}"
    rounded: "{rounded.kecil}"
    padding: "8px"
  tabel:
    backgroundColor: "{colors.latar}"
    textColor: "{colors.teks}"
    rounded: "0"
    padding: "8px 10px"
---

# Design System: Warnet 100T

## Overview

**Creative North Star: "Tugas Kuliah yang Rapi"**

Situs ini sengaja dibuat seperti pekerjaan mata kuliah HTML/CSS/JavaScript: satu berkas CSS datar, tata letak satu kolom dengan lebar maksimum 960px, warna dasar hitam-putih dengan satu warna aksen biru, tanpa font kustom, tanpa animasi, dan tanpa efek (tanpa gradien, bayangan, atau sudut dekoratif). Tujuan permintaan pengguna: terlihat sederhana dan mudah dibaca, bukan seperti hasil template atau alat desain.

**Key Characteristics:**
- Satu warna aksen (#2563eb) dipakai untuk tombol, tautan, dan garis tabel.
- Semua jarak memakai angka bulat (8/16/24px); tidak ada nilai clamp atau variabel rumit.
- Isi halaman dibagi dengan garis 1px `#eeeeee` antar bagian.
- Tidak ada JavaScript untuk tampilan; JS hanya untuk formulir pendaftaran dan tautan "Pilih" pada tabel tarif.

## Colors

Halaman biru-abu sangat muda dengan bidang putih dan satu aksen biru; tidak ada warna dekoratif.

### Primary
- **Biru Aksen** (#2563eb): tombol, tautan, dan garis fokus. Tidak dipakai sebagai latar besar.

### Neutral
- **Teks** (#222222): semua tulisan.
- **Halaman** (#f5f7fa): latar seluruh halaman.
- **Permukaan** (#ffffff): tabel, kolom isian, kotak hasil, serta kepala dan kaki halaman.
- **Kepala Tabel** (#eef2f7): baris judul tabel.
- **Garis** (#dddddd): bingkai tabel, kolom isian, dan kotak hasil.
- **Galat** (#b00020): pesan kesalahan pada formulir.

## Typography

**Font:** susunan bawaan sistem (`system-ui`, `Segoe UI`, `Arial`, sans-serif).

**Karakter:** teks biasa tanpa hiasan; ukuran judul 1.8rem, subjudul 1.3rem, isi 16px. Tidak ada font yang diunduh.

### Hierarchy
- **Judul** (700, 1.8rem): judul halaman di bagian atas.
- **Subjudul** (700, 1.3rem): judul tiap bagian.
- **Sub-subjudul** (700, 1.05rem): judul di dalam kolom.
- **Isi** (400, 16px): paragraf, tabel, dan label.
- **Keterangan** (400, 0.85rem, #666666): catatan kecil di bawah gambar atau tabel.

## Layout

Situs satu halaman (`index.html`) dengan kontainer `.wrap` selebar maksimum 960px dan padding 20px. Bagian pertama adalah `.hero` setinggi satu layar (`min-height: calc(100vh - 61px)`) yang memakai foto ruang sebagai **latar penuh** (`background-image` + `background-size: cover`, dengan lapisan hitam 60% agar teks terbaca); teks, tombol, dan daftar fakta berwarna putih dan dibatasi lebar 640px di sisi kiri. Setelah digulir, bagian berikutnya muncul berurutan (tarif, fasilitas, pendaftaran, kontak) dan masing-masing dipisahkan garis atas 1px. Tautan menu memakai `#tarif`, `#fasilitas`, `#daftar`, dan `#kontak`; `scroll-behavior: smooth` membuat perpindahannya bergulir. Halaman kedua, `mapping.html`, memuat bagan susunan halaman (`.bagan`, `.bagan-akar`, `.bagan-baris`, `.bagan-kolom`, `.kotak`) yang kotaknya bisa diklik; garis penghubung dibuat dari border 1px dan garis `::before`/`::after`, dan seluruh bagan menumpuk menjadi satu kolom di bawah 720px. Tata letak grid sederhana dipakai seperlunya: `.dua-kolom` (2fr 1fr) untuk formulir dan info samping, `.tiga-kolom` dan `.galeri` (tiga kolom sama lebar). Di bawah 720px tata letak menjadi satu kolom dan hero tetap setinggi satu layar. Ikon tab memakai `favicon.svg` (monitor biru-putih) yang dipasang di kedua halaman.

## Elevation & Depth

Tidak ada bayangan sama sekali. Pemisahan dibuat dengan garis 1px dan latar `#f8f8f8` pada kepala dan kaki halaman.

## Shapes

Sudut membulat 4px hanya pada tombol, kolom isian, gambar, dan kotak hasil. Semua bingkai 1px.

## Components

### Buttons
- **Style:** latar biru, teks putih, radius 4px, padding 8px 14px.
- **Polos:** latar putih, teks biru, bingkai biru (`.tombol.polos`).

### Tabel
- **Style:** lebar penuh, garis 1px, kepala tabel berlatar `#f2f2f2`, sel padding 8px 10px.
- **Angka:** kolom harga memakai `.angka` (rata kanan, tanpa pemotongan baris).

### Kolom Isian
- **Style:** lebar penuh, bingkai 1px `#cccccc`, radius 4px, padding 8px.
- **Galat:** `<span class="error">` di bawah isian, warna `#b00020`, tinggi tetap 1.1em.

### Kotak Hasil
- **Style:** bingkai 1px, radius 4px, latar `#fafafa`; daftar rincian dan baris total memakai flex dengan garis pemisah.

### Pesan Singkat
- **Style:** kotak tetap di kiri bawah, latar `#222222`, teks putih; muncul dengan kelas `.tampil` selama 3,5 detik.

## Do's and Don'ts

### Do:
- **Do** pakai satu warna aksen dan ukuran jarak bulat (8/16/24px).
- **Do** pakai `<table>` untuk tarif dan spesifikasi, dan `<ul>`/`<ol>` untuk daftar.
- **Do** simpan semua aturan tampilan di `style.css`; JS hanya untuk perilaku.
- **Do** beri `alt` pada gambar dan label eksplisit pada setiap isian.

### Don't:
- **Don't** menambah font kustom, animasi, transisi, atau `box-shadow`.
- **Don't** memakai gradien, `clip-path`, atau efek kilau.
- **Don't** menambah mode gelap atau pengalih tema.
- **Don't** membungkus segalanya dalam kartu-kartu bersarang; pakai bagian dan tabel biasa.
- **Don't** memperkenalkan CSS custom property, `color-mix`, atau nilai `clamp` untuk tampilan sederhana ini.
