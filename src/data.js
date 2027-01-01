export const site = 'https://portofolio-hanpuksss.vercel.app'
export const profile = {
  name: 'Reyhan Yoga Pratama',
  role: 'Pengembang Web & Mobile',
  summary: 'Saya mahasiswa Informatika UMM. Saya merancang aplikasi untuk memudahkan kegiatan sehari-hari dan kini mendalami cara melindungi data penggunanya.',
  introduction: [
    'Saya mengembangkan aplikasi web dan mobile, mulai dari merancang antarmuka hingga mengelola basis data. Proyek saya antara lain situs informasi Desa Pesing dan aplikasi penjadwalan klub voli MVBT UMM yang saya bangun bersama tim.',
    'Saat ini saya mendalami keamanan siber. Di luar perkuliahan, saya aktif di HMIF UMM dan pernah magang di bagian data Diskominfo Kota Batu.',
  ],
  about: [
    'Saya mahasiswa Informatika di Universitas Muhammadiyah Malang. Saya tertarik pada cara orang menggunakan aplikasi dalam keseharian mereka. Untuk klub voli MVBT UMM, saya bersama tim membuat aplikasi Android agar anggota bisa mengecek jadwal latihan. Untuk Desa Pesing, saya membangun situs yang memudahkan perangkat desa menerbitkan informasi yang bisa dibaca warga lewat ponsel.',
    'Sekarang saya mendalami keamanan siber. Salah satu proyek saya adalah ekstensi peramban yang memperingatkan pengguna saat menemukan alamat situs yang mencurigakan.',
    'Di luar kelas, saya aktif di Himpunan Mahasiswa Informatika UMM. Pengalaman memimpin tim di HMIF dan magang di bagian data Diskominfo Kota Batu memperkenalkan saya pada cara kerja organisasi mahasiswa dan instansi pemerintah.',
  ],
  education: 'S1 Teknik Informatika · Universitas Muhammadiyah Malang (UMM)',
  period: 'September 2023 – sekarang · Sedang menempuh studi',
  city: 'Kediri, Jawa Timur, Indonesia',
  languages: 'Bahasa Indonesia (bahasa ibu) · Bahasa Inggris (menengah)',
  email: 'reyhanyoga906@gmail.com',
  github: 'https://github.com/Hanpukssss',
  contact: 'Punya proyek atau peluang kerja yang ingin dibahas? Kirim email berisi gambaran singkat kebutuhanmu agar saya bisa memahami konteksnya.',
  cvUrl: '/cv-reyhan.pdf',
  cvInfo: 'PDF · Bahasa Inggris · 2 halaman',
}

