import { ModuleData } from './types';

export const dcsData: ModuleData = {
  A: {
    id: 'A',
    title: 'TECHNOLOGY',
    notes: [
      'Technology merujuk kepada peralatan, perkakasan dan aplikasi digital yang memudahkan urusan harian.',
      'Peranti Input: Tetikus, papan kekunci, pengimbas.',
      'Peranti Output: Monitor, pencetak, pembesar suara.',
      'Storan: Cakera keras, pemacu kilat, storan awan (Cloud Storage).'
    ],
    examples: [
      'Contoh peranti mudah alih: Telefon pintar dan tablet.',
      'Contoh perisian: Pelayar web, pemproses kata, perisian pembentangan.'
    ],
    questions: [
      // MCQ (6)
      {
        id: 'A1',
        type: 'mcq',
        prompt: 'Manakah antara berikut merupakan peranti input?',
        options: [
          { id: 'a', text: 'Monitor' },
          { id: 'b', text: 'Pencetak' },
          { id: 'c', text: 'Pengimbas' },
          { id: 'd', text: 'Pembesar suara' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'A2',
        type: 'mcq',
        prompt: 'Apakah kegunaan utama storan awan (Cloud Storage)?',
        options: [
          { id: 'a', text: 'Mencetak dokumen' },
          { id: 'b', text: 'Menyimpan data di internet' },
          { id: 'c', text: 'Mempercepatkan kelajuan internet' },
          { id: 'd', text: 'Mengimbas gambar' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'A3',
        type: 'mcq',
        prompt: 'Perisian manakah yang paling sesuai untuk membuat pembentangan slaid?',
        options: [
          { id: 'a', text: 'Microsoft PowerPoint' },
          { id: 'b', text: 'Microsoft Excel' },
          { id: 'c', text: 'Adobe Photoshop' },
          { id: 'd', text: 'Google Docs' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'A4',
        type: 'mcq',
        prompt: 'Apakah fungsi utama sistem pengoperasian (Operating System)?',
        options: [
          { id: 'a', text: 'Melayari internet sahaja' },
          { id: 'b', text: 'Menguruskan perkakasan dan perisian komputer' },
          { id: 'c', text: 'Menghantar e-mel' },
          { id: 'd', text: 'Membuat rekaan grafik' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'A5',
        type: 'mcq',
        prompt: 'Manakah antara berikut adalah contoh rangkaian kawasan tempatan (LAN)?',
        options: [
          { id: 'a', text: 'Internet seluruh dunia' },
          { id: 'b', text: 'Rangkaian komputer di dalam makmal sekolah' },
          { id: 'c', text: 'Sistem satelit' },
          { id: 'd', text: 'Rangkaian menara telekomunikasi' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'A6',
        type: 'mcq',
        prompt: 'Apakah peranti yang digunakan untuk menghubungkan komputer ke internet?',
        options: [
          { id: 'a', text: 'Monitor' },
          { id: 'b', text: 'Modem/Router' },
          { id: 'c', text: 'Tetikus' },
          { id: 'd', text: 'Pencetak' }
        ],
        correctAnswer: 'b'
      },
      // Add & Drop / Matching (4)
      {
        id: 'A7',
        type: 'matching',
        prompt: 'Padankan peranti dengan fungsinya.',
        pairs: [
          { id: 'p1', item: 'Mikrofon', match: 'Merakam bunyi' },
          { id: 'p2', item: 'Pencetak', match: 'Menghasilkan salinan keras' },
          { id: 'p3', item: 'Pemacu Kilat', match: 'Menyimpan fail mudah alih' },
          { id: 'p4', item: 'Monitor', match: 'Memaparkan visual' }
        ]
      },
      {
        id: 'A8',
        type: 'matching',
        prompt: 'Padankan jenis perisian dengan contohnya.',
        pairs: [
          { id: 's1', item: 'Pelayar Web', match: 'Google Chrome' },
          { id: 's2', item: 'Pemproses Kata', match: 'Microsoft Word' },
          { id: 's3', item: 'Satu Sistem Operasi', match: 'Windows 11' },
          { id: 's4', item: 'Hamparan Elektronik', match: 'Google Sheets' }
        ]
      },
      {
        id: 'A9',
        type: 'matching',
        prompt: 'Padankan situasi dengan teknologi yang paling sesuai.',
        pairs: [
          { id: 't1', item: 'Belajar secara maya', match: 'Google Meet' },
          { id: 't2', item: 'Mencari maklumat', match: 'Enjin Carian' },
          { id: 't3', item: 'Menghantar surat digital', match: 'E-mel' },
          { id: 't4', item: 'Menyimpan gambar banyak', match: 'Storan Awan' }
        ]
      },
      {
        id: 'A10',
        type: 'matching',
        prompt: 'Padankan simbol dengan maksudnya.',
        pairs: [
          { id: 'sy1', item: 'Wi-Fi', match: 'Rangkaian Tanpa Wayar' },
          { id: 'sy2', item: 'Bluetooth', match: 'Sambungan Jarak Dekat' },
          { id: 'sy3', item: 'USB', match: 'Sambungan Peranti' },
          { id: 'sy4', item: 'Refresh', match: 'Muat Semula Halaman' }
        ]
      }
    ],
    answers: {
      A1: 'c', A2: 'b', A3: 'a', A4: 'b', A5: 'b', A6: 'b',
      A7: ['Merakam bunyi', 'Menghasilkan salinan keras', 'Menyimpan fail mudah alih', 'Memaparkan visual'],
      A8: ['Google Chrome', 'Microsoft Word', 'Windows 11', 'Google Sheets'],
      A9: ['Google Meet', 'Enjin Carian', 'E-mel', 'Storan Awan'],
      A10: ['Rangkaian Tanpa Wayar', 'Sambungan Jarak Dekat', 'Sambungan Peranti', 'Muat Semula Halaman']
    }
  },
  B: {
    id: 'B',
    title: 'DIGITAL CITIZENSHIP',
    notes: [
      'Digital Citizenship adalah norma tingkah laku yang sesuai dan bertanggungjawab berkaitan penggunaan teknologi.',
      'Etika Siber: Menghormati orang lain, tidak menggunakan kata-kata kesat.',
      'Keselamatan Digital: Melindungi kata laluan, tidak berkongsi maklumat peribadi.',
      'Jejak Digital: Segala aktiviti yang kita tinggalkan di internet.'
    ],
    examples: [
      'Contoh etika: Memberi komen yang membina di media sosial.',
      'Contoh keselamatan: Menggunakan pengesahan dua faktor (2FA).'
    ],
    questions: [
      // MCQ (6)
      {
        id: 'B1',
        type: 'mcq',
        prompt: 'Apakah yang dimaksudkan dengan "Jejak Digital"?',
        options: [
          { id: 'a', text: 'Kesan jari pada skrin telefon' },
          { id: 'b', text: 'Rekod aktiviti seseorang di internet' },
          { id: 'c', text: 'Laluan kabel internet di bawah tanah' },
          { id: 'd', text: 'Sejarah pembelian komputer' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'B2',
        type: 'mcq',
        prompt: 'Antara berikut, manakah ciri kata laluan yang kuat?',
        options: [
          { id: 'a', text: 'Nama sendiri dan tarikh lahir' },
          { id: 'b', text: '12345678' },
          { id: 'c', text: 'Gabungan huruf, nombor dan simbol' },
          { id: 'd', text: 'Perkataan "password"' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'B3',
        type: 'mcq',
        prompt: 'Apakah tindakan terbaik jika anda menerima mesej berunsur buli siber?',
        options: [
          { id: 'a', text: 'Sematkan mesej tersebut dan balas dengan lebih kasar' },
          { id: 'b', text: 'Diamkan diri dan jangan beritahu sesiapa' },
          { id: 'c', text: 'Simpan bukti dan laporkan kepada orang dewasa yang dipercayai' },
          { id: 'd', text: 'Padamkan akaun media sosial terus' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'B4',
        type: 'mcq',
        prompt: 'Mengapa kita tidak digalakkan berkongsi lokasi masa nyata (real-time location) di internet?',
        options: [
          { id: 'a', text: 'Menghabiskan bateri telefon' },
          { id: 'b', text: 'Melambatkan kelajuan internet' },
          { id: 'c', text: 'Menjejaskan keselamatan diri' },
          { id: 'd', text: 'Ia melanggar undang-undang hak cipta' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'B5',
        type: 'mcq',
        prompt: 'Apakah maksud "Netiket"?',
        options: [
          { id: 'a', text: 'Kelajuan internet' },
          { id: 'b', text: 'Etika atau adab semasa berkomunikasi di internet' },
          { id: 'c', text: 'Satu jenama komputer' },
          { id: 'd', text: 'Teknik menangkap ikan menggunakan jaring digital' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'B6',
        type: 'mcq',
        prompt: 'Manakah antara berikut merupakan maklumat peribadi yang perlu dirahsiakan?',
        options: [
          { id: 'a', text: 'Warna kegemaran' },
          { id: 'b', text: 'Nombor kad pengenalan' },
          { id: 'c', text: 'Hobi waktu lapang' },
          { id: 'd', text: 'Nama kucing peliharaan' }
        ],
        correctAnswer: 'b'
      },
      // Scenario-based (4)
      {
        id: 'B7',
        type: 'scenario',
        prompt: 'Ali melihat rakannya berkongsi berita palsu tentang peperiksaan sekolah di kumpulan WhatsApp. Apa tindakan Ali?',
        options: [
          { id: 'a', text: 'Turut tular berita tersebut agar semua orang tahu' },
          { id: 'b', text: 'Menegur rakannya secara peribadi dan meminta dia mengesahkan fakta dahulu' },
          { id: 'c', text: 'Keluar dari kumpulan WhatsApp tersebut tanpa kata' },
          { id: 'd', text: 'Ketawakan rakannya di dalam kumpulan' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'B8',
        type: 'scenario',
        prompt: 'Seorang orang asing meminta gambar rumah dan alamat anda melalui permainan video dalam talian. Apa yang patut anda lakukan?',
        options: [
          { id: 'a', text: 'Berikan sahaja kerana dia nampak peramah' },
          { id: 'b', text: 'Beri alamat palsu untuk kenakan dia' },
          { id: 'c', text: 'Jangan berikan dan sekat (block) pengguna tersebut' },
          { id: 'd', text: 'Minta gambar rumah dia pula sebagai pertukaran' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'B9',
        type: 'scenario',
        prompt: 'Anda ingin memuat turun gambar dari internet untuk kerja sekolah. Bagaimana cara terbaik untuk menghormati "Digital Citizenship"?',
        options: [
          { id: 'a', text: 'Ambil gambar tanpa memberitahu sesiapa' },
          { id: 'b', text: 'Nyatakan sumber atau kredit kepada pemilik asal gambar' },
          { id: 'c', text: 'Sunting gambar sehingga tidak nampak seperti asal' },
          { id: 'd', text: 'Mengaku gambar itu anda yang lukis' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'B10',
        type: 'scenario',
        prompt: 'Adik anda baru mendapat tablet dan mahu mendaftar akaun media sosial. Sebagai abang/kakak yang tahu tentang "Digital Citizenship", anda patut...',
        options: [
          { id: 'a', text: 'Biarkan dia buat sendiri agar dia belajar' },
          { id: 'b', text: 'Bantu dia tetapkan tetapan privasi yang paling ketat' },
          { id: 'c', text: 'Beritahu dia internet itu bahaya dan sorokkan tabletnya' },
          { id: 'd', text: 'Suruh dia guna nama penuh dan alamat rumah' }
        ],
        correctAnswer: 'b'
      }
    ],
    answers: {
      B1: 'b', B2: 'c', B3: 'c', B4: 'c', B5: 'b', B6: 'b',
      B7: 'b', B8: 'c', B9: 'b', B10: 'b'
    }
  },
  C: {
    id: 'C',
    title: 'COGNITIVE',
    notes: [
      'Cognitive dalam DCS melibatkan kemahiran berfikir secara kritikal dan penyelesaian masalah.',
      'Sains Komputer: Mengenali corak (Pattern Recognition), leraian (Decomposition), dan algoritma.',
      'Pemikiran Komputasional: Proses mental untuk merancang penyelesaian yang boleh dilaksanakan oleh manusia atau mesin.'
    ],
    examples: [
      'Leraian: Memecahkan masalah besar (membina robot) kepada bahagian kecil (kaki, tangan, badan).',
      'Algoritma: Langkah demi langkah untuk membancuh teh.'
    ],
    questions: [
      // MCQ (5)
      {
        id: 'C1',
        type: 'mcq',
        prompt: 'Apakah yang dimaksudkan dengan "Leraian" (Decomposition)?',
        options: [
          { id: 'a', text: 'Menggabungkan semua masalah menjadi satu' },
          { id: 'b', text: 'Memecahkan masalah besar kepada bahagian-bahagian kecil' },
          { id: 'c', text: 'Mengabaikan masalah yang sukar' },
          { id: 'd', text: 'Mencari persamaan antara dua masalah' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'C2',
        type: 'mcq',
        prompt: 'Dalam pemikiran komputasional, "Pengecaman Corak" membantu kita...',
        options: [
          { id: 'a', text: 'Melukis gambar yang cantik' },
          { id: 'b', text: 'Melihat persamaan dalam masalah yang berbeza untuk menyelesaikannya dengan lebih efisien' },
          { id: 'c', text: 'Menghafal semua jawapan' },
          { id: 'd', text: 'Membeli komputer yang lebih mahal' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'C3',
        type: 'mcq',
        prompt: 'Seorang murid sedang menyusun langkah-langkah untuk membersihkan kelas. Apakah teknik pemikiran komputasional yang digunakan?',
        options: [
          { id: 'a', text: 'Peniskalaan' },
          { id: 'b', text: 'Algoritma' },
          { id: 'c', text: 'Leraian' },
          { id: 'd', text: 'Semua di atas' }
        ],
        correctAnswer: 'd'
      },
      {
        id: 'C4',
        type: 'mcq',
        prompt: 'Apakah tujuan utama "Peniskalaan" (Abstraction)?',
        options: [
          { id: 'a', text: 'Menambah lebih banyak butiran yang tidak penting' },
          { id: 'b', text: 'Memberi tumpuan kepada maklumat penting dan mengabaikan maklumat yang tidak relevan' },
          { id: 'c', text: 'Menjadikan masalah lebih rumit' },
          { id: 'd', text: 'Melukis gambar abstrak' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'C5',
        type: 'mcq',
        prompt: 'Manakah antara berikut adalah contoh algoritma dalam kehidupan seharian?',
        options: [
          { id: 'a', text: 'Resipi memasak nasi lemak' },
          { id: 'b', text: 'Cara membasuh tangan yang betul' },
          { id: 'c', text: 'Langkah-langkah memasang perabot' },
          { id: 'd', text: 'Semua di atas' }
        ],
        correctAnswer: 'd'
      },
      // Ordering/Logic (5)
      {
        id: 'C6',
        type: 'ordering',
        prompt: 'Susun langkah algoritma "Membuat Roti Bakar" dengan betul.',
        options: [
          { id: '1', text: 'Sapukan marjerin dan kaya' },
          { id: '2', text: 'Masukkan roti ke dalam pembakar' },
          { id: '3', text: 'Sediakan dua keping roti' },
          { id: '4', text: 'Tunggu roti masak dan keluar dari pembakar' }
        ],
        correctAnswer: ['3', '2', '4', '1']
      },
      {
        id: 'C7',
        type: 'ordering',
        prompt: 'Susun langkah kitaran hidup rama-rama dengan betul mengikut urutan.',
        options: [
          { id: '1', text: 'Pupa (Kepompong)' },
          { id: '2', text: 'Telur' },
          { id: '3', text: 'Rama-rama dewasa' },
          { id: '4', text: 'Larva (Beluntas)' }
        ],
        correctAnswer: ['2', '4', '1', '3']
      },
      {
        id: 'C8',
        type: 'ordering',
        prompt: 'Susun langkah logik untuk menyelesaikan tugasan sekolah menggunakan tablet.',
        options: [
          { id: '1', text: 'Hantar tugasan melalui Google Classroom' },
          { id: '2', text: 'Baca arahan dari cikgu' },
          { id: '3', text: 'Cari maklumat di internet' },
          { id: '4', text: 'Tulis jawapan dalam Google Docs' }
        ],
        correctAnswer: ['2', '3', '4', '1']
      },
      {
        id: 'C9',
        type: 'ordering',
        prompt: 'Susun langkah mencuci tangan mengikut garis panduan kesihatan.',
        options: [
          { id: '1', text: 'Bilas dengan air bersih' },
          { id: '2', text: 'Lumur sabun dan gosok tapak tangan' },
          { id: '3', text: 'Basahkan tangan dengan air' },
          { id: '4', text: 'Keringkan dengan tuala bersih' }
        ],
        correctAnswer: ['3', '2', '1', '4']
      },
      {
        id: 'C10',
        type: 'ordering',
        prompt: 'Susun langkah untuk "Login" ke e-mel sekolah.',
        options: [
          { id: '1', text: 'Masukkan kata laluan' },
          { id: '2', text: 'Buka pelayar web' },
          { id: '3', text: 'Klik butang "Sign In"' },
          { id: '4', text: 'Taip alamat e-mel' }
        ],
        correctAnswer: ['2', '4', '1', '3']
      }
    ],
    answers: {
      C1: 'b', C2: 'b', C3: 'd', C4: 'b', C5: 'd',
      C6: ['3', '2', '4', '1'], C7: ['2', '4', '1', '3'], C8: ['2', '3', '4', '1'], C9: ['3', '2', '1', '4'], C10: ['2', '4', '1', '3']
    }
  },
  D: {
    id: 'D',
    title: 'MINI UJIAN',
    questions: [
      {
        id: 'D1',
        type: 'mcq',
        prompt: 'Manakah antara berikut adalah peranti output?',
        options: [
          { id: 'a', text: 'Tetikus' },
          { id: 'b', text: 'Pembesar Suara' },
          { id: 'c', text: 'Mikrofon' },
          { id: 'd', text: 'Papan Kekunci' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'D2',
        type: 'mcq',
        prompt: 'Apakah kesan jika kita tidak menjaga "Jejak Digital" kita dengan baik?',
        options: [
          { id: 'a', text: 'Komputer akan rosak' },
          { id: 'b', text: 'Boleh menjejaskan reputasi diri di masa hadapan' },
          { id: 'c', text: 'Internet akan menjadi perlahan' },
          { id: 'd', text: 'Skrin telefon akan calar' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'D3',
        type: 'scenario',
        prompt: 'Anda mendapat e-mel yang mengatakan anda menang hadiah RM10,000 dan perlu klik satu pautan. Apakah tindakan anda?',
        options: [
          { id: 'a', text: 'Klik pautan tersebut segera' },
          { id: 'b', text: 'Kongsi kepada kawan-kawan' },
          { id: 'c', text: 'Padamkan e-mel tersebut kerana ia berkemungkinan phishing' },
          { id: 'd', text: 'Balas e-mel tersebut untuk tanya maklumat lanjut' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'D4',
        type: 'mcq',
        prompt: 'Teknik "Peniskalaan" (Abstraction) digunakan untuk...',
        options: [
          { id: 'a', text: 'Menambah warna pada komputer' },
          { id: 'b', text: 'Mempermudahkan masalah dengan mengambil perkara penting sahaja' },
          { id: 'c', text: 'Membuat masalah menjadi lebih panjang' },
          { id: 'd', text: 'Mencari kesalahan ejaan' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'D5',
        type: 'ordering',
        prompt: 'Susun langkah untuk mematikan komputer (Shut Down) dengan betul.',
        options: [
          { id: '1', text: 'Klik butang "Shut Down"' },
          { id: '2', text: 'Tutup semua fail yang terbuka' },
          { id: '3', text: 'Tunggu sehingga skrin menjadi gelap' },
          { id: '4', text: 'Klik butang "Start"' }
        ],
        correctAnswer: ['2', '4', '1', '3']
      },
      {
        id: 'D6',
        type: 'matching',
        prompt: 'Padankan kategori dengan keterangannya.',
        pairs: [
          { id: 'k1', item: 'Technology', match: 'Perkakasan dan Perisian' },
          { id: 'k2', item: 'Digital Citizenship', match: 'Etika dan Keselamatan' },
          { id: 'k3', item: 'Cognitive', match: 'Leraian dan Algoritma' }
        ]
      },
      {
        id: 'D7',
        type: 'mcq',
        prompt: 'Mengapa kita perlu menghormati hak cipta di internet?',
        options: [
          { id: 'a', text: 'Supaya kita tidak kena denda' },
          { id: 'b', text: 'Untuk menghargai usaha pencipta asal' },
          { id: 'c', text: 'Kerana ia adalah sebahagian daripada Digital Citizenship' },
          { id: 'd', text: 'Semua di atas' }
        ],
        correctAnswer: 'd'
      },
      {
        id: 'D8',
        type: 'scenario',
        prompt: 'Anda sedang bermain game online dan ada pemain lain mengejek anda. Apa tindakan terbaik?',
        options: [
          { id: 'a', text: 'Maki dia semula' },
          { id: 'b', text: 'Senyap dan teruskan main' },
          { id: 'c', text: 'Gunakan fungsi "Mute" atau "Block" dan teruskan fokus bermain' },
          { id: 'd', text: 'Berhenti main dan menangis' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'D9',
        type: 'mcq',
        prompt: 'Apakah peranti yang paling sesuai untuk mengimbas dokumen kertas menjadi fail digital?',
        options: [
          { id: 'a', text: 'Keyboard' },
          { id: 'b', text: 'Printer' },
          { id: 'c', text: 'Scanner' },
          { id: 'd', text: 'Projector' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'D10',
        type: 'ordering',
        prompt: 'Susun langkah untuk membuat panggilan video.',
        options: [
          { id: '1', text: 'Tunggu kawan menjawab' },
          { id: '2', text: 'Buka aplikasi panggilan video' },
          { id: '3', text: 'Cari nama kawan dalam senarai' },
          { id: '4', text: 'Klik butang ikon kamera' }
        ],
        correctAnswer: ['2', '3', '4', '1']
      }
    ],
    answers: {
      D1: 'b', D2: 'b', D3: 'c', D4: 'b', D5: ['2', '4', '1', '3'],
      D6: ['Perkakasan dan Perisian', 'Etika dan Keselamatan', 'Leraian dan Algoritma'],
      D7: 'd', D8: 'c', D9: 'c', D10: ['2', '3', '4', '1']
    }
  }
};
