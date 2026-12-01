# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Terbukti dari kode, bukan hasil tanya: HTML/CSS/JS statis, tanpa framework, tanpa build step (halaman dibuka langsung atau lewat static server). Jawaban pengguna untuk pertanyaan batasan bukan daftar pilihan melainkan teks bebas "sebagusnya", jadi tidak ada batasan lain yang tercatat sebagai fakta. Konsekuensi kerja: hindari permintaan jaringan pihak ketiga saat runtime (font/ikon lokal), karena aset eksternal tidak pernah dikonfirmasi boleh.

## Users

Calon pelanggan warnet yang belum pernah datang: membuka situs di ponsel, sering saat sedang di luar rumah atau malam hari, sambil memutuskan warnet mana yang layak didatangi. Pekerjaannya: tahu harga per jam dan beda kelas PC, tahu apa yang didapat, lalu memesan atau langsung datang.

## Product Purpose

Warnet 100T menyewakan PC per jam dalam dua kelas (Reguler dan VIP). Situs ini memperlihatkan fasilitas, tarif, dan ketersediaan, lalu menyalurkan calon pelanggan ke pemesanan/member. Sukses = pengunjung paham harga dan cara datang dalam hitungan detik, lalu menghubungi operator atau mengisi pendaftaran.

## Positioning

Mekanisme yang terlihat di produk: dua kelas perangkat dengan tarif per jam di satu lokasi, ditambah pendaftaran member daring tanpa akun dan tanpa server (data tersimpan di perangkat pengunjung, diakhiri percakapan WhatsApp dengan operator).

## Operating Context

Pengunjung memakai ponsel dengan koneksi seadanya; operator warnet melayani di meja depan dan lewat WhatsApp; situs statis, tanpa backend, tanpa basis data, tanpa analitik. Turnamen/rombongan masuk lewat percakapan, bukan lewat sistem.

## Capabilities and Constraints

Terkonfirmasi ada di kode atau diminta pengguna: kalkulator biaya dari daftar paket; formulir pendaftaran dengan validasi yang mengirim datanya ke email operator lewat Web3Forms (`https://api.web3forms.com/submit`, access key diisi di `script.js`); galeri foto dan pemutar video; halaman `mapping.html` berisi bagan susunan halaman; favicon `favicon.svg`. Tidak ada penyimpanan di browser dan tidak ada pengiriman lewat WhatsApp — data pendaftaran hanya lewat email. Seluruh isi utama berada di satu halaman (`index.html`): hero penuh layar, lalu bagian tarif, kalkulator, fasilitas, pendaftaran, dan kontak yang dicapai dengan menggulir atau menekan tautan di menu (tautan "Pilih" pada tabel tarif mengisi formulir lalu menggulir ke bagian pendaftaran). Harga paket adalah harga total durasinya per PC (3 jam Rp12.000 berarti Rp12.000 per PC, bukan tarif per jam dikali jam) dan tidak ada pajak atau biaya tambahan di kalkulator maupun formulir; satu-satunya pengurang adalah diskon member 10% dan diskon ramai 5% di atas Rp100.000. Tidak ada: pembayaran, akun, ketersediaan PC yang benar-benar real-time (angka sisa PC adalah simulasi), CMS. Atas permintaan pengguna (1 Desember 2026) antarmuka dibuat datar dan sederhana — tanpa font kustom, animasi, mode gelap, atau efek visual — supaya terbaca seperti pekerjaan HTML/CSS/JS dasar, dan permintaan itu menggantikan arah visual sebelumnya.

## Brand Commitments

Nama "Warnet 100T" dan aset milik proyek: `scr/img/war2.jpg`, `scr/img/warnet-r-1.jpg`, `scr/img/bisnis-warnet.jpg`, `scr/videos/warnet.mp4`. Tidak ada komitmen visual yang mengikat: tampilan sebelumnya dibuat di sesi kerja ini, dan atas permintaan pengguna diganti dengan tampilan dasar.

## Evidence on Hand

Nyata dan boleh dipakai: tiga foto ruang dan satu video suasana. **Tidak ada** bukti untuk: harga, alamat, nomor telepon, tahun berdiri, jumlah pelanggan, penilaian/rating, testimoni, atau jumlah PC. Pengguna mengonfirmasi seluruh data angka dan kontak di situs adalah placeholder ("semua placeholder"), jadi tidak boleh ditampilkan sebagai fakta.

## Product Principles

1. Harga dan cara datang harus terbaca di ponsel dalam beberapa detik, tanpa menggulir jauh.
2. Angka, alamat, dan kontak masih placeholder di sumber. Atas permintaan pengguna (29 November 2026) label "contoh" dihapus dari antarmuka: ganti angka dan kontak sebelum dipakai publik, dan jangan menambah klaim baru (rating, jumlah pelanggan, tahun berdiri).
3. Satu berkas statis, tanpa dependensi runtime eksternal; semua interaksi bekerja tanpa server.
4. Setiap alur berakhir pada tindakan nyata: telepon, WhatsApp, atau datang ke kasir.
5. Perangkat dan ruang adalah bukti jualannya; foto ruang sungguhan lebih penting daripada ornamen.

## Accessibility & Inclusion

Tidak ada kebutuhan khusus yang dinyatakan pengguna. Lantai yang tetap berlaku: kontras teks ≥4,5:1, fokus keyboard terlihat, label form eksplisit, hormati `prefers-reduced-motion`.
