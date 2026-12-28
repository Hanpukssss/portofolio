# Portofolio Reyhan Yoga Pratama

Situs CV multihalaman dengan React dan Vite. Bahasa awal adalah Inggris. Pengunjung dapat beralih ke Bahasa Indonesia dari setiap halaman. Build menghasilkan 15 halaman per bahasa dan satu halaman 404. Vercel menggunakan folder `dist` dan URL tanpa ekstensi HTML.

| Bagian | Inggris | Indonesia |
| --- | --- | --- |
| Beranda | `/` | `/id` |
| Profil | `/about` | `/tentang` |
| Proyek | `/projects` | `/proyek` |
| Keahlian | `/skills` | `/keahlian` |
| Pengalaman | `/experience` | `/pengalaman` |
| Kontak | `/contact` | `/kontak` |
| Detail proyek | `/projects/{slug}` | `/proyek/{slug}` |

## Menjalankan secara lokal

Gunakan Node.js 22.12+ atau 24 dan npm. Pengujian lokal memakai Node.js 24.

```sh
npm ci
npm run dev
```

Untuk memeriksa hasil produksi, jalankan perintah berikut dari direktori proyek.

```sh
npm run lint
npm run build
npm test
npm run preview -- --host 127.0.0.1 --port 4173
```

Buka [beranda](http://127.0.0.1:4173/), [versi Indonesia](http://127.0.0.1:4173/id), [situs aktif](http://127.0.0.1:4173/proyek?kategori=live) atau [contoh detail](http://127.0.0.1:4173/proyek/mvbt-umm). Setelah mengubah data, buat ulang build sebelum menguji pratinjau. Perubahan konfigurasi Vite memerlukan restart pratinjau.

## Memperbarui isi

- Edit data bersama dan naskah Indonesia di `src/data.js`. Terjemahan proyek, keahlian dan HMIF ada di `src/english.js`. Naskah profil Inggris dan pasangan URL ada di `src/pages.js`. Pengalaman magang ditampilkan di `src/components/Experience.jsx`.
- Beranda menampilkan proyek yang memiliki `demoUrl`. Galeri lengkap memakai urutan di data proyek. Slug menjadi bagian URL, sitemap dan nama gambar. Sesuaikan pengujian jika cakupan rilis berubah.
- Foto profil ada di `public/reyhan.jpeg`. Gambar berbagi ada di `public/portfolio-en.jpg` dan `public/portfolio-id.jpg`.
- Untuk setiap slug, simpan lima WebP di `public/proyek-img/`. Gambar detail berukuran 1360 × 900 dan 680 × 450 dengan akhiran `-small`. Kartu memakai `-portrait` 800 × 1000, `-wide` 864 × 648 dan `-mobile` 432 × 324.
- Ganti CV publik di `public/cv-reyhan.pdf`. Perbarui bahasa, jumlah halaman, dan label tombol jika berubah. Jangan menaruh CV privat di folder publik.
- Domain kanonis ada di `src/data.js`. Ubah saat mengganti domain. `vite.config.js` memvalidasi tautan dan aset, lalu membuat HTML dengan metadata awal, sitemap dan robots.txt.
- Kontak menggunakan aplikasi email pengunjung. Situs tidak menyimpan isian, memasang analitik, atau memerlukan kredensial email.

## Sumber visual

Tampilan MVBT berasal dari dua gambar di [repositori tim](https://github.com/dafanusa/mvbt-umm-aplikasi). Empat proyek dengan demo memakai tangkapan layar halaman publik. Portal wisata memakai ilustrasi alur dengan foto dari proyek lokal. Laporan persediaan dan notifikasi phishing memakai data contoh. Diagram kipas menjelaskan hubungan antarkomponen.

## Sebelum publikasi

Tinjau status studi, dua periode HMIF, pembagian kontribusi tim, hak penggunaan gambar dan pilihan kontak di CV. Periksa kembali keempat demo tanpa login. Uji pratinjau Vercel pada perangkat nyata dan periksa hasil berbagi tautan. Hasil pemeriksaan lokal ada di [catatan pengujian](PENGUJIAN.md).
