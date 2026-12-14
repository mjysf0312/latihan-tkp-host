/**
 * BANK SOAL TKP HOTS SKD CPNS TERBARU (45 SOAL - 6 ASPEK BKN)
 *
 * Panduan Edit di GitHub:
 * - Setiap objek di dalam array `TKP_QUESTIONS` merepresentasikan 1 soal.
 * - Field `aspek`: "Pelayanan Publik" | "Jejaring Kerja" | "Sosial Budaya" | "TIK" | "Profesionalisme" | "Anti Radikalisme"
 * - Field `opsi`: 5 pilihan (A-E) dengan bobot `skor` bernilai 1 sampai 5 (tidak perlu berurutan).
 * - Field `pembahasan`: penjelasan rasional pilihan terbaik & analisis HOTS.
 */

const TKP_QUESTIONS = [
  {
    "id": 1,
    "aspek": "Pelayanan Publik",
    "soal": "Anda bertugas di loket pelayanan administrasi kependudukan pada sebuah kecamatan. Menjelang jam istirahat siang pukul 11.55 WIB, antrean masih cukup panjang. Tiba-tiba seorang lansia berusia sekitar 70 tahun datang dengan kondisi kelelahan dan kesulitan berdiri, sambil membawa berkas pengurusan KTP yang ternyata kurang satu dokumen pendukung berupa surat pengantar RT. Sementara itu, beberapa warga yang sudah mengantre lebih dulu mulai menunjukkan ekspresi gelisah karena waktu istirahat hampir tiba. Sikap yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mempersilakan lansia tersebut duduk di kursi prioritas, memberikan penjelasan secara ramah mengenai dokumen yang kurang, serta membantu menghubungi pihak RT/kelurahan terkait apakah bisa dibantu secara digital atau diarahkan ke loket khusus setelah berkas lengkap tanpa mengabaikan warga lain yang sedang dilayani.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Menyerahkan penanganan lansia tersebut kepada petugas keamanan agar dicarikan tempat duduk dan dijelaskan syarat administrasi yang tertera di papan informasi.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Mempersilakan lansia tersebut duduk beristirahat terlebih dahulu, lalu memintanya menunggu hingga jam istirahat selesai agar Anda dapat menjelaskan kekurangan berkas secara lebih tenang.",
        "skor": 4
      },
      {
        "label": "D",
        "text": "Langsung memproses permohonan lansia tersebut tanpa surat pengantar RT atas dasar kemanusiaan agar beliau tidak perlu bolak-balik ke kantor kecamatan.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Meminta maaf kepada lansia tersebut dan menyarankannya pulang terlebih dahulu untuk melengkapi surat pengantar RT agar tidak menghambat antrean warga lain.",
        "skor": 2
      }
    ],
    "pembahasan": "Pelayanan publik yang prima menuntut empati, responsivitas, dan kepatuhan pada SOP secara bersamaan. Memberikan tempat duduk prioritas, menjelaskan kekurangan secara santun, dan berinisiatif mencari solusi koordinatif (misalnya verifikasi digital dengan RT/kelurahan) tanpa melanggar prosedur maupun menelantarkan antrean lain mencerminkan kualitas pelayanan tertinggi (Skor 5). Melanggar SOP demi kemanusiaan tetap berisiko maladministrasi (Skor 1)."
  },
  {
    "id": 2,
    "aspek": "Pelayanan Publik",
    "soal": "Instansi tempat Anda bekerja baru saja meluncurkan sistem antrean online untuk memangkas waktu tunggu masyarakat. Namun, pada minggu pertama penerapan, banyak warga dari daerah pinggiran yang datang langsung tanpa mendaftar online karena tidak memiliki ponsel pintar atau belum memahami cara penggunaannya. Beberapa warga mulai memprotes kebijakan baru tersebut di ruang tunggu dan menyebut layanan semakin dipersulit. Sebagai koordinator pelayanan di lapangan, langkah paling strategis yang Anda ambil adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Tetap memberlakukan antrean online secara ketat agar masyarakat segera terbiasa dengan transformasi digital instansi.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Menempelkan poster panduan pendaftaran online berukuran besar di pintu masuk agar warga dapat membacanya sebelum masuk ke ruang tunggu.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Membuka loket pendampingan khusus (helpdesk) bagi warga yang tidak memiliki ponsel atau kesulitan mendaftar, sekaligus mengedukasi mereka secara langsung sambil melaporkan evaluasi kendala lapangan kepada pimpinan untuk penyempurnaan sistem.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Meminta petugas loket untuk membagi kuota secara lisan antara pendaftar online dan warga yang datang langsung agar protes segera mereda.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Menonaktifkan sementara sistem antrean online dan kembali ke sistem manual sepenuhnya hingga seluruh masyarakat siap.",
        "skor": 1
      }
    ],
    "pembahasan": "Transformasi layanan publik tidak boleh bersifat eksklusif atau menyingkirkan kelompok rentan digital. Membuka loket pendampingan/helpdesk sembari melakukan edukasi dan eskalasi evaluasi ke pimpinan menunjukkan orientasi pelayanan inklusif sekaligus perbaikan berkelanjutan (Skor 5)."
  },
  {
    "id": 3,
    "aspek": "Pelayanan Publik",
    "soal": "Seorang pemohon izin usaha datang ke kantor dinas dengan nada bicara tinggi dan memarahi staf loket di depan umum karena berkas izinnya belum juga terbit padahal sudah melewati batas estimasi 5 hari kerja. Setelah Anda cek secara cepat di sistem internal, ternyata keterlambatan terjadi karena adanya kendala sinkronisasi server pusat selama dua hari terakhir, namun tidak ada pemberitahuan sebelumnya kepada pemohon. Tindakan yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta maaf atas ketidaknyamanan dan kurangnya informasi, mengajak pemohon ke ruang konsultasi agar suasana ruang tunggu tetap kondusif, menjelaskan penyebab kendala secara transparan, serta memberikan kepastian estimasi waktu penyelesaian dan kontak resmi untuk pembaruan status.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Meminta staf loket untuk tetap tenang dan segera mempercepat berkas pemohon tersebut dengan mendahuluinya dari antrean berkas lain agar tidak memicu keributan lebih besar.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Menjelaskan dengan nada tegas bahwa keterlambatan berasal dari server pusat di luar kendali dinas daerah sehingga pemohon tidak seharusnya memarahi staf.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Mendengarkan keluhan pemohon hingga selesai di depan loket, lalu meminta maaf dan menyarankannya mengecek kembali dua hari lagi.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Meminta petugas keamanan mendampingi pemohon keluar ruangan terlebih dahulu sampai emosinya reda baru kemudian dilayani kembali.",
        "skor": 1
      }
    ],
    "pembahasan": "Dalam penanganan komplain (service recovery), langkah terbaik adalah meredam eskalasi di ruang publik, meminta maaf secara tulus atas kurangnya komunikasi, bersikap transparan tanpa menyalahkan pihak lain secara defensif, serta memberikan kepastian tindak lanjut yang terukur (Skor 5)."
  },
  {
    "id": 4,
    "aspek": "Pelayanan Publik",
    "soal": "Anda adalah seorang ASN di unit layanan kesehatan daerah. Suatu hari, seorang kenalan dekat keluarga Anda datang meminta bantuan agar kerabatnya yang sedang sakit ringan bisa segera masuk ruang pemeriksaan tanpa mengikuti antrean poliklinik yang sedang padat, dengan alasan mereka harus segera kembali bekerja. Di sisi lain, ada puluhan pasien lain yang sudah menunggu sejak pagi. Sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta mereka menunggu sebentar sambil melihat apakah ada pasien yang tidak hadir saat dipanggil agar bisa langsung digantikan.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Menolak permintaan tersebut secara halus namun tegas, menjelaskan bahwa sistem antrean berlaku adil bagi semua pasien kecuali kondisi gawat darurat medis, dan tetap membantu mengarahkan prosedur pendaftaran yang benar.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Menyarankan mereka untuk datang lagi besok pagi lebih awal atau mengunjungi klinik swasta terdekat agar lebih cepat.",
        "skor": 3
      },
      {
        "label": "D",
        "text": "Membantu memasukkan kerabat tersebut di sela-sela pergantian pasien secara diam-diam agar tidak diketahui pasien lain.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Menolak dengan sopan dan menjelaskan bahwa ada CCTV serta pengawasan ketat dari pimpinan sehingga Anda tidak berani melanggar aturan.",
        "skor": 4
      }
    ],
    "pembahasan": "Prinsip keadilan dan nondiskriminasi dalam pelayanan publik harus lahir dari integritas internal, bukan semata karena takut pengawasan/CCTV. Menolak secara santun dan tegas sembari tetap memberikan arahan prosedur yang benar menunjukkan profesionalisme dan pelayanan berkeadilan (Skor 5)."
  },
  {
    "id": 5,
    "aspek": "Pelayanan Publik",
    "soal": "Unit layanan tempat Anda bertugas menerima hasil survei Indeks Kepuasan Masyarakat (IKM) triwulan terakhir. Secara keseluruhan nilai sudah berada di kategori 'Baik', namun terdapat catatan khusus pada indikator kecepatan layanan dan keramahan petugas di jam-jam sibuk siang hari. Sebagian rekan kerja merasa hasil 'Baik' sudah cukup memuaskan dan tidak perlu ada perubahan pola kerja. Sebagai bagian dari tim layanan, respons Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengajak rekan tim berdiskusi dalam rapat evaluasi untuk memetakan bottleneck pada jam sibuk, mengusulkan rotasi istirahat bergilir agar loket tetap optimal, serta menyusun standar komunikasi singkat yang tetap ramah.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Memperbaiki keramahan dan kecepatan kerja diri sendiri saja tanpa perlu mengusulkan perubahan kepada tim agar tidak menimbulkan gesekan.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Mengingatkan rekan kerja di grup pesan bahwa nilai IKM bisa turun jika keluhan masyarakat terus diabaikan.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Menyarankan kepada pimpinan agar menambah jumlah pegawai baru khusus untuk jam sibuk siang hari.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Menyetujui pendapat rekan kerja karena predikat 'Baik' sudah memenuhi target kinerja tahunan instansi.",
        "skor": 1
      }
    ],
    "pembahasan": "Pelayanan publik menuntut perbaikan tiada henti (continuous improvement). Menginisiasi analisis akar masalah (bottleneck) dan solusi operasional yang realistis seperti rotasi istirahat serta standar layanan ramah di jam sibuk adalah langkah paling konstruktif (Skor 5)."
  },
  {
    "id": 6,
    "aspek": "Pelayanan Publik",
    "soal": "Seorang penyandang disabilitas tunarungu datang ke kantor pelayanan pajak daerah untuk mengurus pembaruan data objek pajak. Saat itu tidak ada petugas yang menguasai bahasa isyarat, dan antrean di belakangnya mulai memanjang. Petugas loket terlihat bingung sehingga komunikasi berjalan lambat. Sebagai rekan yang melihat situasi tersebut, apa yang paling tepat Anda lakukan?",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta pemohon tersebut datang kembali bersama anggota keluarga yang bisa membantu menerjemahkan.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Membantu menuliskan pertanyaan dan jawaban di kertas dengan sabar hingga proses layanan selesai meski antrean sedikit melambat.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Menuliskan seluruh persyaratan di selembar kertas lalu menyerahkannya kepada pemohon agar dibaca sendiri di ruang tunggu.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Segera mendampingi dengan memanfaatkan media tulis atau aplikasi speech-to-text di perangkat yang tersedia secara sabar dan jelas, sambil mengarahkan pemohon lain ke loket yang tersedia agar antrean tetap bergerak.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Mengambil alih pelayanan dan berusaha berkomunikasi menggunakan gerak tubuh sebisanya hingga berkas selesai.",
        "skor": 3
      }
    ],
    "pembahasan": "Pelayanan publik inklusif memanfaatkan sarana adaptif (tulisan/aplikasi teks) dengan empati sekaligus menjaga kelancaran antrean keseluruhan dengan mengarahkan pemohon lain ke loket aktif. Ini menyelesaikan kebutuhan spesifik tanpa mengorbankan layanan umum (Skor 5)."
  },
  {
    "id": 7,
    "aspek": "Pelayanan Publik",
    "soal": "Setelah Anda berhasil membantu menyelesaikan permasalahan dokumen seorang pengusaha lokal yang sempat tertunda karena kesalahan data di sistem, pengusaha tersebut merasa sangat terbantu. Keesokan harinya, ia menitipkan sebuah bingkisan parcel bernilai cukup mahal di meja resepsionis yang ditujukan khusus untuk Anda sebagai ucapan terima kasih. Sikap yang paling tepat Anda ambil adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menolak bingkisan tersebut dan meminta resepsionis menyimpannya saja atau memberikannya kepada petugas kebersihan.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Menerima bingkisan tersebut lalu membagikannya kepada seluruh staf kantor agar tidak terkesan dinikmati sendiri.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Mengembalikan bingkisan tersebut secara santun dengan menjelaskan bahwa layanan yang diberikan adalah kewajiban tugas tanpa dipungut biaya, serta bila pengembalian langsung tidak memungkinkan, segera melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) sesuai ketentuan.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Menghubungi pengusaha tersebut untuk menolak dengan halus dan memintanya mengambil kembali bingkisan di resepsionis.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Menerima bingkisan tersebut karena proses pelayanan sudah selesai dilakukan secara bersih dan tidak ada kesepakatan apa pun sebelumnya.",
        "skor": 1
      }
    ],
    "pembahasan": "Pemberian terkait jabatan/pelayanan termasuk gratifikasi yang dilarang. Mengembalikan secara santun disertai edukasi bahwa layanan bebas pungutan, serta mekanisme pelaporan ke UPG jika pengembalian langsung terkendala, adalah standar integritas pelayanan publik tertinggi (Skor 5)."
  },
  {
    "id": 8,
    "aspek": "Pelayanan Publik",
    "soal": "Anda bertugas mengelola kanal pengaduan masyarakat berbasis media sosial dan WhatsApp resmi instansi. Pada malam hari di luar jam kerja, muncul sebuah unggahan viral dari warga yang mengeluhkan rusaknya fasilitas umum di bawah kewenangan dinas Anda yang berpotensi membahayakan pengendara. Komentar warganet mulai memanas dan mempertanyakan kinerja pemerintah. Langkah yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menghapus atau menyembunyikan komentar yang bernada provokatif agar citra instansi tidak semakin buruk sebelum pimpinan mengetahuinya.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Segera berkoordinasi dengan pimpinan dan unit teknis terkait untuk verifikasi awal, lalu memberikan respons awal yang empatik dan informatif melalui akun resmi bahwa laporan telah diterima dan sedang ditindaklanjuti oleh tim lapangan.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Meneruskan tangkapan layar unggahan tersebut ke grup WhatsApp pimpinan dan menunggu instruksi lebih lanjut keesokan harinya.",
        "skor": 4
      },
      {
        "label": "D",
        "text": "Mengabaikannya terlebih dahulu hingga besok pagi saat jam kerja dimulai agar sesuai prosedur operasional standar.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Langsung membalas komentar warganet dengan menjelaskan bahwa anggaran perbaikan sedang dalam proses lelang sehingga masyarakat diminta bersabar.",
        "skor": 3
      }
    ],
    "pembahasan": "Untuk isu yang menyangkut keselamatan publik dan berpotensi krisis komunikasi, respons cepat yang terkoordinasi sangat penting. Mengonfirmasi ke pimpinan/tim teknis lalu menyampaikan tanggapan resmi yang menenangkan dan solutif mencerminkan responsivitas pelayanan publik (Skor 5)."
  },
  {
    "id": 9,
    "aspek": "Jejaring Kerja",
    "soal": "Anda ditunjuk mewakili divisi Anda dalam tim lintas instansi untuk menyusun program percepatan penurunan stunting di kabupaten. Pada rapat perdana, terjadi perdebatan sengit antara perwakilan Dinas Kesehatan dan Dinas Sosial mengenai siapa yang seharusnya memegang basis data utama, sehingga rapat nyaris menemui jalan buntu dan suasana menjadi kaku. Sebagai anggota tim yang ingin kolaborasi berjalan efektif, sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menyampaikan kritik bahwa ego sektoral kedua dinas tersebut hanya akan menghambat pencapaian target daerah.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Mendukung instansi yang menurut Anda memiliki sumber daya paling siap agar keputusan cepat diambil.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Memilih diam dan mencatat saja jalannya perdebatan agar tidak menyinggung instansi mana pun.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Mengusulkan agar rapat diskors dan menyerahkan keputusan sepenuhnya kepada Sekretaris Daerah sebagai penengah.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Mengajukan usulan jalan tengah untuk menyepakati tujuan bersama terlebih dahulu, lalu mengusulkan integrasi data berbasis protokol berbagi pakai di mana masing-masing dinas tetap memiliki peran verifikasi sesuai kewenangannya.",
        "skor": 5
      }
    ],
    "pembahasan": "Jejaring kerja lintas sektor membutuhkan kemampuan menjembatani ego sektoral (bridging). Fokus pada tujuan bersama dan menawarkan skema integrasi berbasis peran masing-masing pihak membangun sinergi tanpa memicu konflik baru (Skor 5)."
  },
  {
    "id": 10,
    "aspek": "Jejaring Kerja",
    "soal": "Anda baru saja dimutasi ke unit kerja baru yang memiliki ritme kerja sangat cepat. Setelah dua minggu bekerja, Anda menyadari bahwa ada dua kelompok informal di dalam ruangan yang jarang berkomunikasi satu sama lain karena perbedaan pendapat pada proyek tahun lalu. Hal ini mulai berdampak pada lambatnya pertukaran dokumen kerja. Langkah yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menegur kedua kelompok tersebut dalam rapat mingguan karena sikap mereka tidak profesional bagi pegawai baru seperti Anda.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Langsung melaporkan adanya polarisasi di ruang kerja tersebut kepada kepala bidang agar segera dilakukan pembinaan.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Bersikap netral dan profesional kepada semua pihak, aktif menjalin komunikasi kerja maupun obrolan ringan yang positif dengan kedua kelompok, serta memfasilitasi koordinasi dokumen secara terbuka demi kelancaran target tim.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Fokus menyelesaikan tugas pribadi masing-masing tanpa mencampuri dinamika internal yang sudah terjadi sebelum Anda masuk.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Mendekati kelompok yang anggotanya paling ramah kepada Anda agar lebih mudah beradaptasi dengan pekerjaan.",
        "skor": 2
      }
    ],
    "pembahasan": "Sebagai pegawai baru, membangun kepercayaan dengan sikap inklusif, netral, dan menjadi jembatan komunikasi formal maupun informal adalah wujud kompetensi jejaring kerja yang matang (Skor 5)."
  },
  {
    "id": 11,
    "aspek": "Jejaring Kerja",
    "soal": "Dalam sebuah proyek penyusunan sistem informasi daerah, tim Anda bekerja sama dengan vendor eksternal dan perwakilan beberapa kecamatan. Di tengah jalan, salah satu camat mengeluhkan bahwa fitur yang dikembangkan vendor tidak sesuai dengan kebutuhan operasional di lapangan, sementara vendor bersikeras mereka bekerja berdasarkan dokumen spesifikasi awal. Sebagai penanggung jawab koordinasi, tindakan Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta vendor menunda pengerjaan sementara hingga Anda berkonsultasi dengan bagian hukum mengenai perubahan kontrak.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Mempertemukan pihak kecamatan dan vendor dalam sesi diskusi teknis untuk memetakan kesenjangan kebutuhan, lalu merumuskan penyesuaian prioritas yang masih mungkin dilakukan dalam koridor kontrak atau merencanakannya pada tahap pengembangan berikutnya.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Menyalahkan vendor karena kurang memahami konteks lapangan dan memintanya mengubah fitur secara gratis.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Meminta pihak kecamatan menerima hasil sistem yang ada karena sudah sesuai kontrak awal dengan vendor.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Mencatat keluhan camat tersebut sebagai bahan evaluasi di akhir proyek agar jadwal peluncuran tidak mundur.",
        "skor": 3
      }
    ],
    "pembahasan": "Kemitraan efektif memerlukan komunikasi dua arah dan penyelesaian masalah kolaboratif (win-win solution). Mempertemukan para pemangku kepentingan untuk menyelaraskan kebutuhan lapangan dengan koridor kontrak menjaga hubungan baik sekaligus mutu hasil (Skor 5)."
  },
  {
    "id": 12,
    "aspek": "Jejaring Kerja",
    "soal": "Seorang rekan kerja dari divisi lain menghubungi Anda untuk meminta data statistik yang Anda kelola guna melengkapi bahan paparan pimpinannya besok pagi. Namun, permintaan tersebut disampaikan secara informal melalui pesan singkat tanpa surat atau nota dinas resmi, padahal data tersebut mencakup informasi internal yang memerlukan persetujuan atasan sebelum dibagikan ke luar unit. Sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengirimkan sebagian data yang bersifat umum saja tanpa memberi tahu atasan agar rekan tersebut tetap terbantu.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Menolak secara singkat dengan mengatakan bahwa tanpa nota dinas resmi Anda tidak dapat memproses permintaan apa pun.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Merespons dengan ramah, menjelaskan prosedur izin atasan yang berlaku, sekaligus proaktif membantu menyiapkan draf data dan berkoordinasi dengan atasan Anda agar persetujuan dan pengiriman data dapat dipercepat sesuai mekanisme resmi.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Meminta rekan tersebut untuk langsung menghubungi atasan Anda sendiri jika ingin mendapatkan izin cepat.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Langsung mengirimkan data tersebut demi menjaga hubungan baik antar-divisi dan membantu kelancaran paparan pimpinan mereka.",
        "skor": 1
      }
    ],
    "pembahasan": "Jejaring kerja yang sehat tidak mengorbankan tata kelola/prosedur, namun tetap kooperatif dan solutif. Menjelaskan aturan secara santun sembari proaktif membantu mempercepat proses persetujuan atasan menunjukkan sinergi dan kepatuhan sekaligus (Skor 5)."
  },
  {
    "id": 13,
    "aspek": "Jejaring Kerja",
    "soal": "Anda menghadiri sebuah forum seminar nasional yang diikuti oleh para praktisi, akademisi, dan ASN dari berbagai kementerian/lembaga. Saat sesi jeda makan siang, sebagian besar peserta berkumpul dengan rekan dari instansi masing-masing. Anda melihat peluang besar untuk bertukar praktik baik terkait program yang sedang Anda kembangkan di daerah. Yang akan Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Tetap duduk bersama rekan satu instansi agar lebih nyaman dan tidak terkesan terlalu agresif mendekati orang asing.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Memanfaatkan waktu istirahat untuk memeriksa pekerjaan kantor melalui ponsel karena interaksi di luar sesi formal jarang membuahkan hasil.",
        "skor": 1
      },
      {
        "label": "C",
        "text": "Memperkenalkan diri secara sopan kepada peserta dari instansi atau akademisi yang memiliki bidang relevan, mendiskusikan tantangan program secara konstruktif, dan bertukar kontak profesional untuk peluang kolaborasi ke depan.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Membagikan kartu nama kepada sebanyak mungkin peserta yang lewat agar jaringan Anda terlihat luas.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Menunggu jika ada peserta lain yang mengajak berbicara terlebih dahulu baru kemudian membuka diskusi.",
        "skor": 4
      }
    ],
    "pembahasan": "Membangun jejaring kerja profesional dilakukan secara proaktif, relevan, dan substansial—bukan sekadar menyebar kontak tanpa konteks, melainkan membangun diskusi bermakna yang membuka peluang sinergi nyata (Skor 5)."
  },
  {
    "id": 14,
    "aspek": "Jejaring Kerja",
    "soal": "Tim Anda sedang menggarap sebuah inovasi layanan bersama seorang rekan yang dikenal memiliki keahlian teknis sangat baik, namun sering terlambat menghadiri rapat koordinasi dan sulit dihubungi saat dibutuhkan. Hal ini mulai membuat anggota tim lain kesal dan enggan bekerja sama dengannya. Sebagai ketua tim, langkah yang paling bijak adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengajak rekan tersebut berdiskusi secara personal dari hati ke hati untuk memahami kendalanya, menyepakati ritme komunikasi dan tenggat waktu yang realistis, serta mengapresiasi kontribusi teknisnya agar terbangun komitmen bersama.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Membiarkan kebiasaannya asalkan hasil pekerjaan teknisnya tetap selesai sebelum batas waktu akhir proyek.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Menegurnya secara terbuka di grup tim agar ia menyadari bahwa sikapnya merugikan anggota lain.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Mengeluarkan rekan tersebut dari tim proyek dan mencari pengganti yang lebih disiplin meskipun kemampuannya tidak sebaik dia.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Mengurangi porsi keterlibatannya dalam rapat dan hanya menghubunginya ketika tim benar-benar mengalami kesulitan teknis.",
        "skor": 4
      }
    ],
    "pembahasan": "Mengelola keragaman karakter dalam tim membutuhkan pendekatan interpersonal yang konstruktif. Dialog personal untuk menggali kendala, membangun kesepakatan kerja yang jelas, dan tetap menghargai keahliannya menjaga soliditas tim (Skor 5)."
  },
  {
    "id": 15,
    "aspek": "Jejaring Kerja",
    "soal": "Instansi Anda berencana mengadakan program pemberdayaan UMKM lokal agar mampu menembus pasar digital. Namun, anggaran instansi sangat terbatas untuk membiayai pelatihan intensif dan pendampingan jangka panjang. Sebagai penanggung jawab kegiatan, strategi jejaring kerja paling efektif yang dapat Anda inisiasi adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengalihkan seluruh pelatihan ke format video rekaman daring gratis agar menghemat biaya narasumber dan konsumsi.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Meminta para pelaku UMKM untuk ikut menanggung sebagian biaya pelatihan agar program tetap berjalan maksimal.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Menggalang kolaborasi pentahelix dengan menggandeng perguruan tinggi setempat, komunitas pegiat digital, perbankan daerah, dan pelaku usaha sukses untuk berkontribusi sebagai narasumber serta mentor pendamping secara sinergis.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Menjalankan pelatihan seadanya sesuai anggaran yang tersedia meskipun durasinya sangat singkat dan tanpa pendampingan.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Menunda program hingga tahun anggaran berikutnya sambil mengajukan penambahan dana yang lebih besar.",
        "skor": 1
      }
    ],
    "pembahasan": "Keterbatasan sumber daya adalah momentum terbaik untuk mengoptimalkan jejaring kerja melalui kolaborasi multipihak (pentahelix). Menggandeng akademisi, komunitas, dan mitra strategis menghasilkan dampak lebih luas dengan efisiensi anggaran (Skor 5)."
  },
  {
    "id": 16,
    "aspek": "Sosial Budaya",
    "soal": "Anda baru saja ditempatkan sebagai ASN di sebuah daerah yang memiliki tradisi adat sangat kuat dan berbeda jauh dengan latar belakang budaya asal Anda. Dalam sebuah musyawarah desa mengenai rencana pembangunan fasilitas umum, warga setempat menolak lokasi yang telah direkomendasikan tim teknis karena tanah tersebut dianggap memiliki nilai sakral secara turun-temurun. Sikap yang paling tepat Anda tunjukkan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Langsung membatalkan rencana pembangunan di desa tersebut dan memindahkannya ke desa lain yang lebih kooperatif.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Menjelaskan secara ilmiah bahwa pembangunan fasilitas umum jauh lebih penting demi kemajuan ekonomi desa dibandingkan kepercayaan lama.",
        "skor": 1
      },
      {
        "label": "C",
        "text": "Menghormati keyakinan masyarakat setempat, mendengarkan aspirasi tokoh adat secara terbuka, serta mengajak tim teknis dan warga bersama-sama mencari lokasi alternatif yang tetap layak secara teknis tanpa melanggar nilai adat.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Mencatat penolakan warga lalu melaporkannya kepada atasan tanpa memberikan tanggapan di dalam forum musyawarah.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Meminta tokoh adat untuk merelakan sebagian kecil lahan tersebut dengan janji akan diadakan upacara adat sebelum pembangunan.",
        "skor": 4
      }
    ],
    "pembahasan": "Kompetensi sosial budaya menuntut kepekaan dan penghormatan terhadap kearifan lokal. Menjadikan tokoh adat sebagai mitra dialog untuk menemukan solusi alternatif yang layak secara teknis sekaligus menghargai nilai budaya adalah pendekatan paling harmonis (Skor 5)."
  },
  {
    "id": 17,
    "aspek": "Sosial Budaya",
    "soal": "Di lingkungan kantor Anda yang terdiri dari pegawai dengan beragam suku dan agama, terdapat kebiasaan makan bersama setiap hari Jumat siang. Belakangan ini, seorang pegawai baru yang memiliki pantangan makanan tertentu karena keyakinan agamanya terlihat selalu menghindar dan memilih makan sendirian di mejanya karena menu yang dipesan panitia sering kali kurang memperhatikan kehalalan atau pantangan tersebut. Sebagai rekan kerja yang peduli, tindakan Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengajak rekan baru tersebut membawa bekal sendiri dari rumah agar tetap bisa duduk bersama rekan-rekan lainnya.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Sesekali membelikan makanan terpisah untuknya ketika Anda sedang bertugas memesan konsumsi rapat.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Membiarkannya saja karena urusan pantangan makanan adalah pilihan pribadi masing-masing pegawai.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Mengusulkan dengan bijak kepada koordinator kegiatan agar pemilihan menu makan bersama selalu memperhatikan standar kehalalan dan opsi inklusif bagi seluruh pegawai, serta mengajak rekan baru tersebut bergabung dengan hangat.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Menanyakan langsung kepadanya mengapa ia tidak mau bergabung padahal rekan-rekan lain sudah berusaha ramah.",
        "skor": 2
      }
    ],
    "pembahasan": "Inklusivitas sosial budaya di tempat kerja diwujudkan melalui kebijakan kecil yang menghargai keragaman keyakinan. Mengusulkan standar menu yang aman dan inklusif bagi semua orang menumbuhkan rasa dihargai dan mempererat kohesi tim (Skor 5)."
  },
  {
    "id": 18,
    "aspek": "Sosial Budaya",
    "soal": "Saat sedang melakukan sosialisasi program bantuan sosial di sebuah desa terpencil, Anda menyadari bahwa sebagian besar warga lanjut usia lebih nyaman berkomunikasi menggunakan bahasa daerah setempat dan tampak kebingungan memahami istilah-istilah birokrasi berbahasa Indonesia baku yang Anda gunakan dalam salindia presentasi. Langkah paling adaptif yang Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Tetap melanjutkan presentasi sesuai materi resmi agar tidak ada informasi kebijakan yang terdistorsi.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Meminta bantuan perangkat desa atau tokoh lokal untuk menerjemahkan poin-poin utama ke bahasa daerah, menyederhanakan istilah birokrasi menjadi contoh konkret sehari-hari, serta membuka sesi tanya jawab interaktif.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Berusaha memperlambat tempo bicara Anda dengan bahasa Indonesia yang lebih sederhana tanpa mengubah struktur materi.",
        "skor": 4
      },
      {
        "label": "D",
        "text": "Membagikan brosur cetak kepada seluruh warga agar mereka dapat meminta anak-anaknya di rumah untuk menjelaskannya nanti.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Mempercepat penyampaian materi lalu langsung masuk ke sesi pendataan warga yang berhak menerima bantuan.",
        "skor": 1
      }
    ],
    "pembahasan": "Adaptabilitas sosial budaya dalam komunikasi publik berarti menyesuaikan medium dan bahasa dengan audiens. Melibatkan perangkat desa sebagai jembatan bahasa daerah dan menyederhanakan istilah teknis memastikan pesan tersampaikan secara efektif dan inklusif (Skor 5)."
  },
  {
    "id": 19,
    "aspek": "Sosial Budaya",
    "soal": "Dalam sebuah grup percakapan santai rekan kerja di luar urusan dinas, salah seorang rekan membagikan lelucon yang berisi stereotip negatif terhadap suku tertentu. Beberapa rekan lain membalas dengan emotikon tertawa, namun Anda tahu ada dua rekan kerja di grup tersebut yang berasal dari suku yang dijadikan bahan lelucon dan mereka hanya diam membaca pesan tersebut. Sikap yang paling tepat Anda ambil adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Ikut diam saja agar tidak merusak suasana santai grup dan menghindari konflik dengan pengirim pesan.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Mengirim pesan pribadi kepada dua rekan yang berasal dari suku tersebut untuk menyemangati mereka agar tidak mengambil hati.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Menegur pengirim pesan secara keras di dalam grup bahwa candaan bernuansa SARA melanggar kode etik ASN.",
        "skor": 3
      },
      {
        "label": "D",
        "text": "Langsung keluar dari grup tersebut sebagai bentuk protes terhadap budaya bercanda yang tidak sehat.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Mengalihkan suasana grup secara santun dengan mengingatkan bahwa kita perlu menjaga candaan agar tetap nyaman bagi semua latar belakang, serta bila perlu menyampaikan masukan secara personal kepada pengirim pesan dengan bahasa yang menghargai.",
        "skor": 5
      }
    ],
    "pembahasan": "Sebagai perekat bangsa, ASN harus aktif mencegah normalisasi stereotip/SARA dengan cara yang elegan dan tidak memecah belah. Mengingatkan secara santun di grup sekaligus melakukan pendekatan personal menjaga martabat semua pihak dan iklim kerja yang harmonis (Skor 5)."
  },
  {
    "id": 20,
    "aspek": "Sosial Budaya",
    "soal": "Kantor Anda akan menyelenggarakan acara peringatan hari jadi daerah yang bertepatan dengan hari raya keagamaan salah satu kelompok minoritas di wilayah tersebut. Sebagian panitia tetap ingin mempertahankan tanggal tersebut karena sudah menjadi tradisi tahunan, sementara beberapa warga dan pegawai yang merayakan hari raya merasa kesulitan berpartisipasi. Sebagai bagian dari panitia inti, usulan Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mempertahankan tanggal acara karena hari jadi daerah bersifat umum dan tidak berkaitan dengan urusan keagamaan.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Tetap melaksanakan acara pada tanggal tersebut dengan memberikan dispensasi tidak hadir bagi pegawai yang merayakan hari raya.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Mengusulkan agar acara peringatan tahun ini ditiadakan saja untuk menghindari polemik di masyarakat.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Mengikuti keputusan suara terbanyak dalam rapat panitia demi menjunjung tinggi prinsip demokrasi.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Mengusulkan penyesuaian jadwal pelaksanaan ke hari lain yang berdekatan atau membagi rangkaian acara agar tidak berbenturan dengan puncak ibadah, sehingga seluruh elemen masyarakat dapat berpartisipasi secara inklusif.",
        "skor": 5
      }
    ],
    "pembahasan": "Toleransi dan kepekaan sosial budaya tercermin dalam kesediaan menyesuaikan agenda publik agar tidak meminggirkan hak beribadah maupun partisipasi kelompok mana pun. Penyesuaian jadwal secara bijak memperkuat persatuan (Skor 5)."
  },
  {
    "id": 21,
    "aspek": "Sosial Budaya",
    "soal": "Anda ditugaskan menjadi ketua tim survei lapangan yang beranggotakan pegawai dari berbagai generasi—mulai dari pegawai senior yang berpengalaman namun lebih menyukai cara kerja tatap muka, hingga pegawai muda generasi Z yang terbiasa berkomunikasi serba cepat lewat aplikasi digital. Perbedaan gaya komunikasi ini mulai memicu kesalahpahaman kecil. Sikap Anda sebagai ketua tim adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menjadi perantara tunggal yang menerjemahkan setiap instruksi antara pegawai senior dan pegawai muda.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Meminta pegawai muda untuk selalu mengalah dan menyesuaikan diri dengan gaya kerja pegawai senior demi menjaga sopan santun.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Membangun kesepakatan pola komunikasi hibrida yang menghargai preferensi masing-masing—misalnya diskusi penting secara tatap muka singkat dan pembaruan progres melalui grup—serta mendorong saling belajar lintas generasi.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Memisahkan pembagian tugas antara pegawai senior dan pegawai muda agar keduanya tidak perlu sering berinteraksi.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Mewajibkan seluruh anggota tim mengikuti cara kerja digital agar selaras dengan tuntutan modernisasi.",
        "skor": 2
      }
    ],
    "pembahasan": "Keragaman sosial budaya di tempat kerja juga mencakup keragaman generasi. Menciptakan mekanisme komunikasi hibrida yang saling menghormati serta mendorong kolaborasi lintas generasi adalah solusi inklusif terbaik (Skor 5)."
  },
  {
    "id": 22,
    "aspek": "Sosial Budaya",
    "soal": "Di lingkungan tempat tinggal Anda yang baru, warga mengadakan kerja bakti rutin setiap bulan sekaligus arisan RT. Karena beban pekerjaan kantor yang cukup padat pada hari kerja, Anda sering merasa lelah di akhir pekan. Namun, Anda menyadari bahwa kehadiran dalam kegiatan warga sangat penting untuk membangun kerukunan sosial. Sikap yang paling mencerminkan kepekaan sosial budaya adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Hanya datang ketika ada kegiatan besar seperti peringatan Hari Kemerdekaan agar tetap dikenal warga.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Memilih beristirahat total di rumah dan cukup menitipkan iuran uang kebersihan kepada ketua RT sebagai pengganti kehadiran.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Berusaha meluangkan waktu untuk hadir dan berbaur dalam kegiatan warga secara rutin, serta jika sesekali berhalangan karena tugas dinas, menyampaikan izin secara sopan kepada pengurus RT dan tetap berkontribusi sesuai kemampuan.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Menghadiri kerja bakti sebentar di awal acara lalu segera pulang dengan alasan ada pekerjaan mendesak.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Tidak mengikuti kegiatan warga karena fokus utama seorang ASN adalah memberikan kinerja terbaik di kantor.",
        "skor": 1
      }
    ],
    "pembahasan": "ASN merupakan bagian dari masyarakat yang diharapkan menjadi teladan dalam merawat kohesi sosial. Berpartisipasi aktif dalam kegiatan kemasyarakatan sambil menjaga komunikasi santun saat berhalangan menunjukkan keseimbangan peran sosial yang baik (Skor 5)."
  },
  {
    "id": 23,
    "aspek": "TIK",
    "soal": "Instansi Anda mulai menerapkan aplikasi persuratan elektronik (e-Office) untuk mengurangi penggunaan kertas dan mempercepat disposisi. Namun, beberapa pegawai senior di unit Anda tampak kesulitan mengoperasikannya dan diam-diam masih meminta staf muda mencetak seluruh surat untuk ditandatangani secara manual, sehingga alur kerja justru menjadi ganda dan lebih lambat. Sebagai rekan kerja yang cukup mahir menggunakan aplikasi tersebut, tindakan Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Melaporkan kebiasaan pegawai senior tersebut kepada atasan agar diberikan teguran resmi karena menghambat digitalisasi.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Mengusulkan kepada bagian IT agar mengadakan pelatihan ulang berskala instansi di bulan depan.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Menawarkan pendampingan praktis secara santun dan sabar kepada pegawai senior, serta membuat panduan visual singkat langkah demi langkah yang mudah dipahami agar mereka perlahan mandiri menggunakan e-Office.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Fokus menggunakan e-Office untuk pekerjaan sendiri saja karena setiap pegawai bertanggung jawab atas adaptasi teknologinya masing-masing.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Membantu mengoperasikan akun e-Office milik pegawai senior tersebut setiap hari agar pekerjaan unit cepat selesai.",
        "skor": 3
      }
    ],
    "pembahasan": "Kompetensi TIK tidak hanya soal kemahiran pribadi, tetapi juga mendorong adopsi teknologi di lingkungan kerja secara kolaboratif. Mendampingi dengan empati dan menyediakan panduan praktis mempercepat transformasi digital tanpa melanggar keamanan akun pribadi (Skor 5)."
  },
  {
    "id": 24,
    "aspek": "TIK",
    "soal": "Saat sedang bekerja di kantor, Anda menerima sebuah surat elektronik (email) yang mengaku berasal dari tim IT pusat instansi. Email tersebut meminta Anda segera mengeklik tautan tertentu dan memasukkan nama pengguna serta kata sandi akun kepegawaian dalam waktu 2 jam dengan alasan pembaruan sistem keamanan, jika tidak akun akan diblokir. Alamat pengirim terlihat sedikit berbeda dari domain resmi pemerintah. Sikap yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengabaikan email tersebut dan menunggu pengumuman resmi di papan informasi kantor.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Tidak mengeklik tautan apa pun, melakukan verifikasi langsung kepada tim IT resmi instansi, melaporkan indikasi phishing tersebut, dan mengingatkan rekan kerja agar berhati-hati terhadap email serupa.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Langsung menghapus email tersebut tanpa memberi tahu siapa pun karena Anda tahu itu penipuan.",
        "skor": 3
      },
      {
        "label": "D",
        "text": "Segera mengeklik tautan dan memperbarui kata sandi karena khawatir akun kepegawaian benar-benar terblokir.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Membalas email tersebut untuk menanyakan apakah pengirim benar-benar dari tim IT pusat.",
        "skor": 2
      }
    ],
    "pembahasan": "Literasi keamanan siber (cybersecurity awareness) sangat krusial bagi ASN. Tidak mengeklik tautan mencurigakan, memverifikasi ke tim IT resmi, melaporkan indikasi phishing, dan mengedukasi rekan sekitar melindungi keamanan data instansi secara menyeluruh (Skor 5)."
  },
  {
    "id": 25,
    "aspek": "TIK",
    "soal": "Anda bertugas menyusun laporan evaluasi bulanan yang menggabungkan data dari 15 unit kerja. Selama ini, setiap unit mengirimkan berkas spreadsheet secara terpisah lewat email, sehingga Anda sering menghabiskan waktu dua hari penuh hanya untuk menyalin, menyamakan format, dan memperbaiki kesalahan input manual. Langkah inovatif berbasis TIK yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengusulkan kepada pimpinan agar membeli perangkat lunak berbayar yang mahal untuk menangani pelaporan bulanan.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Merancang templat formulir atau lembar kerja kolaboratif daring yang terstandar dengan validasi input otomatis, menyosialisasikan cara pengisiannya ke 15 unit kerja, serta memastikan hak akses data tetap aman.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Meminta bantuan dua staf tambahan setiap akhir bulan untuk mempercepat proses penyalinan data manual.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Tetap mempertahankan cara lama namun meminta unit kerja mengirim data dua hari lebih awal agar Anda punya waktu menyalin.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Membuat rumus makro sederhana di komputer pribadi Anda sendiri untuk mempercepat penggabungan file yang masuk dari email.",
        "skor": 4
      }
    ],
    "pembahasan": "Pemanfaatan TIK yang efektif menekankan efisiensi proses, standardisasi, dan keamanan data. Membangun templat kolaboratif daring dengan validasi otomatis menghilangkan redundansi kerja manual dan meminimalkan human error (Skor 5)."
  },
  {
    "id": 26,
    "aspek": "TIK",
    "soal": "Untuk mempercepat penyelesaian draf laporan kajian kebijakan, seorang rekan kerja menyarankan agar Anda mengunggah seluruh dokumen data internal yang berisi identitas pribadi masyarakat dan data keuangan belum terpublikasi ke sebuah layanan kecerdasan buatan (AI) publik gratis agar segera dirangkum secara otomatis. Respons yang paling tepat Anda ambil adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengikuti saran rekan tersebut karena penggunaan AI merupakan bentuk adaptasi teknologi yang sangat efisien.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Menjelaskan risiko kebocoran data pribadi dan kerahasiaan instansi jika mengunggah data sensitif ke AI publik, lalu mengusulkan pemanfaatan AI hanya untuk membantu struktur penulisan atau analisis menggunakan data yang sudah dianonimkan/agregat umum sesuai pedoman keamanan informasi.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Menolak saran rekan tersebut dan memilih merangkum seluruh dokumen secara manual bersama-sama.",
        "skor": 4
      },
      {
        "label": "D",
        "text": "Menolak penggunaan AI sama sekali dalam pekerjaan kantor karena seluruh teknologi AI tidak aman.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Mengunggah sebagian data saja sambil menghapus nama lengkap warga agar tetap aman dan cepat selesai.",
        "skor": 3
      }
    ],
    "pembahasan": "Pemanfaatan teknologi mutakhir seperti AI harus diimbangi dengan kepatuhan pada perlindungan data pribadi (UU PDP) dan keamanan informasi instansi. Memanfaatkan AI secara bijak tanpa memasukkan data sensitif/pribadi adalah praktik TIK terbaik (Skor 5)."
  },
  {
    "id": 27,
    "aspek": "TIK",
    "soal": "Saat sedang melakukan presentasi penting secara daring (video conference) bersama pimpinan pusat dan mitra daerah, koneksi internet di ruang rapat kantor tiba-tiba terputus dan layar presentasi Anda membeku. Beberapa peserta mulai menanyakan apakah suara Anda masih terdengar. Sebagai penyaji materi, langkah taktis yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta rekan di samping Anda melanjutkan presentasi menggunakan perangkatnya sementara Anda memperbaiki jaringan.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Mematikan kamera dan melanjutkan berbicara sebisanya meski suara terputus-putus.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Segera beralih ke jaringan cadangan (tethering ponsel) untuk masuk kembali, menginformasikan kendala singkat melalui chat/moderator, serta mengirimkan file materi kepada moderator agar dapat dibantu tampilkan jika koneksi masih tidak stabil.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Meminta maaf lewat pesan singkat dan mengusulkan agar sesi presentasi Anda ditunda ke hari lain.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Menunggu jaringan Wi-Fi kantor kembali normal sambil terus mencoba menyambungkan ulang laptop tanpa memberi kabar.",
        "skor": 2
      }
    ],
    "pembahasan": "Kesiapan menghadapi kendala teknis (digital agility) mencakup penggunaan jalur cadangan (tethering), komunikasi proaktif dengan moderator, dan berbagi salinan materi agar agenda tetap berjalan mulus tanpa gangguan berarti (Skor 5)."
  },
  {
    "id": 28,
    "aspek": "TIK",
    "soal": "Anda melihat seorang rekan kerja sedang mengunggah swafoto di media sosial pribadinya dari dalam ruang kerja. Tanpa disadari, di layar komputer di belakangnya terpampang jelas dokumen rahasia negara berisi data daftar penerima bantuan beserta NIK warga. Sebagai rekan yang menyadari hal tersebut, tindakan yang paling tepat adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengingatkannya keesokan hari di kantor agar ke depan lebih berhati-hati saat mengambil foto di ruang kerja.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Mengambil tangkapan layar unggahan tersebut lalu langsung melaporkannya kepada atasan sebagai pelanggaran disiplin.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Menulis komentar di kolom unggahan media sosialnya agar ia segera menghapus foto tersebut karena melanggar aturan.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Segera menghubungi rekan tersebut secara pribadi dengan sopan untuk memberitahukan adanya data sensitif yang terekam di latar belakang, dan menyarankannya segera menghapus atau memburamkan bagian layar demi keamanan data.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Membiarkannya saja karena foto tersebut diunggah di akun media sosial pribadinya dan tulisannya mungkin terlalu kecil untuk dibaca.",
        "skor": 1
      }
    ],
    "pembahasan": "Menjaga keamanan informasi digital membutuhkan respons cepat namun tetap etis. Menghubungi secara personal secepatnya agar unggahan segera diturunkan/disensor mencegah kebocoran data meluas tanpa mempermalukan rekan di ruang publik (Skor 5)."
  },
  {
    "id": 29,
    "aspek": "TIK",
    "soal": "Pimpinan meminta Anda mempelajari sebuah perangkat lunak analisis data terbaru yang akan mulai digunakan seluruh instansi bulan depan. Namun, instansi belum menyediakan pelatihan resmi dan buku panduannya seluruhnya berbahasa Inggris dengan istilah teknis yang cukup rumit. Sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menyampaikan kepada pimpinan bahwa perangkat lunak tersebut terlalu sulit diterapkan tanpa adanya kursus bersertifikat.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Mempelajari fitur-fitur paling dasar saja secukupnya sambil berharap tidak mendapat tugas analisis yang rumit.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Menunggu hingga instansi menyediakan pelatihan resmi atau panduan berbahasa Indonesia agar tidak salah belajar.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Meminta rekan yang lebih fasih berbahasa Inggris untuk mempelajari terlebih dahulu lalu menjelaskannya kepada Anda.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Proaktif mempelajari perangkat lunak tersebut secara mandiri melalui dokumentasi resmi, tutorial daring, dan praktik langsung menggunakan data simulasi, lalu mendokumentasikan catatan penting agar dapat dibagikan kepada rekan tim.",
        "skor": 5
      }
    ],
    "pembahasan": "Kemandirian belajar teknologi (self-directed digital learning) dan kesediaan berbagi pengetahuan kepada tim merupakan ciri ASN adaptif di era transformasi digital (Skor 5)."
  },
  {
    "id": 30,
    "aspek": "TIK",
    "soal": "Unit kerja Anda mengelola situs web resmi informasi layanan masyarakat. Suatu hari, Anda menemukan bahwa beberapa informasi prosedur dan tarif retribusi di situs web tersebut sudah kedaluwarsa karena belum diperbarui sejak regulasi baru terbit tiga bulan lalu, meskipun itu bukan bagian langsung dari tugas utama Anda. Tindakan Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengumpulkan rincian informasi yang sudah berubah berdasarkan regulasi terbaru, lalu menyampaikannya secara konstruktif kepada tim pengelola web dan atasan terkait agar segera diperbarui demi akurasi informasi publik.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Mengirim pesan singkat kepada admin web bahwa ada beberapa data di situs yang sudah tidak sesuai regulasi baru.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Menyebutkan temuan tersebut secara sepintas saat makan siang bersama salah satu staf IT.",
        "skor": 3
      },
      {
        "label": "D",
        "text": "Menginformasikan kepada masyarakat yang bertanya langsung di loket bahwa informasi di situs web belum diperbarui.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Membiarkannya karena pengelolaan situs web adalah tanggung jawab penuh tim humas dan IT.",
        "skor": 1
      }
    ],
    "pembahasan": "Akurasi kanal informasi digital berdampak langsung pada kepercayaan masyarakat. Menginisiasi perbaikan dengan membawa data regulasi terbaru yang siap pakai membantu tim pengelola web melakukan pembaruan lebih cepat dan tepat (Skor 5)."
  },
  {
    "id": 31,
    "aspek": "Profesionalisme",
    "soal": "Anda sedang mengerjakan dua tugas penting yang tenggat waktunya sama-sama jatuh pada hari Jumat sore: pertama, menyusun laporan kinerja triwulan yang menjadi tanggung jawab utama Anda; kedua, membantu menyiapkan bahan presentasi mendadak dari atasan untuk rapat pimpinan pusat. Pada hari Kamis siang, Anda menyadari bahwa jika dikerjakan sendirian secara berurutan tanpa penyesuaian, salah satu tugas berisiko tidak optimal. Langkah paling profesional yang Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menolak permintaan bahan presentasi atasan secara halus karena laporan triwulan sudah dijadwalkan lebih dulu.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Memaksakan diri lembur hingga larut malam tanpa berkomunikasi dengan siapa pun meski kualitas hasil berisiko menurun karena kelelahan.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Mengerjakan bahan presentasi atasan terlebih dahulu dan membiarkan laporan triwulan terlambat tanpa pemberitahuan.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Memetakan skala prioritas dan estimasi waktu pengerjaan kedua tugas, lalu segera berkomunikasi secara jujur dengan atasan untuk menyepakati prioritas atau dukungan pembagian tugas sehingga keduanya selesai tepat waktu dengan kualitas terjaga.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Mengerjakan kedua tugas secara cepat dengan mengurangi kedalaman analisis agar keduanya selesai sebelum Jumat sore.",
        "skor": 3
      }
    ],
    "pembahasan": "Profesionalisme bukan berarti diam-diam memaksakan diri hingga kualitas turun atau mengorbankan salah satu tugas. Mengelola prioritas dan mengomunikasikan beban kerja secara proaktif dengan opsi solusi kepada atasan menjamin mutu dan ketepatan waktu (Skor 5)."
  },
  {
    "id": 32,
    "aspek": "Profesionalisme",
    "soal": "Setelah menyerahkan laporan analisis anggaran kepada atasan dan laporan tersebut sudah masuk agenda pembahasan rapat pimpinan besok pagi, Anda baru menyadari adanya kesalahan perhitungan pada salah satu tabel lampiran yang cukup memengaruhi angka proyeksi akhir. Tidak ada orang lain yang menyadari kesalahan tersebut saat ini. Sikap yang paling tepat Anda ambil adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menunggu rapat selesai, lalu jika tidak dibahas baru Anda perbaiki pada laporan periode berikutnya.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Segera memperbaiki perhitungan tersebut, melaporkan kesalahan secara jujur dan terbuka kepada atasan beserta versi revisinya sebelum rapat dimulai, serta melakukan evaluasi pribadi agar ketelitian meningkat.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Memperbaiki filenya diam-diam lalu menggantinya saat rapat sudah berlangsung jika ada yang menanyakan.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Membiarkannya saja dan berharap tidak ada peserta rapat yang memeriksa tabel lampiran secara detail.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Memberi tahu atasan bahwa ada sedikit kekeliruan data tanpa langsung membawa hasil perbaikan yang sudah siap.",
        "skor": 4
      }
    ],
    "pembahasan": "Integritas dan akuntabilitas profesional menuntut keberanian mengakui kesalahan segera setelah diketahui, disertai tanggung jawab membawa solusi perbaikan sebelum menimbulkan dampak keputusan yang keliru (Skor 5)."
  },
  {
    "id": 33,
    "aspek": "Profesionalisme",
    "soal": "Anda mendapat penugasan mendadak untuk mengikuti bimbingan teknis di luar kota selama tiga hari yang bertepatan dengan rencana liburan keluarga yang sudah Anda susun sejak sebulan lalu, meskipun tiket dan akomodasi masih bisa dijadwalkan ulang tanpa kerugian besar. Penugasan tersebut sangat strategis karena hanya Anda yang memahami substansi teknis program yang akan dibahas. Keputusan yang paling profesional adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Berpura-pura mengalami kendala kesehatan agar tidak terkesan menolak perintah atasan secara langsung.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Mencari rekan kerja lain agar bersedia menggantikan Anda meskipun ia belum memahami substansi programnya.",
        "skor": 4
      },
      {
        "label": "C",
        "text": "Menolak penugasan tersebut dengan alasan sudah mengajukan rencana cuti keluarga sejak jauh hari.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Menerima penugasan tersebut dengan penuh tanggung jawab, mengomunikasikan situasinya secara baik kepada keluarga untuk menjadwalkan ulang rencana liburan, serta mempersiapkan materi bimbingan teknis secara maksimal.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Menerima penugasan dengan berat hati dan meminta izin pulang lebih awal pada hari kedua agar tetap bisa berlibur.",
        "skor": 3
      }
    ],
    "pembahasan": "Ketika kepentingan dinas bersifat strategis dan tidak tergantikan sementara agenda pribadi masih dapat dijadwalkan ulang, mendahulukan tanggung jawab negara dengan sikap profesional dan komunikasi keluarga yang baik mencerminkan dedikasi tinggi (Skor 5)."
  },
  {
    "id": 34,
    "aspek": "Profesionalisme",
    "soal": "Dalam sebuah rapat evaluasi, atasan Anda memberikan kritik yang cukup tajam terhadap metode kerja yang Anda terapkan dalam proyek terakhir di hadapan rekan-rekan satu bidang. Anda merasa sebagian kritik tersebut kurang tepat karena ada faktor kendala lapangan yang belum diketahui atasan. Respons paling profesional yang Anda tunjukkan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mendengarkan seluruh masukan dengan kepala dingin dan sikap terbuka, mencatat poin perbaikan yang relevan, lalu menyampaikan klarifikasi data kendala lapangan secara objektif dan santun pada sesi tanggapan atau diskusi lanjutan.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Langsung memotong pembicaraan atasan untuk membela diri agar reputasi Anda tidak jatuh di depan rekan kerja.",
        "skor": 1
      },
      {
        "label": "C",
        "text": "Diam saja sepanjang rapat dengan raut wajah kesal lalu mengeluhkan sikap atasan kepada rekan kerja setelah rapat usai.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Menerima seluruh kritik tanpa memberikan informasi kendala lapangan agar tidak dianggap membantah atasan.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Mengangguk setuju di dalam rapat, lalu mengirimkan pesan panjang berisi pembelaan diri kepada atasan pada malam harinya.",
        "skor": 4
      }
    ],
    "pembahasan": "Kedewasaan emosional dalam profesionalisme tampak dari kemampuan menerima kritik tanpa defensif, memilah masukan yang membangun, dan menyampaikan fakta lapangan secara objektif dan santun (Skor 5)."
  },
  {
    "id": 35,
    "aspek": "Profesionalisme",
    "soal": "Seorang rekan kerja yang sangat dekat dengan Anda meminta bantuan agar Anda memanipulasi sedikit data kehadiran atau progres pekerjaannya pada laporan bulanan karena ia sedang mengalami masalah keluarga berat dan khawatir tunjangan kinerjanya dipotong. Sebagai pegawai yang menghargai persahabatan sekaligus aturan kerja, sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menolak dengan keras dan menegurnya bahwa permintaan seperti itu bisa membuatnya dilaporkan ke bagian kepegawaian.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Membantu mengubah data tersebut sekali ini saja atas dasar empati dan persahabatan yang sudah lama terjalin.",
        "skor": 1
      },
      {
        "label": "C",
        "text": "Memintanya meminta bantuan kepada pegawai lain saja karena Anda tidak ingin terlibat.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Menolak permintaan manipulasi data secara tegas namun penuh empati, menjelaskan risiko pelanggaran integritas bagi kedua pihak, serta menyarankannya mengajukan izin resmi atau mendiskusikan penyesuaian beban kerja kepada atasan.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Menolak secara halus namun menawarkan diri membantu menyelesaikan sebagian pekerjaannya yang tertunda agar laporan tetap akurat dan sesuai fakta.",
        "skor": 4
      }
    ],
    "pembahasan": "Profesionalisme menuntut ketegasan menjaga integritas data tanpa kehilangan empati. Menolak manipulasi secara santun sembari mengarahkan pada mekanisme resmi (izin/komunikasi dengan atasan) menjaga etika kerja dan tetap mendukung rekan secara benar (Skor 5)."
  },
  {
    "id": 36,
    "aspek": "Profesionalisme",
    "soal": "Anda ditempatkan pada posisi baru yang menuntut kemampuan penyusunan anggaran berbasis kinerja, padahal latar belakang pendidikan dan pengalaman Anda sebelumnya lebih banyak di bidang hukum administrasi. Beberapa tugas awal terasa sangat asing dan memakan waktu lebih lama dari biasanya. Sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta rekan satu tim yang berlatar belakang akuntansi untuk menangani bagian perhitungan sementara Anda fokus pada bagian redaksi.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Menerima tantangan tersebut sebagai peluang pengembangan kompetensi, aktif mempelajari regulasi penyusunan anggaran, berdiskusi dengan mentor atau rekan berpengalaman, dan mengevaluasi hasil kerja secara berkala.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Segera mengajukan permohonan pindah posisi kepada bagian kepegawaian karena merasa tidak sesuai dengan latar belakang ilmu Anda.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Mengerjakan tugas semampunya dengan menyalin format laporan tahun sebelumnya tanpa terlalu mendalami logika perhitungannya.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Mempelajari materi anggaran secara perlahan di waktu senggang sambil tetap menjalankan pekerjaan sesuai arahan atasan.",
        "skor": 4
      }
    ],
    "pembahasan": "Sikap pembelajar (growth mindset) dan komitmen meningkatkan kompetensi sesuai tuntutan jabatan adalah inti profesionalisme ASN. Proaktif belajar dari regulasi dan mentor mempercepat penguasaan tugas baru (Skor 5)."
  },
  {
    "id": 37,
    "aspek": "Profesionalisme",
    "soal": "Menjelang tahun politik pemilihan kepala daerah, seorang tokoh yang masih memiliki hubungan kekerabatan dengan Anda mencalonkan diri. Ia mengajak Anda membantu mengoordinasikan dukungan warga di lingkungan tempat tinggal Anda pada akhir pekan dengan dalih kegiatan tersebut dilakukan di luar jam kerja dan tidak memakai seragam dinas. Sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Membantu secara diam-diam di balik layar asalkan tidak tampil di depan umum atau media sosial.",
        "skor": 1
      },
      {
        "label": "B",
        "text": "Menolak ajakan tersebut dan mulai menjaga jarak dengan seluruh anggota keluarga besar hingga pemilihan selesai.",
        "skor": 3
      },
      {
        "label": "C",
        "text": "Ikut hadir dalam acara kampanyenya sekadar untuk menghormati keluarga tanpa ikut berbicara di panggung.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Menolak menjadi koordinator, tetapi tetap bersedia memberikan saran strategi komunikasi secara pribadi di rumah.",
        "skor": 4
      },
      {
        "label": "E",
        "text": "Menolak dengan santun dan tegas, menjelaskan bahwa sebagai ASN Anda wajib menjaga netralitas baik di dalam maupun di luar jam kerja sesuai peraturan perundang-undangan, serta tetap menjaga silaturahmi kekeluargaan secara wajar.",
        "skor": 5
      }
    ],
    "pembahasan": "Netralitas ASN merupakan prinsip profesionalisme mutlak yang berlaku 24 jam, termasuk di luar jam dinas dan tanpa seragam. Menolak secara santun dan tegas sembari menjaga silaturahmi secara proporsional adalah sikap paling tepat (Skor 5)."
  },
  {
    "id": 38,
    "aspek": "Profesionalisme",
    "soal": "Dalam sebuah kegiatan pengadaan barang dan jasa di instansi Anda, salah satu penyedia barang yang merupakan teman lama Anda menawarkan kerja sama informal: ia meminta informasi perkiraan harga penawaran peserta lain agar perusahaannya bisa menang, dan berjanji akan memberikan kualitas barang terbaik bagi instansi. Tindakan Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengabaikan pesannya dan memblokir nomor teleponnya tanpa memberikan penjelasan apa pun.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Memberikan kisaran umum saja tanpa angka pasti agar tetap terasa netral dan instansi mendapat barang berkualitas.",
        "skor": 1
      },
      {
        "label": "C",
        "text": "Menolak dengan tegas permintaan tersebut, menjaga kerahasiaan seluruh dokumen pengadaan sesuai ketentuan, mengingatkan bahwa seluruh peserta harus bersaing secara adil dan transparan, serta melaporkan indikasi intervensi tersebut sesuai prosedur jika berlanjut.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Menolak permintaan tersebut secara halus namun tetap menyarankan bagian mana dari proposal perusahaannya yang perlu diperbaiki.",
        "skor": 2
      },
      {
        "label": "E",
        "text": "Menolak dengan tegas sambil menegaskan bahwa semua peserta diperlakukan sama dalam sistem pengadaan elektronik.",
        "skor": 4
      }
    ],
    "pembahasan": "Menjaga integritas, kerahasiaan informasi jabatan, dan persaingan usaha yang sehat adalah wujud profesionalisme tertinggi. Penolakan tegas disertai kesiapan melaporkan upaya intervensi melindungi instansi dari praktik KKN (Skor 5)."
  },
  {
    "id": 39,
    "aspek": "Anti Radikalisme",
    "soal": "Anda tergabung dalam grup pesan alumni sekolah yang cukup aktif. Akhir-akhir ini, salah satu anggota grup sering membagikan artikel dan potongan video provokatif yang mempertanyakan keabsahan dasar negara Pancasila serta mengajak anggota grup untuk menolak sistem pemerintahan yang sah karena dianggap tidak sesuai dengan keyakinan tertentu. Sebagian anggota mulai terpancing berdebat keras. Sebagai ASN yang menjadi bagian dari grup tersebut, sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Memberikan tanggapan yang sejuk, objektif, dan mencerahkan mengenai pentingnya Pancasila sebagai konsensus pemersatu bangsa, mengajak grup menjaga ruang diskusi dari konten ekstremisme, serta melaporkan akun/konten berbahaya ke kanal resmi jika terus menyebarkan ajakan anti-NKRI.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Ikut membalas dengan kalimat yang keras dan menyudutkan pengirim pesan agar ia malu dan berhenti.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Mengabaikan pesan-pesan tersebut karena menganggapnya hanya luapan emosi pribadi di media sosial.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Langsung keluar dari grup tanpa memberikan respons apa pun agar tidak terlibat masalah hukum.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Mengingatkan admin grup secara pribadi agar menegur anggota tersebut karena melanggar tata tertib grup.",
        "skor": 4
      }
    ],
    "pembahasan": "Sikap anti radikalisme menuntut ketegasan ideologis yang dibalut komunikasi persuasif dan menyejukkan. Memberikan narasi pemersatu berbasis Pancasila dan memanfaatkan mekanisme pelaporan resmi bila ajakan anti-NKRI berlanjut adalah langkah paling tepat (Skor 5)."
  },
  {
    "id": 40,
    "aspek": "Anti Radikalisme",
    "soal": "Di lingkungan kantor Anda, terdapat seorang rekan kerja baru yang belakangan menunjukkan perubahan sikap mencolok: ia menolak mengikuti upacara bendera dengan alasan penghormatan bendera bertentangan dengan pemahamannya, sering mengisolasi diri dari rekan yang berbeda keyakinan, dan kerap menyebarkan selebaran kajian tertutup yang bernada intoleran di meja-meja pegawai. Langkah yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menjauhinya dan mengajak rekan-rekan lain untuk tidak lagi berkomunikasi dengannya di kantor.",
        "skor": 2
      },
      {
        "label": "B",
        "text": "Mengajak berdialog secara persuasif dan empatik tanpa menghakimi untuk memahami pemikirannya, sekaligus melaporkan indikasi penyebaran paham intoleran dan penolakan simbol negara tersebut kepada atasan atau unit pembinaan pegawai agar ditangani secara tepat.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Langsung melaporkan rekan tersebut kepada aparat penegak hukum tanpa berkoordinasi dengan pimpinan instansi terlebih dahulu.",
        "skor": 4
      },
      {
        "label": "D",
        "text": "Mengambil dan membuang seluruh selebaran yang ia bagikan di meja pegawai tanpa memberi tahu siapa pun.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Membiarkannya saja selama ia tetap menyelesaikan tugas-tugas administratifnya tepat waktu.",
        "skor": 1
      }
    ],
    "pembahasan": "Deteksi dini radikalisme di lingkungan ASN memadukan pendekatan persuasif/dialogis dengan pelaporan berjenjang kepada pimpinan/unit pembinaan. Mengisolasi justru memperburuk radikalisasi, sedangkan membiarkan berbahaya bagi keutuhan organisasi (Skor 5)."
  },
  {
    "id": 41,
    "aspek": "Anti Radikalisme",
    "soal": "Sebuah pesan berantai di aplikasi percakapan keluarga menyebarkan kabar bohong (hoaks) yang menuduh kelompok agama tertentu merusak rumah ibadah di daerah lain, lengkap dengan ajakan untuk melakukan aksi balasan dan boikot sosial. Beberapa anggota keluarga Anda yang berusia lanjut tampak percaya dan hampir meneruskan pesan tersebut ke grup warga sekitar. Tindakan yang paling tepat Anda lakukan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Segera memverifikasi fakta melalui sumber berita kredibel atau kanal cek fakta resmi, lalu meluruskan informasi tersebut di grup keluarga dengan bahasa yang santun dan penuh hormat sambil mengedukasi bahaya provokasi SARA.",
        "skor": 5
      },
      {
        "label": "B",
        "text": "Menegur pengirim pesan dengan nada tinggi karena telah menyebarkan berita bohong yang bisa memecah belah bangsa.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Membiarkannya saja agar tidak dianggap menggurui anggota keluarga yang lebih tua.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Menghapus pesan tersebut dari ponsel Anda sendiri agar tidak ikut menyebarkannya.",
        "skor": 3
      },
      {
        "label": "E",
        "text": "Meminta anggota keluarga tidak meneruskan pesan tersebut tanpa menjelaskan bukti faktanya.",
        "skor": 4
      }
    ],
    "pembahasan": "Hoaks bernuansa SARA merupakan bahan bakar utama konflik sosial dan radikalisme. Melakukan cek fakta dan meluruskan informasi secara santun di lingkar terdekat (keluarga) mencegah eskalasi kebencian secara efektif (Skor 5)."
  },
  {
    "id": 42,
    "aspek": "Anti Radikalisme",
    "soal": "Sebagai ketua panitia kegiatan pembinaan kepemudaan di tingkat kecamatan, Anda menerima usulan dari sekelompok warga untuk mengundang seorang penceramah yang populer di media sosial. Namun, setelah Anda telusuri rekam jejaknya, penceramah tersebut beberapa kali menyampaikan materi yang merendahkan kelompok lain dan menyiratkan penolakan terhadap keberagaman budaya lokal. Sikap Anda adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Tetap mengundangnya demi menghargai aspirasi warga, namun memintanya untuk tidak membahas topik sensitif.",
        "skor": 3
      },
      {
        "label": "B",
        "text": "Menyampaikan hasil penelusuran secara objektif dan bijak dalam musyawarah panitia, menjelaskan komitmen kegiatan pemerintah untuk merawat moderasi dan persatuan, serta mengusulkan alternatif narasumber yang inspiratif, moderat, dan menyejukkan.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Menolak usulan tersebut secara sepihak tanpa memberikan penjelasan kepada warga agar tidak memicu perdebatan.",
        "skor": 2
      },
      {
        "label": "D",
        "text": "Menerima usulan tersebut karena popularitas penceramah akan membuat jumlah peserta kegiatan membludak.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Menyerahkan keputusan sepenuhnya kepada camat agar Anda tidak disalahkan oleh kelompok warga pengusul.",
        "skor": 4
      }
    ],
    "pembahasan": "Pencegahan radikalisme mencakup kurasi narasumber dalam kegiatan publik. Menyampaikan pertimbangan secara objektif dan menawarkan alternatif narasumber yang moderat menjaga persatuan sekaligus menghargai proses musyawarah (Skor 5)."
  },
  {
    "id": 43,
    "aspek": "Anti Radikalisme",
    "soal": "Saat sedang berdiskusi santai di ruang istirahat kantor, seorang rekan melontarkan pernyataan bahwa aksi kekerasan atas nama ideologi tertentu yang baru saja diberitakan di televisi bisa dimaklumi sebagai bentuk perlawanan terhadap ketidakadilan. Pernyataan tersebut membuat suasana ruangan menjadi hening dan tidak nyaman. Sebagai ASN, respons yang paling tepat Anda sampaikan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Menyetujui sebagian pendapatnya tentang adanya ketidakadilan, lalu menyarankan agar ia tidak membicarakan hal tersebut di kantor.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Menyampaikan dengan tenang namun tegas bahwa ketidakadilan harus diperjuangkan melalui jalur hukum dan konstitusional, sedangkan segala bentuk kekerasan dan teror tidak dapat dibenarkan dengan alasan apa pun karena bertentangan dengan nilai kemanusiaan dan hukum negara.",
        "skor": 5
      },
      {
        "label": "C",
        "text": "Mengalihkan topik pembicaraan ke urusan pekerjaan agar suasana kembali cair tanpa membahas pernyataannya.",
        "skor": 3
      },
      {
        "label": "D",
        "text": "Diam saja karena menganggap setiap orang memiliki kebebasan berpendapat di negara demokrasi.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Memarahinya di depan rekan lain karena pemikirannya sangat berbahaya dan tidak pantas dimiliki seorang pegawai negeri.",
        "skor": 2
      }
    ],
    "pembahasan": "Pembenaran terhadap kekerasan (justifikasi teror) adalah indikator awal paham radikal yang tidak boleh dibiarkan. Menegaskan secara tenang dan berwibawa bahwa kekerasan tidak pernah bisa dibenarkan serta mengarahkan pada jalur konstitusional adalah sikap anti radikalisme yang tepat (Skor 5)."
  },
  {
    "id": 44,
    "aspek": "Anti Radikalisme",
    "soal": "Anda adalah pengurus karang taruna sekaligus ASN di lingkungan tempat tinggal Anda. Belakangan Anda mendengar kabar bahwa ada sekelompok pendatang baru yang mengadakan pertemuan tertutup secara rutin pada malam hari di sebuah rumah kontrakan dan melarang warga sekitar mengetahui aktivitas mereka, sehingga memicu kecurigaan sekaligus gosip liar di kalangan warga yang berpotensi memicu aksi main hakim sendiri. Langkah paling bijak yang Anda ambil adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Meminta ketua RT setempat untuk segera mengusir para pendatang baru tersebut demi ketenangan lingkungan.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Mengabaikan kabar tersebut karena setiap warga memiliki hak privasi untuk mengadakan pertemuan di rumah kontrakan.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Mengajak pemuda setempat untuk langsung mendatangi rumah kontrakan tersebut malam itu juga dan membubarkan pertemuan mereka.",
        "skor": 1
      },
      {
        "label": "D",
        "text": "Berkoordinasi dengan ketua RT/RW, tokoh masyarakat, serta Bhabinkamtibmas/Babinsa setempat untuk melakukan pendekatan dan pendataan warga secara persuasif sesuai prosedur, sekaligus menenangkan warga agar tidak terprovokasi melakukan tindakan main hakim sendiri.",
        "skor": 5
      },
      {
        "label": "E",
        "text": "Menyebarkan informasi kecurigaan tersebut di grup WhatsApp kelurahan agar seluruh warga lebih waspada.",
        "skor": 3
      }
    ],
    "pembahasan": "Kewaspadaan dini terhadap potensi aktivitas mencurigakan harus dijalankan melalui jalur resmi (RT/RW dan aparat kewilayahan) dengan tetap menjaga ketertiban hukum serta mencegah tindakan main hakim sendiri oleh warga (Skor 5)."
  },
  {
    "id": 45,
    "aspek": "Anti Radikalisme",
    "soal": "Instansi Anda menyelenggarakan program sosialisasi wawasan kebangsaan dan penguatan nilai-nilai Pancasila bagi pegawai milenial dan generasi Z. Namun, beberapa pegawai muda mengeluhkan bahwa format acara ceramah satu arah terasa membosankan dan kurang relevan dengan tantangan keseharian mereka di era digital. Sebagai bagian dari tim penyelenggara, inovasi yang paling tepat Anda usulkan adalah...",
    "opsi": [
      {
        "label": "A",
        "text": "Mengundang pemengaruh (influencer) terkenal untuk mengisi sesi hiburan di sela-sela ceramah wawasan kebangsaan.",
        "skor": 4
      },
      {
        "label": "B",
        "text": "Tetap menggunakan format ceramah panjang namun mewajibkan absensi ketat dan kuis berhadiah agar peserta tetap menyimak.",
        "skor": 2
      },
      {
        "label": "C",
        "text": "Mengemas kegiatan secara interaktif melalui diskusi studi kasus nyata di media sosial, simulasi penangkalan hoaks/intoleransi digital, serta kolaborasi proyek kampanye moderasi kreatif yang melibatkan langsung pegawai muda.",
        "skor": 5
      },
      {
        "label": "D",
        "text": "Mengganti seluruh kegiatan tatap muka dengan pengiriman modul bacaan PDF tentang Pancasila melalui email.",
        "skor": 1
      },
      {
        "label": "E",
        "text": "Mempersingkat durasi ceramah menjadi setengah jam saja agar peserta tidak merasa bosan.",
        "skor": 3
      }
    ],
    "pembahasan": "Penguatan ideologi Pancasila dan anti radikalisme bagi generasi muda jauh lebih efektif jika bersifat partisipatif, kontekstual dengan dunia digital, dan berorientasi aksi nyata—bukan sekadar indoktrinasi satu arah (Skor 5)."
  }
];