export const categories = ['Semua', 'Web', 'Mobile', 'IoT', 'Keamanan']
export const projects = [
  {
    slug: 'mvbt-umm', title: 'MVBT UMM Activity Manager', category: 'Mobile',
    summary: 'Aplikasi Android untuk mengatur kegiatan dan jadwal klub voli MVBT UMM. Admin dan anggota mengakses fitur sesuai perannya.',
    problem: 'Anggota perlu mengetahui kapan mereka berlatih atau bertanding. Pengurus perlu memperbarui jadwal tanpa memberi semua anggota akses untuk mengubahnya.',
    contribution: 'Bersama tim MVBT UMM, saya ikut mengembangkan aplikasi Flutter untuk mengelola kegiatan klub, termasuk autentikasi dan pengaturan akses berdasarkan peran.',
    features: [
      'Saat masuk, akun anggota mendapat akses untuk membaca jadwal. Admin dapat menambah, mengubah, dan menghapus kegiatan.',
      'Anggota memilih tanggal di kalender dan menyaring kegiatan berdasarkan latihan atau pertandingan.',
      'GetX mengelola keadaan tampilan. Hive menyimpan data lokal di perangkat dan Supabase menyimpan data di cloud.',
    ],
    stack: ['Flutter', 'GetX', 'Supabase', 'Hive'],
    repoUrl: 'https://github.com/dafanusa/mvbt-umm-aplikasi',
    alt: 'Kalender jadwal kegiatan dan daftar program kerja MVBT UMM di Android',
    caption: 'Di kiri, anggota menyaring jadwal latihan dan pertandingan. Di kanan, status membedakan program yang berlangsung dan yang sudah selesai.',
  },
  {
    slug: 'portal-wisata', title: 'Tourism Information Portal', category: 'Web',
    summary: 'Portal wisata yang membantu pengunjung menelusuri destinasi dan memungkinkan admin memperbarui informasi tempat wisata.',
    problem: 'Pengunjung membutuhkan informasi destinasi yang mutakhir. Pengelola perlu mengubah informasi tersebut tanpa menyunting kode halaman.',
    contribution: 'Saya membuat antarmuka responsif untuk pengunjung dan admin, mengembangkan fitur pengelolaan destinasi di Laravel, dan menghubungkannya ke MySQL.',
    features: [
      'Admin mengisi formulir destinasi baru. Setelah disimpan, tempat wisata muncul di daftar publik.',
      'Pengunjung menelusuri daftar dan membuka satu destinasi untuk membaca keterangannya.',
      'Admin menyunting data yang berubah atau menghapus destinasi. Halaman publik membaca data terbaru dari sumber yang sama.',
    ],
    stack: ['Laravel', 'MySQL', 'Bootstrap'],
    repoUrl: profile.github + '/portalWisata',
    alt: 'Ilustrasi daftar destinasi wisata dan formulir untuk menyunting satu destinasi',
    caption: 'Ilustrasi dengan foto dari proyek. Perubahan pada formulir admin di kanan memperbarui informasi destinasi yang dibaca pengunjung di kiri.',
  },
  {
    slug: 'manajemen-stok', title: 'Inventory Management System', category: 'Web',
    summary: 'Aplikasi web untuk memantau stok barang dan menyusun laporan persediaan.',
    problem: 'Kesalahan mencatat jumlah barang membuat laporan sulit dipercaya. Pengelola perlu memeriksa persediaan tanpa menghitung ulang setiap catatan.',
    contribution: 'Saya membangun fitur pelacakan stok dan laporan persediaan dengan Laravel dan MySQL, termasuk validasi data sebelum disimpan.',
    features: [
      'Pengguna mencatat data barang dan jumlah persediaan melalui formulir.',
      'Validasi memeriksa isian wajib dan format jumlah agar masukan yang keliru dapat diperbaiki sebelum disimpan.',
      'Pengelola membaca laporan per barang dan membandingkan jumlah yang tersedia untuk menentukan barang yang perlu diperiksa.',
    ],
    stack: ['Laravel', 'MySQL'], repoUrl: profile.github + '/manajemenStok',
    alt: 'Contoh laporan persediaan berisi nama barang dan jumlah stok',
    caption: 'Ilustrasi laporan dengan data contoh. Baca kolom stok untuk membandingkan persediaan setiap barang.',
  },
  {
    slug: 'website-desa', title: 'Village Information Website', category: 'Web',
    summary: 'Situs informasi desa yang membantu warga mengakses informasi dan layanan publik melalui perangkat yang berbeda.',
    problem: 'Warga perlu mencari informasi desa dari HP maupun komputer, sementara perangkat desa perlu memperbarui pengumuman secara mandiri.',
    contribution: 'Saya membangun situs informasi Desa Pesing, membuat fitur pengelolaan konten untuk admin, dan menyesuaikan antarmuka untuk berbagai ukuran layar.',
    features: [
      'Admin mengelola konten yang ditampilkan kepada warga, termasuk artikel dan informasi kegiatan desa.',
      'Warga membuka profil, agenda, data penduduk, dan layanan dari navigasi beranda.',
      'Pada layar HP, menu diringkas dan susunan konten menyesuaikan lebar layar.',
    ],
    stack: ['Laravel','PHP','MySQL'], repoUrl: profile.github + '/website-desa',
    demoUrl: 'https://websitedesa.cgk.apps.skalo.cloud/',
    alt: 'Beranda resmi Desa Pesing di komputer dan ponsel',
    caption: 'Menu lengkap di desktop diringkas pada HP. Kedua tampilan menyediakan jalur langsung ke profil desa dan struktur pemerintahan.',
  },
  {
    slug: 'kipas-otomatis', title: 'Smart Energy-Saving Fan Automation System', category: 'IoT',
    summary: 'Sistem kendali kipas yang menggunakan suhu dan deteksi gerak untuk mengurangi penggunaan listrik saat kipas kurang dibutuhkan.',
    problem: 'Kipas yang dibiarkan menyala saat ruangan sejuk atau kosong tetap menggunakan listrik.',
    contribution: 'Saya menghubungkan sensor suhu dan gerak ke ESP32 dan membuat logika kendali kipas melalui modul relai.',
    features: [
      'Sensor DHT membaca suhu ruangan. Sensor PIR mendeteksi gerakan sebagai petunjuk keberadaan orang.',
      'ESP32 menggabungkan kedua masukan untuk menentukan kapan kipas dibutuhkan, lalu mengirim sinyal ke relai.',
      'Relai mengatur nyala kipas. Penghematan energi merupakan tujuan rancangan dan belum diukur.',
    ],
    stack: ['ESP32', 'Sensor DHT', 'Sensor PIR', 'Modul relai'],
    alt: 'Diagram sensor DHT dan PIR yang terhubung ke ESP32, modul relai, dan kipas',
    caption: 'Alur sinyal dari kiri ke kanan. ESP32 membaca kedua sensor sebelum memberi perintah ke relai.',
  },
  {
    slug: 'deteksi-phishing', title: 'Browser-Based Phishing Detection Extension', category: 'Keamanan',
    summary: 'Ekstensi peramban yang memberi peringatan ketika alamat situs menunjukkan tanda phishing.',
    problem: 'Nama domain yang memakai karakter serupa mudah disalahartikan sebagai alamat asli saat dibaca sekilas.',
    contribution: 'Saya membuat pemeriksaan pola URL dan karakter domain, penilaian risiko, serta notifikasi otomatis untuk alamat yang mencurigakan.',
    features: [
      'Ekstensi memeriksa karakter yang terlihat mirip meski berasal dari sistem tulisan berbeda.',
      'Hasil pemeriksaan domain dan pola URL digunakan untuk mengelompokkan tingkat risiko.',
      'Saat terdeteksi tanda mencurigakan, notifikasi memberi kesempatan kepada pengguna untuk memeriksa kembali alamat.',
    ],
    stack: ['JavaScript','Chrome Extension API','HTML','CSS'],
    alt: 'Contoh notifikasi risiko tinggi untuk alamat fiktif dengan karakter yang menyerupai huruf lain',
    caption: 'Simulasi pada domain fiktif. Peringatan menunjukkan alasan mengapa alamat tersebut perlu diperiksa kembali.',
  },
  {
    slug: 'kantin-online', title: 'Kantin Reyhan', category: 'Web',
    summary: 'Situs pemesanan kantin kampus. Pengunjung dapat melihat menu, menyusun pesanan, lalu membayar dan mengambilnya di kantin.',
    problem: 'Saat waktu istirahat terbatas, pengunjung perlu memilih menu dan menentukan jumlah pesanan sebelum datang ke kantin.',
    contribution: 'Saya mengembangkan alur pemesanan dari pencarian menu hingga pengaturan jumlah item di keranjang.',
    features: [
      'Pengunjung mencari nama menu atau memilih kategori makanan, minuman, dan camilan.',
      'Setiap pilihan masuk ke keranjang. Jumlah per menu bisa ditambah atau dikurangi sebelum pesanan dibuat.',
      'Pengunjung memeriksa kembali pesanan lalu membayar dan mengambilnya langsung di kantin.',
    ],
    stack: ['JavaScript','Node.js','Express'], repoUrl: profile.github + '/kantin-online',
    demoUrl: 'https://kantin-online-clay.cgk.apps.skalo.cloud/',
    alt: 'Pilihan makanan dan minuman beserta keranjang Kantin Reyhan',
    caption: 'Gunakan pencarian atau filter di atas menu. Keranjang merangkum item yang dipilih sebelum pengambilan di kantin.',
  },
  {
    slug: 'toko-kue', title: 'keiKueCake', category: 'Web',
    summary: 'Situs toko kue yang menampilkan katalog, harga, dan pilihan untuk menghubungi toko melalui WhatsApp.',
    problem: 'Pembeli perlu melihat pilihan kue dan kisaran harga sebelum menanyakan pesanan kepada toko.',
    contribution: 'Saya mengembangkan tampilan beranda dan katalog kue serta menyediakan jalur langsung untuk menghubungi toko.',
    features: [
      'Beranda menampilkan kue pilihan beserta deskripsi dan harga.',
      'Tautan Katalog membuka daftar produk. Pembeli dapat melanjutkan percakapan melalui WhatsApp toko.',
    ],
    note: 'Saat demo terakhir diperiksa, katalog dan produk favorit gagal dimuat. Kue pilihan tetap terlihat di beranda.',
    stack: ['React','Vite','Tailwind CSS','Express'], repoUrl: profile.github + '/keiKueCake',
    demoUrl: 'https://toko-kue-eta.vercel.app/',
    alt: 'Beranda keiKueCake dengan foto kue stroberi, harga, dan tombol pesan',
    caption: 'Kartu produk di beranda menampilkan contoh kue dan harganya. Menu Katalog membuka pilihan lain.',
  },
  {
    slug: 'starsaa-studio', title: 'starsaaStudio', category: 'Web',
    summary: 'Situs studio foto yang menampilkan paket sesi, harga, dan durasi. Halaman publik bisa dikunjungi.',
    problem: 'Calon pelanggan perlu membandingkan durasi dan harga beberapa pilihan sesi sebelum menentukan paket foto.',
    contribution: 'Saya mengembangkan halaman publik studio dan menyusun informasi paket agar pengunjung dapat membandingkan sesi foto.',
    features: [
      'Pengunjung membuka daftar paket dari beranda tanpa perlu masuk.',
      'Contoh paket pada data awal aplikasi meliputi Portrait Basic (60 menit, Rp500.000) dan Family Deluxe (90 menit, Rp850.000).',
    ],
    note: 'Login dan pemesanan tersedia setelah server studio terhubung. Saat terakhir diperiksa, daftar paket dan jadwal belum tersedia di demo.',
    stack: ['Rust','Vite','Tailwind CSS'], repoUrl: profile.github + '/starsaaStudio',
    demoUrl: 'https://starsaa-studio-six.vercel.app/',
    alt: 'Halaman publik starsaaStudio dengan informasi sesi foto',
    caption: 'Tautan Lihat Paket di beranda mengarahkan pengunjung ke pilihan sesi foto.',
  },
].map((project, index) => ({
  ...project, order: index + 1, cover: '/proyek-img/' + project.slug,
}))

