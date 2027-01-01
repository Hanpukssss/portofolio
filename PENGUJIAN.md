# Pengujian portofolio

## Penyesuaian foto, pengantar dan animasi

Build lokal `index-C1M_zN9d.js` dan `index-BEFPYD74.css` lulus lint dan enam pengujian otomatis. Pengantar di kedua bahasa tidak menyebut Laravel atau Flutter.

Di Chrome, komposisi foto diuji pada 320 × 650, 390 × 844, 768 × 960, 1024 × 720, 1280 × 586 dan 1440 × 900. Pada 1280 × 586, foto dan kedua tombol terlihat tanpa menggulir. Seluruh 30 halaman menjalankan animasi masuk tanpa gulir horizontal pada lebar 320 px. Pengujian interaksi mencakup animasi saat menggulir, filter situs aktif, sorotan kartu dan pemulihan fokus. Mode pengurangan gerakan diperiksa di delapan URL yang mewakili seluruh tipe halaman.

## Versi multihalaman dua bahasa

Pratinjau lokal menggunakan build `index-9QKfinnW.js` dan `index-CgRXylAt.css`. Enam pengujian otomatis memeriksa metadata dan pasangan bahasa untuk 30 halaman, urutan profil sebelum proyek, tautan langsung dari beranda, galeri dan detail proyek, kategori, CV dan 404. Semua lulus. Keempat tujuan eksternal merespons HTTP 200.

Di Chrome, kedua beranda diperiksa pada lebar 320, 390, 768, 1024 dan 1440 px. Foto tampil utuh di dalam bingkai pada semua lebar. Semua 30 URL dapat dimuat langsung dengan bahasa dan judul yang sesuai, tanpa gulir horizontal pada 320 px. Pengalih bahasa mempertahankan filter situs aktif dan halaman detail yang dipilih. Tombol kembali memulihkan fokus kartu. Keempat situs terbuka di tab baru dari kedua beranda. URL proyek yang tidak dikenal memberi status 404.

## Arsip pemeriksaan PRD v1.1 sebelum perubahan dua bahasa

Hasil pengujian perangkat dan Lighthouse berikut berlaku untuk desain sebelumnya.

Diuji pada 28 Desember 2026 di Windows dengan pratinjau produksi Vite. Revisi lokal ini berbasis commit `50c2158`, dengan aset `index-D0zT0jru.js` dan `index-ClA0FrUE.css`. Belum ada deployment publik baru.

## Hasil fungsional

| Skenario | Hasil |
| --- | --- |
| Beranda dan detail MVBT pada 320, 390, 768, 1024 dan 1440 px | Tidak ada gulir horizontal. Galeri memakai 1, 1, 2, 3 dan 3 kolom. |
| Keyboard | Tab dan Enter mengaktifkan tautan lewati navigasi. Escape menutup menu dan mengembalikan fokus ke tombol menu. |
| Filter | Semua 9, Web 6, Mobile 1, IoT 1, Keamanan 1. Kategori tidak valid kembali ke Semua. |
| Kembali dari detail | Filter Web, fokus dan posisi kartu Kantin Reyhan pulih dengan tombol halaman dan Back browser pada 390 dan 1440 px. |
| Sembilan detail | Judul, gambar, tautan repo dan demo cocok dengan data. URL yang salah mengembalikan HTTP 404 dan tautan ke galeri. |
| CV dan kontak | PDF dua halaman berhasil diunduh sebagai `CV_Reyhan_Yoga_Pratama.pdf`. HTTP 200 dengan tipe `application/pdf`. Salin alamat berhasil, penolakan clipboard memilih teks, dan kegagalan unduh menawarkan dua alternatif. |
| Kegagalan gambar | Judul kartu tetap terlihat saat permintaan WebP diblokir. |
| Aksesibilitas otomatis | axe-core tidak melaporkan pelanggaran pada beranda 390 dan 1440 px serta detail MVBT 390 px. |
| Emulasi sentuh | WebKit 26.5 pada profil iPhone 13 dan Chrome 159 pada profil Pixel 7 berhasil membuka menu, memfilter, membuka detail Desa Pesing dan demo di tab baru, kembali ke kartu serta mengunduh CV. |

## Tautan eksternal

Semua tujuh halaman repositori dan empat beranda demo mengembalikan HTTP 200 dalam sesi tanpa login. Tautan kartu dan detail diperiksa terhadap alamat HTTPS dan target tab baru. Status beranda tidak menjamin layanan di belakangnya tersedia.

- Beranda Desa Pesing menampilkan informasi desa.
- Kantin Reyhan menampilkan menu dan keranjang. Tidak ada pesanan yang dikirim.
- keiKueCake menampilkan beranda, sedangkan produk favorit dan katalog gagal dimuat.
- starsaaStudio menampilkan beranda. Daftar paket dan jadwal belum tersedia. Login dan pemesanan menunggu koneksi server. Dua contoh paket berasal dari data contoh proyek lokal.

## Lighthouse mobile

Tiga pengukuran per halaman memakai Lighthouse 13.9.1 dan Chromium Headless Shell 151 di localhost. Kolom LCP, TBT dan CLS memakai median. Skor aksesibilitas otomatis mencapai 100 pada enam pengukuran.

| Halaman | Performa 1 / 2 / 3 | Median | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- |
| Beranda | 98 / 97 / 99 | 98 | 0,9 detik | 150 ms | 0 |
| MVBT UMM | 100 / 100 / 100 | 100 | 1,2 detik | 20 ms | 0 |

Pada pengujian sebelumnya, Chrome dan Edge yang terpasang memuat skrip tambahan dari AdBlock360 di localhost. Skrip tersebut tidak ada di berkas hasil build. Sebelum optimasi terakhir, median performa Chrome dengan skrip tambahan adalah 87 pada beranda dan 83 pada detail. Pengukuran final memakai browser pengujian terpisah yang hanya memuat aset proyek.

## Verifikasi lanjutan

Uji perangkat Android dan iOS fisik, pembaca layar, zoom browser 200%, serta akses privat ke deployment Vercel masih diperlukan sebelum rilis. Pengujian otomatis tidak membuktikan kepatuhan penuh terhadap WCAG. Data lapangan LCP, INP dan CLS persentil ke-75 belum tersedia. Periksa hak pakai gambar, status studi, periode HMIF, kontribusi pribadi terutama pada proyek tim, dan keputusan kontak sebelum publikasi.