export const skills = [
  { title: 'Web', items: ['PHP','JavaScript','Laravel','React','HTML','CSS','Bootstrap'], links: [['Portal wisata','portal-wisata'],['Situs desa','website-desa']] },
  { title: 'Mobile', items: ['Flutter','GetX','Hive','Dart','Shared Preferences'], links: [['MVBT UMM','mvbt-umm']] },
  { title: 'Data dan API', items: ['SQL','MySQL','Supabase','REST API'], links: [['Manajemen stok','manajemen-stok'],['MVBT UMM','mvbt-umm']] },
  { title: 'Keamanan siber', items: ['Penilaian kerentanan','Pengujian OWASP','Kali Linux','SQLMap','WPScan'], links: [['Deteksi phishing','deteksi-phishing']] },
  { title: 'IoT', items: ['ESP32','Sensor DHT dan PIR','Modul relai'], links: [['Kipas otomatis','kipas-otomatis']] },
  { title: 'Pemrograman dan alat', items: ['Python','Git','GitHub'], links: [['Profil GitHub',profile.github]] },
]

export const experience = [
  {
    role: 'Ketua HMIF UMM', startYear: 2025, endYear: 2026,
    responsibilities: 'Saya memimpin perencanaan, pelaksanaan, dan evaluasi program kerja himpunan. Saya juga mewakili HMIF dalam koordinasi dengan mahasiswa, dosen, pihak kampus, dan mitra eksternal.',
  },
  {
    role: 'Anggota Divisi Nonakademik HMIF UMM', startYear: 2024, endYear: 2025,
    responsibilities: 'Saya mengetuai panitia peringatan hari jadi himpunan yang mencakup kompetisi mahasiswa. Tanggung jawab saya meliputi koordinasi antardivisi, anggaran, jadwal, dan pelaksanaan acara.',
  },
].map(item => ({ ...item, organization: 'Himpunan Mahasiswa Informatika UMM' }))
  .sort((a,b) => b.startYear - a.startYear)
