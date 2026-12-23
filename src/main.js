import './style.css';

// ==========================================
// 1. DATA DESTINASI & ARTIKEL BLOG
// ==========================================
const destinationsData = [
    {
        id: 'komodo',
        name: 'Taman Nasional Komodo',
        location: 'Labuan Bajo, Nusa Tenggara Timur',
        category: 'Pantai & Bahari',
        rating: '4.9',
        price: 150000,
        coords: [-8.55, 119.48],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Padar_Island.jpg?width=1000',
        fallbackImage: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1000&q=80',
        description: 'Kawasan konservasi Situs Warisan Dunia UNESCO yang menjadi habitat asli kadal purba Komodo (Varanus komodoensis). Selain trekking melihat komodo liar bersama ranger resmi, kawasan ini menawarkan perpaduan perbukitan savana eksotis, pantai berpasir merah muda, serta perairan biru jernih untuk island hopping dan snorkeling bersama pari manta.',
        highlights: [
            'Trekking bukit ikonik Pulau Padar dengan panorama tiga teluk',
            'Berenang & bersantai di Pink Beach (pasir merah muda alami)',
            'Pengamatan satwa liar Komodo di Pulau Komodo & Pulau Rinca',
            'Snorkeling bersama pari manta di Manta Point & Taka Makassar'
        ],
        bestTime: 'April – November (musim kemarau), mulai berlayar pukul 06.00 WITA.',
        facilities: 'Dermaga wisata, pemandu ranger resmi, pos informasi, area istirahat, sewa alat snorkeling & kapal phinisi.'
    },
    {
        id: 'raja-ampat',
        name: 'Kepulauan Raja Ampat',
        location: 'Papua Barat Daya',
        category: 'Hidden Gems',
        rating: '5.0',
        price: 250000,
        coords: [-0.23, 130.52],
        image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1000&q=80',
        fallbackImage: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1000&q=80',
        description: 'Gugusan lebih dari 1.500 pulau kecil dan laguna karst di jantung Segitiga Terumbu Karang dunia. Raja Ampat menyimpan lebih dari 75% spesies koral dunia dan ribuan jenis ikan tropis, lengkap dengan pemandangan gardu pandang Piaynemo, laguna biru Wayag, serta desa pesisir yang ramah dan asri.',
        highlights: [
            'Gardu pandang Puncak Piaynemo & Telaga Bintang berbentuk bintang',
            'Snorkeling & diving di perairan super jernih Desa Wisata Arborek',
            'Eksplorasi laguna karst ikonik Wayag & Pasir Timbul Mansuar',
            'Melihat langsung burung Cenderawasih di hutan Sawinggrai'
        ],
        bestTime: 'Oktober – April (gelombang tenang), aktivitas laut 07.00 – 16.00 WIT.',
        facilities: 'Homestay tepi laut, dermaga speed boat, penyewaan alat diving/snorkeling, pemandu lokal, warung kuliner laut.'
    },
    {
        id: 'bromo',
        name: 'Gunung Bromo & Lautan Pasir',
        location: 'Probolinggo, Jawa Timur',
        category: 'Pegunungan & Alam',
        rating: '4.8',
        price: 75000,
        coords: [-7.9425, 112.953],
        image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80',
        fallbackImage: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80',
        description: 'Bagian dari Taman Nasional Bromo Tengger Semeru yang terkenal dengan pemandangan matahari terbit dramatis di atas lautan awan. Pengunjung dapat menjelajahi kaldera pasir luas menggunakan Jeep 4x4, mendaki tangga menuju bibir kawah aktif, hingga berfoto di hamparan hijau Bukit Teletubbies.',
        highlights: [
            'Berburu golden sunrise dari Penanjakan 1, Bukit Kingkong, atau Seruni Point',
            'Petualangan Jeep 4x4 melintasi Lautan Pasir & Pasir Berbisik',
            'Mendaki 250 anak tangga menuju bibir Kawah Gunung Bromo',
            'Berkunjung ke Pura Luhur Poten & padang savana Bukit Teletubbies'
        ],
        bestTime: 'Mei – September (langit cerah), berangkat sunrise pukul 03.00 WIB.',
        facilities: 'Sewa Jeep 4x4 & kuda, penyewaan jaket tebal, pos tiket online, warung kopi hangat, musala & toilet umum.'
    },
    {
        id: 'borobudur',
        name: 'Candi Borobudur',
        location: 'Magelang, Jawa Tengah',
        category: 'Budaya & Sejarah',
        rating: '4.9',
        price: 50000,
        coords: [-7.6079, 110.2038],
        image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80',
        fallbackImage: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80',
        description: 'Monumen candi Buddha terbesar di dunia peninggalan Dinasti Syailendra abad ke-9 yang dikelilingi lanskap hijau Perbukitan Menoreh. Kawasan taman wisata ini menghadirkan 2.672 panel relief kisah filosofis, 504 arca Buddha, stupa lonceng raksasa, serta museum sejarah kapal Samudra Raksa.',
        highlights: [
            'Menyusuri pelataran & struktur stupa ikonik Candi Borobudur (dengan sandal Upanat)',
            'Tur sejarah membaca relief Karmawibhangga & Lalitavistara bersama pemandu',
            'Mengunjungi Museum Karmawibhangga & Museum Kapal Samudra Raksa',
            'Berfoto dengan latar Perbukitan Menoreh & wisata desa sekitar naik VW Safari'
        ],
        bestTime: 'Buka setiap hari pukul 06.30 – 17.00 WIB (paling nyaman pagi hari 07.00 – 09.30).',
        facilities: 'Pemandu wisata berlisensi, sandal khusus Upanat, shuttle mobil listrik, museum, sentra kuliner & oleh-oleh.'
    },
    {
        id: 'uluwatu',
        name: 'Pantai & Tebing Uluwatu',
        location: 'Badung, Bali',
        category: 'Pantai & Bahari',
        rating: '4.8',
        price: 60000,
        coords: [-8.8291, 115.0849],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kuta_Bali_Indonesia_Pura-Luhur-Uluwatu-03.jpg?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Uluwatu_Temple_Cliff,_Bali.jpg?width=1000',
        description: 'Kawasan tebing kapur megah setinggi 70 meter yang menghadap langsung ke Samudra Hindia di ujung selatan Bali. Destinasi ini memadukan wisata religi di Pura Luhur Uluwatu, pertunjukan kolosal Tari Kecak & Api saat matahari terbenam, serta deretan pantai berombak kelas dunia di sekitarnya.',
        highlights: [
            'Menikmati sunset dramatis dari jalur tebing Pura Luhur Uluwatu',
            'Menonton pertunjukan Tari Kecak & Api di amfiteater terbuka tepi laut',
            'Surfing & bersantai di Pantai Suluban, Pantai Padang-Padang, dan Single Fin',
            'Menyusuri jalur pejalan kaki berpanorama samudra & hutan kecil sekitar pura'
        ],
        bestTime: 'Buka 07.00 – 19.00 WITA; datang pukul 16.30 WITA untuk sunset & Tari Kecak.',
        facilities: 'Amfiteater Tari Kecak, peminjaman kain sarung/selendang pura, parkir luas, kafe tebing, toilet & toko suvenir.'
    },
    {
        id: 'dieng',
        name: 'Dataran Tinggi Dieng',
        location: 'Wonosobo & Banjarnegara, Jawa Tengah',
        category: 'Hidden Gems',
        rating: '4.7',
        price: 45000,
        coords: [-7.2067, 109.9056],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Telaga_Warna_in_The_Dieng_Plateau.jpg?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arjuna_Temple_Complex_in_the_Dieng_Plateau.jpg?width=1000',
        description: 'Dataran tinggi vulkanik di ketinggian 2.000 mdpl yang dijuluki "Negeri di Atas Awan". Dieng menyuguhkan perpaduan lengkap wisata alam, sejarah, dan budaya: mulai dari danau berkilau warna-warni, kawah belerang aktif, kompleks candi Hindu tertua di Jawa, hingga kuliner hangat khas pegunungan.',
        highlights: [
            'Golden Sunrise Bukit Sikunir & panorama Danau dari Batu Ratapan Angin',
            'Telaga Warna & Telaga Pengilon yang airnya berubah warna karena pantulan belerang',
            'Kompleks Candi Arjuna peninggalan abad ke-7 & Kawah Sikidang',
            'Mencicipi kuliner khas Mie Ongklok, Tempe Kemul, dan manisan Carica'
        ],
        bestTime: 'Juli – Agustus (udara dingin & potensi embun upas), buka 05.00 – 17.00 WIB.',
        facilities: 'Homestay & penginapan hangat, gardu pandang, jembatan kayu kawah, warung kuliner lokal, area parkir & musala.'
    },
    {
        id: 'kawah-ijen',
        name: 'Kawah Ijen & Blue Fire',
        location: 'Banyuwangi, Jawa Timur',
        category: 'Pegunungan & Alam',
        rating: '4.9',
        price: 100000,
        coords: [-8.0584, 114.2422],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kawah_Ijen_crater_lake.jpg?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kawah_Ijen_crater.jpg?width=1000',
        description: 'Taman Wisata Alam Kawah Ijen merupakan salah satu dari hanya dua tempat di dunia yang memiliki fenomena api biru (Blue Fire) abadi dari pembakaran gas belerang. Setelah fajar menyingsing, pengunjung akan disambut pemandangan danau kawah asam berwarna hijau toska yang megah dan pepohonan mati yang fotogenik.',
        highlights: [
            'Menyaksikan langsung fenomena langka Blue Fire di dini hari',
            'Panorama danau kawah hijau toska terbesar di dunia saat matahari terbit',
            'Berfoto di spot pohon eksotis puncak kawah & jalur trekking Paltuding',
            'Melihat aktivitas tradisional penambang belerang & suvenir ukiran belerang'
        ],
        bestTime: 'Pendakian dibuka pukul 02.00 – 12.00 WIB (musim kemarau April – Oktober terbaik).',
        facilities: 'Pos Paltuding, penyewaan masker gas & headlamp, jasa ojek troli (taksi gunung), pemandu lokal, warung & klinik.'
    },
    {
        id: 'kuliner-malioboro',
        name: 'Malioboro & Pasar Beringharjo',
        location: 'Yogyakarta, DI Yogyakarta',
        category: 'Kuliner & Belanja',
        rating: '4.8',
        price: 35000,
        coords: [-7.7926, 110.3658],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Malioboro_Street,_Yogyakarta.JPG?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Malioboro_jogja.jpg?width=1000',
        description: 'Koridor ikonik jantung Kota Yogyakarta yang hidup dari pagi hingga larut malam. Di sini pengunjung bisa berburu kuliner legendaris mulai dari gudeg, sate kere, hingga kopi joss angkringan, sekaligus berbelanja batik tulis, blangkon, kerajinan perak, dan oleh-oleh khas di Pasar Beringharjo serta Teras Malioboro.',
        highlights: [
            'Wisata kuliner Gudeg, Sate Kere, Pecel Senggol, Wedang Ronde & Angkringan',
            'Belanja kain batik, kebaya, dan kerajinan tangan di Pasar Beringharjo',
            'Jalan santai di jalur pedestrian luas sambil menikmati musisi jalanan & andong',
            'Berfoto di kawasan Titik Nol Kilometer & Benteng Vredeburg'
        ],
        bestTime: 'Pasar Beringharjo 08.30 – 17.00 WIB; suasana Malioboro paling ramai 16.00 – 22.00 WIB.',
        facilities: 'Jalur pedestrian ramah pejalan kaki, Teras Malioboro, halte TransJogja, becak & andong wisata, ATM & toilet.'
    },
    {
        id: 'kuliner-braga',
        name: 'Kawasan Kuliner Braga & Cibadak',
        location: 'Bandung, Jawa Barat',
        category: 'Kuliner & Belanja',
        rating: '4.7',
        price: 40000,
        coords: [-6.9175, 107.6093],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Braga_Street_Bandung.JPG?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jl_Braga_Street_Sign_in_Bandung.jpg?width=1000',
        description: 'Kombinasi kawasan heritage bergaya Art Deco Eropa di Jalan Braga dan pusat kuliner malam paling legendaris di Jalan Cibadak. Cocok untuk wisata santai sore hingga malam sambil menikmati kopi artisan, toko roti klasik sejak 1929, galeri lukisan jalanan, serta puluhan tenant street food khas Bandung.',
        highlights: [
            'Berfoto di bangunan heritage Art Deco & galeri lukisan seniman Jalan Braga',
            'Mencicipi pastry klasik Toko Roti Sumber Hidangan & kedai kopi lokal',
            'Berburu jajanan malam di Cibadak Culinary Night (ronde, martabak, bola ubi, bakmi)',
            'Menikmati Braga Bebas Kendaraan (akhir pekan) & mampir ke Museum Konferensi Asia Afrika'
        ],
        bestTime: 'Braga nyaman mulai pukul 15.00 WIB; Cibadak Culinary Night buka 18.00 – 23.30 WIB.',
        facilities: 'Trotoar estetik & bangku taman, kafe & restoran beragam, area parkir gedung, musala & akses mudah transportasi.'
    },
    {
        id: 'desa-penglipuran',
        name: 'Desa Wisata Penglipuran',
        location: 'Bangli, Bali',
        category: 'Desa Wisata',
        rating: '4.9',
        price: 50000,
        coords: [-8.4220, 115.3593],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Desa_Penglipuran_01.jpg?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Desa_Wisata_Panglipuran.jpg?width=1000',
        description: 'Desa adat tradisional Bali yang diakui dunia sebagai salah satu desa terbersih dan Best Tourism Village UNWTO. Setiap rumah memiliki gerbang angkul-angkul yang seragam, jalan utama bebas kendaraan bermotor, dikelilingi 45 hektar hutan bambu sejuk, serta menawarkan interaksi langsung dengan kehidupan budaya warga lokal.',
        highlights: [
            'Menyusuri jalan utama desa bebas polusi dengan gerbang tradisional seragam',
            'Berfoto & menyewa pakaian adat Bali di pekarangan rumah warga',
            'Menjelajahi Hutan Bambu Penglipuran yang rindang & Pura Penataran',
            'Mencicipi minuman herbal khas "Loloh Cemcem" & jajanan tradisional Bali'
        ],
        bestTime: 'Buka setiap hari pukul 08.15 – 18.30 WITA (pagi hari paling tenang untuk foto).',
        facilities: 'Area parkir terpadu, penyewaan busana adat Bali, sentra kerajinan anyaman bambu, homestay warga & toilet bersih.'
    },
    {
        id: 'wae-rebo',
        name: 'Desa Adat Wae Rebo',
        location: 'Manggarai, Nusa Tenggara Timur',
        category: 'Desa Wisata',
        rating: '5.0',
        price: 125000,
        coords: [-8.7692, 120.2839],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wae_rebo_village,_Ruteng,_NTT,_Indonesia.jpg?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kampung_Wae_Rebo.jpg?width=1000',
        description: 'Perkampungan adat terpencil di lembah pegunungan berketinggian 1.200 mdpl yang hanya dapat dicapai dengan trekking menembus hutan tropis sekitar 2–3 jam. Wae Rebo terkenal dengan tujuh rumah adat kerucut beratap lontar bernama Mbaru Niang, ritual penyambutan Waelu, serta kopi organik Flores yang ditanam langsung oleh warga.',
        highlights: [
            'Menginap & merasakan hangatnya kebersamaan di rumah adat Mbaru Niang',
            'Mengikuti upacara adat penyambutan tamu (Waelu) oleh tetua desa',
            'Menikmati kabut pagi di lembah pegunungan & langit penuh bintang (stargazing)',
            'Menyeruput kopi arabika Flores asli & melihat tenun ikat tradisional warga'
        ],
        bestTime: 'April – Oktober (jalur trekking kering); disarankan menginap 1 malam di desa.',
        facilities: 'Rumah tamu adat Mbaru Niang, makan tradisional 3x sehari, pemandu trekking Desa Denge, air bersih pegunungan.'
    },
    {
        id: 'taman-safari',
        name: 'Taman Safari Indonesia Cisarua',
        location: 'Bogor, Jawa Barat',
        category: 'Edukasi & Keluarga',
        rating: '4.8',
        price: 185000,
        coords: [-6.7160, 106.9502],
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Taman_Safari_Indonesia.JPG?width=1000',
        fallbackImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Taman_Safari_main_gate.JPG?width=1000',
        description: 'Lembaga konservasi satwa dan taman rekreasi edukatif terbesar di kawasan sejuk Puncak, Bogor. Pengunjung dapat berinteraksi langsung dengan lebih dari 2.500 satwa dari lima benua melalui perjalanan Safari Journey, mengunjungi Istana Panda di puncak bukit, hingga menikmati berbagai wahana keluarga dan edukasi satwa.',
        highlights: [
            'Safari Journey keliling habitat terbuka satwa (singa, jerapah, zebra, gajah)',
            'Mengunjungi Istana Panda Indonesia untuk melihat Giant Panda & Red Panda',
            'Menonton 8+ pertunjukan edukasi satwa (lumba-lumba, burung pemangsa, gajah)',
            'Baby Zoo, Air Terjun Curug Jaksa, serta 20+ wahana rekreasi anak & keluarga'
        ],
        bestTime: 'Buka setiap hari pukul 08.30 – 17.00 WIB (tersedia Safari Malam tiap Sabtu).',
        facilities: 'Bus safari wisata, area parkir luas, restoran & foodcourt tematik, klinik, musala, stroller & kursi roda.'
    }
];

const blogData = [
    {
        id: 'packing-tips',
        tag: 'Tips Packing',
        title: 'Checklist Barang Wajib Dibawa Saat Island Hopping & Wisata Alam',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Hindari koper kepenuhan dengan panduan packing praktis agar perjalananmu tetap ringan dan nyaman.',
        content: 'Pilih pakaian berbahan cepat kering (quick-dry), bawa dry bag anti air untuk melindungi ponsel serta kamera dari percikan ombak, gunakan sunblock ramah terumbu karang, dan siapkan obat pribadi serta powerbank. Pastikan juga menyimpan salinan digital tiket dan itinerary di perangkatmu.'
    },
    {
        id: 'kuliner-lokal',
        tag: 'Kuliner Nusantara',
        title: 'Berburu Kuliner Autentik Daerah Tanpa Menguras Budget',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Cara cerdas menemukan warung makan lokal favorit warga setempat yang ramah di kantong.',
        content: 'Cobalah berjalan sedikit keluar dari kawasan wisata utama untuk menemukan warung makan rumahan atau pasar pagi tradisional. Selain harganya lebih bersahabat, cita rasa bumbunya cenderung lebih autentik dan mendukung langsung ekonomi pelaku UMKM lokal.'
    },
    {
        id: 'itinerary-hack',
        tag: 'Perencanaan',
        title: 'Strategi Menyusun Itinerary Harian Agar Tidak Kelelahan di Jalan',
        image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
        excerpt: 'Atur waktu tempuh antar-destinasi dan sisakan jeda santai agar liburan terasa lebih bermakna.',
        content: 'Kelompokkan destinasi yang berada di satu jalur geografis pada hari yang sama agar waktu tidak habis di perjalanan. Batasi maksimal 2 hingga 3 destinasi utama per hari dan beri waktu cadangan untuk istirahat, makan siang, serta menikmati suasana sekitar.'
    }
];

const defaultReviewsData = {
    komodo: [
        {
            id: 'rev-komodo-1',
            author: 'Raka Pratama',
            rating: 5,
            date: '12 Nov 2026',
            comment: 'Trekking pagi di Pulau Padar pemandangannya luar biasa! Wajib pakai sepatu nyaman dan bawa air minum cukup.'
        },
        {
            id: 'rev-komodo-2',
            author: 'Siti Aulia',
            rating: 5,
            date: '28 Okt 2026',
            comment: 'Air laut di Pink Beach super jernih, pemandu lokalnya ramah dan informatif saat melihat komodo.'
        }
    ],
    'raja-ampat': [
        {
            id: 'rev-raja-1',
            author: 'Dimas Saputra',
            rating: 5,
            date: '05 Des 2026',
            comment: 'Piaynemo benar-benar seperti surga nyata. Snorkeling di sekitar dermaga saja terumbu karangnya sudah sangat indah.'
        },
        {
            id: 'rev-raja-2',
            author: 'Nadia Kusuma',
            rating: 5,
            date: '19 Nov 2026',
            comment: 'Perjalanan cukup panjang tapi langsung terbayar lunas begitu sampai di gugusan pulau karstnya.'
        }
    ],
    bromo: [
        {
            id: 'rev-bromo-1',
            author: 'Fajar Nugroho',
            rating: 5,
            date: '02 Des 2026',
            comment: 'Sunrise dari Penanjakan tidak pernah gagal! Jangan lupa bawa jaket tebal dan masker untuk debu lautan pasir.'
        },
        {
            id: 'rev-bromo-2',
            author: 'Laras Putri',
            rating: 4,
            date: '14 Nov 2026',
            comment: 'Pemandangan kaldera dan kawahnya megah banget, cuma akhir pekan agak ramai jadi lebih baik datang lebih awal.'
        }
    ],
    borobudur: [
        {
            id: 'rev-boro-1',
            author: 'Hendro Wijaya',
            rating: 5,
            date: '22 Nov 2026',
            comment: 'Lingkungan candi sangat rapi dan bersih. Sangat direkomendasikan pakai pemandu supaya paham cerita reliefnya.'
        },
        {
            id: 'rev-boro-2',
            author: 'Mei Lin',
            rating: 5,
            date: '09 Nov 2026',
            comment: 'Datang jam 7 pagi udaranya masih sejuk dan cahaya matahari cocok sekali untuk foto.'
        }
    ],
    uluwatu: [
        {
            id: 'rev-ulu-1',
            author: 'Bagas Mahendra',
            rating: 5,
            date: '01 Des 2026',
            comment: 'Sunset di atas tebing Uluwatu ditambah pertunjukan Tari Kecak bikin pengalaman ke Bali makin berkesan.'
        },
        {
            id: 'rev-ulu-2',
            author: 'Tari Wulandari',
            rating: 4,
            date: '17 Nov 2026',
            comment: 'View samuderanya keren banget, hanya perlu hati-hati menjaga kacamata dan barang kecil dari monyet sekitar pura.'
        }
    ],
    dieng: [
        {
            id: 'rev-dieng-1',
            author: 'Arif Rahman',
            rating: 5,
            date: '29 Nov 2026',
            comment: 'Telaga Warna dan Bukit Sikunir wajib masuk itinerary! Udara dinginnya segar sekali, cocok buat healing.'
        },
        {
            id: 'rev-dieng-2',
            author: 'Dewi Kartika',
            rating: 4,
            date: '10 Nov 2026',
            comment: 'Kuliner mie ongklok dan carica di sekitar Dieng enak-enak dan harganya sangat terjangkau.'
        }
    ],
    'kawah-ijen': [
        {
            id: 'rev-ijen-1',
            author: 'Gilang Ramadhan',
            rating: 5,
            date: '04 Des 2026',
            comment: 'Melihat langsung Blue Fire jam 3 pagi benar-benar pengalaman seumur hidup! Jangan lupa sewa masker gas di pos pendakian.'
        },
        {
            id: 'rev-ijen-2',
            author: 'Intan Permata',
            rating: 5,
            date: '21 Nov 2026',
            comment: 'Jalurnya menanjak tapi cukup lebar. Pemandangan danau kawah saat matahari terbit sangat menakjubkan.'
        }
    ],
    'kuliner-malioboro': [
        {
            id: 'rev-malio-1',
            author: 'Rina Marlina',
            rating: 5,
            date: '06 Des 2026',
            comment: 'Sore sampai malam jalan santai di Malioboro sambil kulineran gudeg dan wedang ronde selalu bikin kangen Jogja.'
        },
        {
            id: 'rev-malio-2',
            author: 'Budi Santoso',
            rating: 5,
            date: '25 Nov 2026',
            comment: 'Belanja batik di Beringharjo pilihan motifnya lengkap dan harganya ramah di kantong.'
        }
    ],
    'kuliner-braga': [
        {
            id: 'rev-braga-1',
            author: 'Vina Oktaviani',
            rating: 5,
            date: '03 Des 2026',
            comment: 'Spot foto vintage di Jalan Braga keren banget, lalu malamnya lanjut berburu jajanan hangat di Cibadak.'
        },
        {
            id: 'rev-braga-2',
            author: 'Reza Pahlevi',
            rating: 4,
            date: '18 Nov 2026',
            comment: 'Banyak kafe nyaman dan kuliner khas Sunda. Akhir pekan agak padat jadi enak datang sore hari.'
        }
    ],
    'desa-penglipuran': [
        {
            id: 'rev-pengli-1',
            author: 'Putu Mahendra',
            rating: 5,
            date: '07 Des 2026',
            comment: 'Desanya benar-benar bersih, tenang, dan tertata rapi tanpa kendaraan bermotor di jalan utama. Wajib coba loloh cemcem!'
        },
        {
            id: 'rev-pengli-2',
            author: 'Ayu Lestari',
            rating: 5,
            date: '24 Nov 2026',
            comment: 'Hutan bambu di belakang desa sangat sejuk dan fotogenik. Cocok untuk wisata budaya yang santai.'
        }
    ],
    'wae-rebo': [
        {
            id: 'rev-wae-1',
            author: 'Kevin Wijaya',
            rating: 5,
            date: '01 Des 2026',
            comment: 'Trekking sekitar 3 jam terbayar lunas begitu kabut membuka dan 7 rumah Mbaru Niang terlihat. Kopi hangat sambutannya juara!'
        },
        {
            id: 'rev-wae-2',
            author: 'Melisa Tan',
            rating: 5,
            date: '15 Nov 2026',
            comment: 'Pengalaman menginap bersama warga lokal sangat hangat dan autentik. Langit bintang malam harinya luar biasa.'
        }
    ],
    'taman-safari': [
        {
            id: 'rev-safari-1',
            author: 'Dian Anggraini',
            rating: 5,
            date: '08 Des 2026',
            comment: 'Anak-anak senang sekali bisa memberi makan jerapah dan melihat panda langsung. Fasilitas edukasinya sangat lengkap.'
        },
        {
            id: 'rev-safari-2',
            author: 'Hendra Gunawan',
            rating: 5,
            date: '20 Nov 2026',
            comment: 'Cocok banget untuk liburan keluarga. Datang pagi supaya tidak macet di jalur Puncak dan sempat menonton semua pertunjukan satwa.'
        }
    ]
};

// ==========================================
// 2. STATE APLIKASI
// ==========================================
let itineraryItems = JSON.parse(localStorage.getItem('ne_itinerary')) || [
    {
        id: Date.now() + 1,
        day: 'Hari 1',
        time: '08:30',
        title: 'Taman Nasional Komodo',
        cost: 150000,
        note: 'Bawa topi, kacamata hitam, dan air minum'
    },
    {
        id: Date.now() + 2,
        day: 'Hari 2',
        time: '10:00',
        title: 'Candi Borobudur',
        cost: 50000,
        note: 'Datang pagi agar cuaca lebih sejuk'
    }
];
let bookedTickets = JSON.parse(localStorage.getItem('ne_tickets')) || [];
let userReviews = JSON.parse(localStorage.getItem('ne_reviews')) || {};
let customPackages = JSON.parse(localStorage.getItem('ne_custom_packages')) || [];
let adminDestinations = JSON.parse(localStorage.getItem('ne_admin_destinations')) || [];
if (Array.isArray(adminDestinations) && adminDestinations.length > 0) {
    destinationsData.unshift(...adminDestinations);
}
let selectedPackageDestIds = [];
let currentUser = JSON.parse(localStorage.getItem('ne_user')) || null;
let authMode = 'login';
let currentDayFilter = 'Semua';
let currentCategoryFilter = 'Semua';
let selectedReviewRating = 5;
let leafletMap = null;

function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getDestinationReviews(destId) {
    const custom = Array.isArray(userReviews[destId]) ? userReviews[destId] : [];
    const defaults = defaultReviewsData[destId] || [];
    return [...custom, ...defaults];
}

function getDestinationRatingSummary(destId) {
    const dest = destinationsData.find(d => d.id === destId);
    const reviews = getDestinationReviews(destId);
    if (reviews.length === 0) {
        return { average: dest ? dest.rating : '5.0', count: 0 };
    }
    const sum = reviews.reduce((acc, rev) => acc + Number(rev.rating || 0), 0);
    return {
        average: (sum / reviews.length).toFixed(1),
        count: reviews.length
    };
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const isError = type === 'error';
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-semibold transition-all ${
        isError
            ? 'bg-rose-600 text-white border-rose-500'
            : 'bg-slate-900 text-white border-emerald-500/40'
    }`;
    toast.innerHTML = `
        <i data-lucide="${isError ? 'alert-circle' : 'check-circle-2'}" class="w-4 h-4 shrink-0 ${isError ? 'text-white' : 'text-emerald-400'}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 250);
    }, 3000);
}

// ==========================================
// 3. KATALOG DESTINASI & PENCARIAN
// ==========================================
function renderDestinations(items) {
    const grid = document.getElementById('destinations-grid');
    const countEl = document.getElementById('destinations-result-count');
    if (countEl) {
        const shown = items ? items.length : 0;
        countEl.textContent = `Menampilkan ${shown} dari ${destinationsData.length} destinasi`;
    }
    if (!grid) return;

    if (!items || items.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-14 bg-white rounded-3xl border border-slate-200">
                <p class="font-display font-bold text-lg text-slate-800">Destinasi tidak ditemukan</p>
                <p class="text-sm text-slate-500 mt-1">Coba kata kunci lain atau pilih kategori "Semua".</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = items.map(dest => {
        const summary = getDestinationRatingSummary(dest.id);
        return `
        <article class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div class="relative h-52 overflow-hidden">
                <img src="${dest.image}"
                     onerror="this.src='${dest.fallbackImage}'"
                     alt="${dest.name}"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-white text-xs font-semibold">
                    ${dest.category}
                </span>
                <span class="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-800 text-xs font-bold flex items-center gap-1 shadow">
                    <i data-lucide="star" class="w-3.5 h-3.5 text-amber-500 fill-amber-500"></i>
                    <span>${summary.average}</span>
                    <span class="text-[11px] font-medium text-slate-400">(${summary.count})</span>
                </span>
            </div>

            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                    <div class="text-xs text-slate-500 flex items-center gap-1 mb-1">
                        <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-600"></i>
                        <span>${dest.location}</span>
                    </div>
                    <h3 class="font-display font-bold text-lg text-slate-900 mb-2">${dest.name}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-4">${dest.description}</p>
                </div>

                <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                        <span class="text-[11px] text-slate-400 block">Tiket Masuk</span>
                        <span class="font-display font-extrabold text-base text-emerald-700">${formatRupiah(dest.price)}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="openDetailModal('${dest.id}')" class="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-600 text-slate-700 hover:text-emerald-700 text-xs font-bold transition-colors">
                            Detail & Peta
                        </button>
                        <button onclick="openBookingModal('${dest.id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">
                            Pesan
                        </button>
                    </div>
                </div>
            </div>
        </article>
    `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
}

function applyCategoryAndSearch(category = 'Semua', keyword = '') {
    currentCategoryFilter = category;
    const cleanKeyword = keyword.trim().toLowerCase();
    const filtered = destinationsData.filter(item => {
        const matchCat = category === 'Semua' || item.category === category;
        const matchText =
            !cleanKeyword ||
            item.name.toLowerCase().includes(cleanKeyword) ||
            item.location.toLowerCase().includes(cleanKeyword) ||
            item.category.toLowerCase().includes(cleanKeyword);
        return matchCat && matchText;
    });

    renderDestinations(filtered);
}

function executeQuickSearch() {
    const keyword = document.getElementById('hero-search-input')?.value || '';
    const category = document.getElementById('hero-category-select')?.value || 'Semua';

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const isActive = btn.dataset.cat === category;
        btn.className = isActive
            ? 'filter-btn active px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white shadow-sm transition-all'
            : 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-600 hover:bg-emerald-50 border border-slate-200 transition-all';
    });

    applyCategoryAndSearch(category, keyword);
    document.getElementById('destinasi')?.scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const cat = btn.dataset.cat;
        const keyword = document.getElementById('hero-search-input')?.value || '';

        document.querySelectorAll('.filter-btn').forEach(b => {
            b.className = 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-600 hover:bg-emerald-50 border border-slate-200 transition-all';
        });
        btn.className = 'filter-btn active px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white shadow-sm transition-all';

        applyCategoryAndSearch(cat, keyword);
    });
});

// ==========================================
// 4. MODAL DETAIL & PETA LEAFLET
// ==========================================
function openDetailModal(destId) {
    const dest = destinationsData.find(d => d.id === destId);
    if (!dest) return;

    const modal = document.getElementById('detail-modal');
    const imgEl = document.getElementById('modal-img');
    imgEl.src = dest.image;
    imgEl.onerror = () => { imgEl.src = dest.fallbackImage; };
    imgEl.alt = dest.name;

    const summary = getDestinationRatingSummary(dest.id);
    document.getElementById('modal-category').textContent = dest.category;
    document.getElementById('modal-rating').innerHTML = `<i data-lucide="star" class="w-3.5 h-3.5 text-amber-500 fill-amber-500"></i> ${summary.average} (${summary.count} ulasan)`;
    document.getElementById('modal-title').textContent = dest.name;
    document.getElementById('modal-location').innerHTML = `<i data-lucide="map-pin" class="w-4 h-4 text-emerald-600"></i> ${dest.location}`;
    document.getElementById('modal-price').textContent = formatRupiah(dest.price);
    document.getElementById('modal-desc').textContent = dest.description;

    const extraBox = document.getElementById('modal-extra-details');
    const highlightsEl = document.getElementById('modal-highlights');
    const bestTimeEl = document.getElementById('modal-best-time');
    const facilitiesEl = document.getElementById('modal-facilities');

    if (extraBox && highlightsEl && bestTimeEl && facilitiesEl) {
        const highlights = Array.isArray(dest.highlights) && dest.highlights.length > 0
            ? dest.highlights
            : [
                `Eksplorasi daya tarik utama ${dest.name}`,
                `Spot foto & wisata populer di kawasan ${dest.location}`,
                `Cocok untuk kategori ${dest.category}`
            ];
        highlightsEl.innerHTML = highlights.map(item => `
            <li class="flex items-start gap-2">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>
                <span>${escapeHtml(item)}</span>
            </li>
        `).join('');
        bestTimeEl.textContent = dest.bestTime || 'Buka setiap hari pukul 08.00 – 17.00 waktu setempat.';
        facilitiesEl.textContent = dest.facilities || 'Area parkir, pos informasi wisata, spot foto, kuliner lokal & fasilitas umum.';
        extraBox.classList.remove('hidden');
    }

    document.getElementById('review-dest-id').value = dest.id;
    document.getElementById('review-author').value = currentUser ? currentUser.name : '';
    document.getElementById('review-comment').value = '';
    setReviewRating(5);
    renderReviews(dest.id);

    const scrollContainer = document.getElementById('detail-modal-scroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;

    document.getElementById('modal-add-itin-btn').onclick = () => {
        addDestinationToItinerary(dest.id);
        closeDetailModal();
    };
    document.getElementById('modal-book-btn').onclick = () => {
        closeDetailModal();
        openBookingModal(dest.id);
    };

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
        if (window.L) {
            if (leafletMap) {
                leafletMap.remove();
            }
            leafletMap = window.L.map('map-container').setView(dest.coords, 11);
            window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(leafletMap);
            window.L.marker(dest.coords).addTo(leafletMap).bindPopup(dest.name).openPopup();
        }
    }, 100);
}

function closeDetailModal() {
    const modal = document.getElementById('detail-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==========================================
// 4B. ULASAN & KOMENTAR DESTINASI
// ==========================================
const ratingLabels = {
    1: '1/5 Kurang',
    2: '2/5 Cukup',
    3: '3/5 Bagus',
    4: '4/5 Puas',
    5: '5/5 Sangat Puas'
};

function setReviewRating(star) {
    selectedReviewRating = Math.min(5, Math.max(1, Number(star) || 5));
    document.querySelectorAll('.review-star-btn').forEach(btn => {
        const val = Number(btn.dataset.star);
        const icon = btn.querySelector('svg, i');
        if (val <= selectedReviewRating) {
            btn.classList.add('text-amber-500');
            btn.classList.remove('text-slate-300');
            if (icon) icon.classList.add('fill-amber-400');
        } else {
            btn.classList.remove('text-amber-500');
            btn.classList.add('text-slate-300');
            if (icon) icon.classList.remove('fill-amber-400');
        }
    });
    const labelEl = document.getElementById('review-rating-text');
    if (labelEl) labelEl.textContent = ratingLabels[selectedReviewRating] || '5/5 Sangat Puas';
}

function renderReviews(destId) {
    const listEl = document.getElementById('reviews-list');
    const avgBadge = document.getElementById('reviews-avg-badge');
    const countLabel = document.getElementById('reviews-count-label');
    const modalRating = document.getElementById('modal-rating');
    if (!listEl) return;

    const reviews = getDestinationReviews(destId);
    const summary = getDestinationRatingSummary(destId);

    if (avgBadge) {
        avgBadge.innerHTML = `<i data-lucide="star" class="w-3.5 h-3.5 text-amber-500 fill-amber-500"></i> ${summary.average}`;
    }
    if (countLabel) {
        countLabel.textContent = `${summary.count} ulasan`;
    }
    if (modalRating) {
        modalRating.innerHTML = `<i data-lucide="star" class="w-3.5 h-3.5 text-amber-500 fill-amber-500"></i> ${summary.average} (${summary.count} ulasan)`;
    }

    if (reviews.length === 0) {
        listEl.innerHTML = `
            <div class="text-center py-6 text-slate-400 text-xs sm:text-sm border border-dashed border-slate-200 rounded-2xl">
                Belum ada ulasan. Jadilah yang pertama membagikan pengalamanmu!
            </div>
        `;
        return;
    }

    listEl.innerHTML = reviews.map(rev => {
        const safeAuthor = escapeHtml(rev.author);
        const safeComment = escapeHtml(rev.comment);
        const safeDate = escapeHtml(rev.date);
        const initial = (rev.author || 'W').trim().charAt(0).toUpperCase();
        const starsHtml = Array.from({ length: 5 }, (_, idx) => {
            const filled = idx < Number(rev.rating || 5);
            return `<i data-lucide="star" class="w-3.5 h-3.5 ${filled ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}"></i>`;
        }).join('');

        return `
            <div class="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0">
                            ${escapeHtml(initial)}
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="font-display font-bold text-sm text-slate-900">${safeAuthor}</span>
                                ${rev.isUser ? '<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">Baru</span>' : ''}
                            </div>
                            <div class="flex items-center gap-2 mt-0.5">
                                <div class="flex items-center gap-0.5">${starsHtml}</div>
                                <span class="text-[11px] text-slate-400">${safeDate}</span>
                            </div>
                        </div>
                    </div>
                    ${rev.isUser ? `
                        <button type="button" onclick="deleteUserReview('${destId}', '${rev.id}')" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Hapus ulasan">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                        </button>
                    ` : ''}
                </div>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">${safeComment}</p>
            </div>
        `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
}

function deleteUserReview(destId, reviewId) {
    if (!Array.isArray(userReviews[destId])) return;
    userReviews[destId] = userReviews[destId].filter(r => String(r.id) !== String(reviewId));
    localStorage.setItem('ne_reviews', JSON.stringify(userReviews));
    renderReviews(destId);
    const keyword = document.getElementById('hero-search-input')?.value || '';
    applyCategoryAndSearch(currentCategoryFilter, keyword);
    showToast('Ulasan berhasil dihapus.');
}

document.getElementById('review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const destId = document.getElementById('review-dest-id')?.value;
    const author = document.getElementById('review-author')?.value.trim();
    const comment = document.getElementById('review-comment')?.value.trim();

    if (!destId || !author || !comment) {
        showToast('Mohon lengkapi nama dan komentar ulasan Anda.', 'error');
        return;
    }

    const today = new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });

    const newReview = {
        id: 'user-' + Date.now(),
        author,
        rating: selectedReviewRating,
        date: today,
        comment,
        isUser: true
    };

    if (!Array.isArray(userReviews[destId])) {
        userReviews[destId] = [];
    }
    userReviews[destId].unshift(newReview);
    localStorage.setItem('ne_reviews', JSON.stringify(userReviews));

    renderReviews(destId);
    const keyword = document.getElementById('hero-search-input')?.value || '';
    applyCategoryAndSearch(currentCategoryFilter, keyword);

    document.getElementById('review-comment').value = '';
    setReviewRating(5);
    showToast('Terima kasih! Ulasan Anda berhasil ditambahkan.');
});

// ==========================================
// 5. ITINERARY PLANNER
// ==========================================
function saveItinerary() {
    localStorage.setItem('ne_itinerary', JSON.stringify(itineraryItems));
    renderItinerary();
}

function addDestinationToItinerary(destId) {
    const dest = destinationsData.find(d => d.id === destId);
    if (!dest) return;

    itineraryItems.push({
        id: Date.now(),
        day: 'Hari 1',
        time: '09:00',
        title: dest.name,
        cost: dest.price,
        note: dest.location
    });
    saveItinerary();
    showToast(`${dest.name} ditambahkan ke Itinerary!`);
}

function removeItineraryItem(id) {
    itineraryItems = itineraryItems.filter(item => item.id !== id);
    saveItinerary();
    showToast('Agenda dihapus dari jadwal.');
}

function clearItinerary() {
    itineraryItems = [];
    saveItinerary();
    showToast('Seluruh agenda itinerary telah direset.');
}

function filterItineraryDay(day) {
    currentDayFilter = day;
    document.querySelectorAll('.itin-day-btn').forEach(btn => {
        const isSelected = btn.textContent.trim() === (day === 'Semua' ? 'Semua Hari' : day);
        btn.className = isSelected
            ? 'itin-day-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white'
            : 'itin-day-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
    });
    renderItinerary();
}

function renderItinerary() {
    const listEl = document.getElementById('itinerary-list');
    const totalEl = document.getElementById('itinerary-total-cost');
    const badgeEl = document.getElementById('nav-itinerary-badge');

    if (badgeEl) badgeEl.textContent = String(itineraryItems.length);

    const totalCost = itineraryItems.reduce((sum, item) => sum + Number(item.cost || 0), 0);
    if (totalEl) totalEl.textContent = formatRupiah(totalCost);

    if (!listEl) return;

    const visibleItems = currentDayFilter === 'Semua'
        ? itineraryItems
        : itineraryItems.filter(item => item.day === currentDayFilter);

    if (visibleItems.length === 0) {
        listEl.innerHTML = `
            <div class="text-center py-10 text-slate-400 text-sm border border-dashed border-slate-200 rounded-2xl">
                Belum ada agenda perjalanan pada filter ini.
            </div>
        `;
        return;
    }

    listEl.innerHTML = visibleItems.map(item => `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-3">
            <div>
                <div class="flex items-center gap-2 mb-1">
                    <span class="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold">${item.day}</span>
                    <span class="text-xs font-semibold text-slate-500">${item.time} WIB</span>
                </div>
                <h4 class="font-display font-bold text-sm sm:text-base text-slate-900">${item.title}</h4>
                ${item.note ? `<p class="text-xs text-slate-500 mt-0.5">${item.note}</p>` : ''}
                <span class="inline-block text-xs font-bold text-emerald-700 mt-1.5">${formatRupiah(item.cost)}</span>
            </div>
            <button onclick="removeItineraryItem(${item.id})" class="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors" title="Hapus">
                <i data-lucide="x" class="w-4 h-4"></i>
            </button>
        </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
}

document.getElementById('custom-itinerary-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const day = document.getElementById('itin-day').value;
    const time = document.getElementById('itin-time').value;
    const title = document.getElementById('itin-title').value.trim();
    const cost = Number(document.getElementById('itin-cost').value || 0);
    const note = document.getElementById('itin-note').value.trim();

    if (!title) return;

    itineraryItems.push({
        id: Date.now(),
        day,
        time,
        title,
        cost,
        note
    });
    saveItinerary();
    e.target.reset();
    document.getElementById('itin-time').value = '09:00';
    document.getElementById('itin-cost').value = '100000';
    showToast('Agenda baru ditambahkan ke rencana perjalanan!');
});

// ==========================================
// 6. SIMULASI BOOKING, QRIS & E-TIKET
// ==========================================
let activeBookingTarget = null;
let pendingBooking = null;
let paymentTimerInterval = null;

function stopPaymentTimer() {
    if (paymentTimerInterval) {
        clearInterval(paymentTimerInterval);
        paymentTimerInterval = null;
    }
}

function startPaymentTimer(seconds = 900) {
    stopPaymentTimer();
    let remaining = seconds;
    const el = document.getElementById('payment-countdown');

    const renderTime = () => {
        if (!el) return;
        const m = String(Math.floor(remaining / 60)).padStart(2, '0');
        const s = String(remaining % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
    };

    renderTime();
    paymentTimerInterval = setInterval(() => {
        remaining = Math.max(0, remaining - 1);
        renderTime();
        if (remaining === 0) {
            stopPaymentTimer();
        }
    }, 1000);
}

function generateSimulatedQRIS(seedText) {
    // Generate QR-style SVG secara lokal agar selalu tampil meski tanpa internet saat expo
    const size = 21;
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
        hash ^= seedText.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    const isFinder = (r, c) => {
        const inTopLeft = r < 7 && c < 7;
        const inTopRight = r < 7 && c >= size - 7;
        const inBottomLeft = r >= size - 7 && c < 7;
        return inTopLeft || inTopRight || inBottomLeft;
    };

    const finderCell = (r, c) => {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
        if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
        return false;
    };

    let rects = '';
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            let filled = false;
            if (isFinder(r, c)) {
                filled = finderCell(r, c);
            } else if ((r === 7 && c < 8) || (c === 7 && r < 8) || (r === 7 && c >= size - 8) || (c === size - 8 && r < 8) || (r === size - 8 && c < 8) || (c === 7 && r >= size - 8)) {
                filled = false;
            } else if (r >= 8 && r <= 12 && c >= 8 && c <= 12) {
                // Area tengah untuk badge ikon mini
                filled = false;
            } else {
                const bitSeed = (hash ^ ((r + 1) * 73856093) ^ ((c + 1) * 19349663)) >>> 0;
                filled = (bitSeed % 11) < 5;
            }

            if (filled) {
                rects += `<rect x="${c}" y="${r}" width="1" height="1" rx="0.18" fill="#0f172a" />`;
            }
        }
    }

    return `
        <svg viewBox="-1 -1 ${size + 2} ${size + 2}" class="w-full h-full" role="img" aria-label="Kode QRIS Simulasi">
            <rect x="-1" y="-1" width="${size + 2}" height="${size + 2}" fill="#ffffff" />
            ${rects}
            <rect x="8.2" y="8.2" width="4.6" height="4.6" rx="0.9" fill="#059669" />
            <text x="10.5" y="11.2" text-anchor="middle" fill="#ffffff" font-size="2.2" font-weight="800" font-family="sans-serif">NE</text>
        </svg>
    `;
}

function updatePaymentMethodHighlight() {
    const selected = document.querySelector('input[name="book-payment-method"]:checked')?.value || 'QRIS';
    document.querySelectorAll('.payment-option-card').forEach(card => {
        const isSelected = card.dataset.method === selected;
        card.className = isSelected
            ? 'flex items-center justify-between p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50/40 cursor-pointer payment-option-card'
            : 'flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-emerald-400 cursor-pointer payment-option-card';
    });
}

document.querySelectorAll('input[name="book-payment-method"]').forEach(radio => {
    radio.addEventListener('change', updatePaymentMethodHighlight);
});

function showBookingStep(step) {
    const formStep = document.getElementById('booking-step-form');
    const payStep = document.getElementById('booking-step-payment');
    const eyebrow = document.getElementById('booking-modal-eyebrow');
    const title = document.getElementById('booking-modal-title');

    if (step === 'payment') {
        formStep?.classList.add('hidden');
        payStep?.classList.remove('hidden');
        if (eyebrow) eyebrow.textContent = 'Langkah 2 dari 2 • Pembayaran';
        if (title) title.textContent = 'Selesaikan Pembayaran';
    } else {
        stopPaymentTimer();
        payStep?.classList.add('hidden');
        formStep?.classList.remove('hidden');
        if (eyebrow) eyebrow.textContent = 'Langkah 1 dari 2 • Reservasi';
        if (title) title.textContent = 'Pesan Tiket Wisata';
    }
    if (window.lucide) window.lucide.createIcons();
}

function backToBookingForm() {
    showBookingStep('form');
}

function copyVirtualAccount() {
    const vaText = document.getElementById('pay-va-number')?.textContent?.replace(/\s+/g, '') || '';
    if (navigator.clipboard && vaText) {
        navigator.clipboard.writeText(vaText).then(() => {
            showToast('Nomor Virtual Account disalin!');
        }).catch(() => {
            showToast('Nomor VA: ' + vaText);
        });
    } else {
        showToast('Nomor VA: ' + vaText);
    }
}

function updateBookingTotal() {
    const qty = Math.max(1, Number(document.getElementById('book-qty')?.value || 1));
    const totalEl = document.getElementById('book-total-price');
    if (activeBookingTarget && totalEl) {
        totalEl.textContent = formatRupiah(activeBookingTarget.unitPrice * qty);
    }
}

function openBookingModalWithTarget(target) {
    if (!target) return;
    activeBookingTarget = target;
    pendingBooking = null;
    showBookingStep('form');

    document.getElementById('book-dest-id').value = target.id;
    document.getElementById('book-dest-name').textContent = target.name;
    document.getElementById('book-dest-price-label').textContent = target.priceLabel;
    document.getElementById('book-qty').value = target.defaultQty || 2;

    const qrisRadio = document.querySelector('input[name="book-payment-method"][value="QRIS"]');
    if (qrisRadio) qrisRadio.checked = true;
    updatePaymentMethodHighlight();

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('book-date').value = tomorrow.toISOString().split('T')[0];

    if (currentUser) {
        document.getElementById('book-name').value = currentUser.name;
    }

    updateBookingTotal();

    const modal = document.getElementById('booking-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();
}

function openBookingModal(destId) {
    const dest = destinationsData.find(d => d.id === destId);
    if (!dest) return;

    openBookingModalWithTarget({
        id: dest.id,
        name: dest.name,
        unitPrice: dest.price,
        priceLabel: `${formatRupiah(dest.price)} / tiket`,
        defaultQty: 2,
        isPackage: false
    });
}

function closeBookingModal() {
    stopPaymentTimer();
    const modal = document.getElementById('booking-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

document.getElementById('book-qty')?.addEventListener('input', updateBookingTotal);

document.getElementById('booking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const buyerName = document.getElementById('book-name').value.trim();
    const visitDate = document.getElementById('book-date').value;
    const qty = Math.max(1, Number(document.getElementById('book-qty').value || 1));
    const paymentMethod = document.querySelector('input[name="book-payment-method"]:checked')?.value || 'QRIS';

    if (!activeBookingTarget || !buyerName) return;

    const invoiceCode = 'INV-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const totalPrice = activeBookingTarget.unitPrice * qty;
    const unitLabel = activeBookingTarget.isPackage ? 'paket' : 'tiket';

    pendingBooking = {
        invoiceCode,
        destinationId: activeBookingTarget.id,
        destinationName: activeBookingTarget.name,
        buyerName,
        visitDate,
        qty,
        unitLabel,
        totalPrice,
        paymentMethod
    };

    document.getElementById('pay-invoice-code').textContent = invoiceCode;
    document.getElementById('pay-summary-dest').textContent = activeBookingTarget.name;
    document.getElementById('pay-summary-meta').textContent = `${buyerName} • ${visitDate} • ${qty} ${unitLabel}`;
    document.getElementById('pay-summary-total').textContent = formatRupiah(totalPrice);

    const qrisPanel = document.getElementById('payment-panel-qris');
    const vaPanel = document.getElementById('payment-panel-va');
    const onsitePanel = document.getElementById('payment-panel-onsite');
    const confirmBtn = document.getElementById('confirm-payment-btn');

    qrisPanel?.classList.add('hidden');
    vaPanel?.classList.add('hidden');
    onsitePanel?.classList.add('hidden');

    if (paymentMethod === 'QRIS') {
        qrisPanel?.classList.remove('hidden');
        const svgContainer = document.getElementById('qris-svg-container');
        if (svgContainer) {
            svgContainer.innerHTML = generateSimulatedQRIS(`${invoiceCode}|${totalPrice}|${activeBookingTarget.id}`);
        }
        if (confirmBtn) {
            confirmBtn.innerHTML = `<i data-lucide="shield-check" class="w-4 h-4"></i><span>Simulasi Bayar QRIS</span>`;
        }
    } else if (paymentMethod === 'Virtual Account') {
        vaPanel?.classList.remove('hidden');
        const vaSuffix = String(Math.floor(1000 + Math.random() * 9000));
        const vaEl = document.getElementById('pay-va-number');
        if (vaEl) vaEl.textContent = `8808 2026 ${vaSuffix} 001`;
        if (confirmBtn) {
            confirmBtn.innerHTML = `<i data-lucide="shield-check" class="w-4 h-4"></i><span>Simulasi Transfer VA</span>`;
        }
    } else {
        onsitePanel?.classList.remove('hidden');
        if (confirmBtn) {
            confirmBtn.innerHTML = `<i data-lucide="ticket" class="w-4 h-4"></i><span>Konfirmasi & Terbitkan E-Tiket</span>`;
        }
    }

    showBookingStep('payment');
    startPaymentTimer(900);
});

function confirmSimulatedPayment() {
    if (!pendingBooking) return;
    const confirmBtn = document.getElementById('confirm-payment-btn');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Memverifikasi...</span>`;
        if (window.lucide) window.lucide.createIcons();
    }

    const bookingData = { ...pendingBooking };
    setTimeout(() => {
        const isOnsite = bookingData.paymentMethod === 'Bayar di Lokasi';
        const ticket = {
            code: 'NE-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
            invoiceCode: bookingData.invoiceCode,
            destinationName: bookingData.destinationName,
            buyerName: bookingData.buyerName,
            visitDate: bookingData.visitDate,
            qty: bookingData.qty,
            totalPrice: bookingData.totalPrice,
            paymentMethod: bookingData.paymentMethod,
            paymentStatus: isOnsite ? 'Bayar di Loket' : 'LUNAS'
        };

        bookedTickets.unshift(ticket);
        localStorage.setItem('ne_tickets', JSON.stringify(bookedTickets));
        updateTicketBadges();
        pendingBooking = null;

        if (confirmBtn) confirmBtn.disabled = false;
        closeBookingModal();
        showToast(`Pembayaran ${ticket.paymentMethod} berhasil! E-Tiket ${ticket.code} terbit.`);
    }, 600);
}

function updateTicketBadges() {
    const count = bookedTickets.length;
    const desktopBadge = document.getElementById('ticket-count-badge');
    const mobileBadge = document.getElementById('mobile-ticket-badge');

    [desktopBadge, mobileBadge].forEach(badge => {
        if (!badge) return;
        badge.textContent = String(count);
        if (count > 0) {
            badge.classList.remove('hidden');
            badge.classList.add('flex');
        } else {
            badge.classList.add('hidden');
            badge.classList.remove('flex');
        }
    });
}

function openMyTicketsModal() {
    const container = document.getElementById('tickets-list-container');
    if (container) {
        if (bookedTickets.length === 0) {
            container.innerHTML = `
                <div class="text-center py-10 text-slate-400 text-sm">
                    Belum ada E-Tiket yang diterbitkan. Silakan pilih destinasi dan klik "Pesan".
                </div>
            `;
        } else {
            container.innerHTML = bookedTickets.map(t => {
                const method = t.paymentMethod || 'QRIS';
                const status = t.paymentStatus || 'LUNAS';
                const isPaid = status === 'LUNAS';
                return `
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">${escapeHtml(t.code)}</span>
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${isPaid ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-800'}">${escapeHtml(method)} • ${escapeHtml(status)}</span>
                        </div>
                        <h4 class="font-display font-bold text-sm text-slate-900 mt-1.5">${escapeHtml(t.destinationName)}</h4>
                        <p class="text-xs text-slate-500">${escapeHtml(t.buyerName)} • ${escapeHtml(t.visitDate)} • ${t.qty} tiket</p>
                    </div>
                    <div class="text-right font-display font-bold text-sm text-slate-800 shrink-0">
                        ${formatRupiah(t.totalPrice)}
                    </div>
                </div>
            `;
            }).join('');
        }
    }

    const modal = document.getElementById('mytickets-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();
}

function closeMyTicketsModal() {
    const modal = document.getElementById('mytickets-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==========================================
// 6B. CUSTOM PAKET DESTINASI OLEH PELANGGAN
// ==========================================
const packagePresets = {
    'bali-nusa': {
        name: 'Paket Eksotis Bali & Nusa',
        days: 3,
        destIds: ['uluwatu', 'desa-penglipuran', 'komodo']
    },
    'explore-jawa': {
        name: 'Paket Explore Alam & Budaya Jawa',
        days: 3,
        destIds: ['bromo', 'kawah-ijen', 'borobudur']
    },
    'keluarga-kuliner': {
        name: 'Paket Liburan Keluarga & Kuliner',
        days: 2,
        destIds: ['taman-safari', 'kuliner-braga', 'kuliner-malioboro']
    }
};

function getCurrentPackageDraft() {
    const selectedDests = destinationsData.filter(d => selectedPackageDestIds.includes(d.id));
    const people = Math.max(1, Number(document.getElementById('pkg-people')?.value || 2));
    const days = Math.max(1, Number(document.getElementById('pkg-days')?.value || 3));
    const includeGuide = Boolean(document.getElementById('pkg-addon-guide')?.checked);
    const includePhoto = Boolean(document.getElementById('pkg-addon-photo')?.checked);
    const rawName = document.getElementById('pkg-name')?.value.trim();

    const ticketsSubtotal = selectedDests.reduce((sum, d) => sum + d.price, 0) * people;
    const addonsSubtotal = (includeGuide ? 150000 * days : 0) + (includePhoto ? 200000 : 0);
    const grossTotal = ticketsSubtotal + addonsSubtotal;
    const hasDiscount = selectedDests.length >= 3;
    const discountAmount = hasDiscount ? Math.round(grossTotal * 0.1) : 0;
    const finalTotal = grossTotal - discountAmount;

    return {
        name: rawName || `Paket Custom (${selectedDests.length} Destinasi)`,
        destIds: selectedDests.map(d => d.id),
        destinations: selectedDests,
        people,
        days,
        includeGuide,
        includePhoto,
        ticketsSubtotal,
        addonsSubtotal,
        hasDiscount,
        discountAmount,
        finalTotal
    };
}

function togglePackageDestination(destId) {
    if (selectedPackageDestIds.includes(destId)) {
        selectedPackageDestIds = selectedPackageDestIds.filter(id => id !== destId);
    } else {
        selectedPackageDestIds.push(destId);
    }
    renderPackageDestinationPicker();
    renderPackageSummary();
}

function applyPackagePreset(presetKey) {
    const preset = packagePresets[presetKey];
    if (!preset) return;
    selectedPackageDestIds = [...preset.destIds];
    const nameInput = document.getElementById('pkg-name');
    const daysSelect = document.getElementById('pkg-days');
    if (nameInput) nameInput.value = preset.name;
    if (daysSelect) daysSelect.value = String(preset.days);
    renderPackageDestinationPicker();
    renderPackageSummary();
    showToast(`${preset.name} dimuat! Kamu masih bisa ubah isinya.`);
}

function resetPackageBuilder() {
    selectedPackageDestIds = [];
    const nameInput = document.getElementById('pkg-name');
    const peopleInput = document.getElementById('pkg-people');
    const daysSelect = document.getElementById('pkg-days');
    const guideCb = document.getElementById('pkg-addon-guide');
    const photoCb = document.getElementById('pkg-addon-photo');
    if (nameInput) nameInput.value = '';
    if (peopleInput) peopleInput.value = '2';
    if (daysSelect) daysSelect.value = '3';
    if (guideCb) guideCb.checked = false;
    if (photoCb) photoCb.checked = false;
    renderPackageDestinationPicker();
    renderPackageSummary();
}

function renderPackageDestinationPicker() {
    const container = document.getElementById('package-dest-picker');
    const countBadge = document.getElementById('pkg-selected-count');
    if (countBadge) {
        countBadge.textContent = `${selectedPackageDestIds.length} destinasi dipilih`;
    }
    if (!container) return;

    container.innerHTML = destinationsData.map(dest => {
        const isSelected = selectedPackageDestIds.includes(dest.id);
        return `
            <button type="button" onclick="togglePackageDestination('${dest.id}')"
                class="text-left p-3 rounded-2xl border-2 transition-all flex items-center gap-3 ${
                    isSelected
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-emerald-300'
                }">
                <img src="${dest.image}" onerror="this.src='${dest.fallbackImage}'" alt="${dest.name}"
                     class="w-14 h-14 rounded-xl object-cover shrink-0">
                <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-bold text-emerald-700 uppercase truncate">${dest.category}</div>
                    <div class="font-display font-bold text-xs sm:text-sm text-slate-900 truncate">${dest.name}</div>
                    <div class="text-[11px] text-slate-500 truncate">${dest.location}</div>
                    <div class="text-xs font-extrabold text-emerald-700 mt-0.5">${formatRupiah(dest.price)}/org</div>
                </div>
                <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                }">
                    <i data-lucide="check" class="w-3.5 h-3.5"></i>
                </div>
            </button>
        `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
}

function renderPackageSummary() {
    const draft = getCurrentPackageDraft();
    const chipsEl = document.getElementById('pkg-selected-chips');
    const subTicketsEl = document.getElementById('pkg-subtotal-tickets');
    const subAddonsEl = document.getElementById('pkg-subtotal-addons');
    const discountRow = document.getElementById('pkg-discount-row');
    const discountAmt = document.getElementById('pkg-discount-amount');
    const totalEl = document.getElementById('pkg-total-price');

    if (chipsEl) {
        if (draft.destinations.length === 0) {
            chipsEl.innerHTML = `<span class="text-slate-400">Belum ada destinasi dipilih. Klik destinasi di sebelah kiri.</span>`;
        } else {
            chipsEl.innerHTML = draft.destinations.map(d => `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                    ${escapeHtml(d.name)}
                </span>
            `).join('');
        }
    }

    if (subTicketsEl) subTicketsEl.textContent = formatRupiah(draft.ticketsSubtotal);
    if (subAddonsEl) subAddonsEl.textContent = formatRupiah(draft.addonsSubtotal);
    if (discountRow && discountAmt) {
        if (draft.hasDiscount) {
            discountRow.classList.remove('hidden');
            discountRow.classList.add('flex');
            discountAmt.textContent = `- ${formatRupiah(draft.discountAmount)}`;
        } else {
            discountRow.classList.add('hidden');
            discountRow.classList.remove('flex');
        }
    }
    if (totalEl) totalEl.textContent = formatRupiah(draft.finalTotal);
}

function saveCurrentPackage() {
    const draft = getCurrentPackageDraft();
    if (draft.destinations.length === 0) {
        showToast('Pilih minimal 1 destinasi untuk membuat paket.', 'error');
        return;
    }

    const saved = {
        id: 'pkg-' + Date.now(),
        name: draft.name,
        destIds: draft.destIds,
        destNames: draft.destinations.map(d => d.name),
        people: draft.people,
        days: draft.days,
        includeGuide: draft.includeGuide,
        includePhoto: draft.includePhoto,
        hasDiscount: draft.hasDiscount,
        totalPrice: draft.finalTotal,
        createdAt: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    customPackages.unshift(saved);
    localStorage.setItem('ne_custom_packages', JSON.stringify(customPackages));
    renderSavedPackages();
    showToast(`Paket "${saved.name}" berhasil disimpan!`);
}

function addPackageDestinationsToItinerary(destIds, days, pkgName) {
    const dests = destinationsData.filter(d => destIds.includes(d.id));
    if (dests.length === 0) {
        showToast('Pilih minimal 1 destinasi terlebih dahulu.', 'error');
        return;
    }

    const maxDays = Math.min(4, Math.max(1, Number(days) || 1));
    dests.forEach((dest, idx) => {
        const dayNum = (idx % maxDays) + 1;
        const hour = 9 + (Math.floor(idx / maxDays) * 3);
        const timeStr = `${String(Math.min(18, hour)).padStart(2, '0')}:00`;
        itineraryItems.push({
            id: Date.now() + idx + Math.floor(Math.random() * 1000),
            day: `Hari ${dayNum}`,
            time: timeStr,
            title: dest.name,
            cost: dest.price,
            note: `Bagian dari ${pkgName}`
        });
    });

    saveItinerary();
    showToast(`${dests.length} destinasi dari "${pkgName}" masuk ke Itinerary!`);
}

function addCurrentPackageToItinerary() {
    const draft = getCurrentPackageDraft();
    addPackageDestinationsToItinerary(draft.destIds, draft.days, draft.name);
}

function bookCurrentPackage() {
    const draft = getCurrentPackageDraft();
    if (draft.destinations.length === 0) {
        showToast('Pilih minimal 1 destinasi untuk memesan paket.', 'error');
        return;
    }

    openBookingModalWithTarget({
        id: 'custom-pkg-' + Date.now(),
        name: `${draft.name} (${draft.people} org • ${draft.days} hari)`,
        unitPrice: draft.finalTotal,
        priceLabel: `${formatRupiah(draft.finalTotal)} / paket (${draft.destinations.length} destinasi${draft.hasDiscount ? ', diskon 10%' : ''})`,
        defaultQty: 1,
        isPackage: true
    });
}

function bookSavedPackage(pkgId) {
    const pkg = customPackages.find(p => p.id === pkgId);
    if (!pkg) return;

    openBookingModalWithTarget({
        id: pkg.id,
        name: `${pkg.name} (${pkg.people} org • ${pkg.days} hari)`,
        unitPrice: pkg.totalPrice,
        priceLabel: `${formatRupiah(pkg.totalPrice)} / paket (${pkg.destNames.length} destinasi)`,
        defaultQty: 1,
        isPackage: true
    });
}

function addSavedPackageToItinerary(pkgId) {
    const pkg = customPackages.find(p => p.id === pkgId);
    if (!pkg) return;
    addPackageDestinationsToItinerary(pkg.destIds, pkg.days, pkg.name);
}

function deleteSavedPackage(pkgId) {
    customPackages = customPackages.filter(p => p.id !== pkgId);
    localStorage.setItem('ne_custom_packages', JSON.stringify(customPackages));
    renderSavedPackages();
    showToast('Paket tersimpan dihapus.');
}

function renderSavedPackages() {
    const grid = document.getElementById('saved-packages-grid');
    const countEl = document.getElementById('saved-packages-count');
    if (countEl) countEl.textContent = `${customPackages.length} paket`;
    if (!grid) return;

    if (customPackages.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-8 text-slate-400 text-xs sm:text-sm border border-dashed border-slate-200 rounded-2xl">
                Belum ada paket custom yang disimpan. Susun paketmu di atas lalu klik "Simpan Paket".
            </div>
        `;
        return;
    }

    grid.innerHTML = customPackages.map(pkg => `
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
            <div>
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <span class="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">${pkg.days} Hari • ${pkg.people} Peserta</span>
                        ${pkg.hasDiscount ? '<span class="ml-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">Hemat 10%</span>' : ''}
                    </div>
                    <button type="button" onclick="deleteSavedPackage('${pkg.id}')" class="p-1 text-slate-400 hover:text-rose-600 rounded-lg" title="Hapus paket">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
                <h4 class="font-display font-bold text-base text-slate-900 mt-2">${escapeHtml(pkg.name)}</h4>
                <p class="text-xs text-slate-500 mt-1 line-clamp-2">${pkg.destNames.map(escapeHtml).join(' • ')}</p>
            </div>
            <div class="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                <span class="font-display font-extrabold text-sm text-emerald-700">${formatRupiah(pkg.totalPrice)}</span>
                <div class="flex items-center gap-1.5">
                    <button type="button" onclick="addSavedPackageToItinerary('${pkg.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-600 text-slate-700 text-[11px] font-bold transition-colors">
                        + Itinerary
                    </button>
                    <button type="button" onclick="bookSavedPackage('${pkg.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors">
                        Pesan QRIS
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
}

['pkg-name', 'pkg-people', 'pkg-days', 'pkg-addon-guide', 'pkg-addon-photo'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', renderPackageSummary);
    document.getElementById(id)?.addEventListener('change', renderPackageSummary);
});

// ==========================================
// 7. TRAVEL BLOG
// ==========================================
function renderBlog() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;

    grid.innerHTML = blogData.map(post => `
        <article class="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col">
            <img src="${post.image}" alt="${post.title}" class="w-full h-44 object-cover">
            <div class="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">${post.tag}</span>
                    <h3 class="font-display font-bold text-lg text-slate-900 mt-1 mb-2">${post.title}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">${post.excerpt}</p>
                </div>
                <button onclick="openBlogModal('${post.id}')" class="text-left text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1">
                    <span>Baca Selengkapnya</span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </button>
            </div>
        </article>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
}

function openBlogModal(postId) {
    const post = blogData.find(p => p.id === postId);
    if (!post) return;

    document.getElementById('blog-modal-img').src = post.image;
    document.getElementById('blog-modal-tag').textContent = post.tag;
    document.getElementById('blog-modal-title').textContent = post.title;
    document.getElementById('blog-modal-content').textContent = post.content;

    const modal = document.getElementById('blog-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();
}

function closeBlogModal() {
    const modal = document.getElementById('blog-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// ==========================================
// 8. SISTEM LOGIN, REGISTRASI & PROFIL USER
// ==========================================
function openAuthModal(mode = 'login') {
    switchAuthTab(mode);
    document.getElementById('mobile-menu')?.classList.add('hidden');
    const modal = document.getElementById('auth-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function switchAuthTab(mode) {
    authMode = mode;
    const loginBtn = document.getElementById('tab-login-btn');
    const regBtn = document.getElementById('tab-register-btn');
    const nameField = document.getElementById('auth-name-field');
    const nameInput = document.getElementById('auth-name');
    const titleEl = document.getElementById('auth-modal-title');
    const submitBtn = document.getElementById('auth-submit-btn');

    if (mode === 'login') {
        loginBtn.className = 'py-2 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-sm transition-all';
        regBtn.className = 'py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition-all';
        nameField.classList.add('hidden');
        nameInput.required = false;
        titleEl.textContent = 'Masuk ke Akun';
        submitBtn.textContent = 'Masuk Sekarang';
    } else {
        regBtn.className = 'py-2 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-sm transition-all';
        loginBtn.className = 'py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 transition-all';
        nameField.classList.remove('hidden');
        nameInput.required = true;
        titleEl.textContent = 'Daftar Akun Baru';
        submitBtn.textContent = 'Buat Akun & Masuk';
    }
}

document.getElementById('auth-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value;
    const usersDB = JSON.parse(localStorage.getItem('ne_users_db')) || [];

    if (authMode === 'register') {
        const name = document.getElementById('auth-name').value.trim();
        const exists = usersDB.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
            showToast('Email sudah terdaftar, silakan langsung masuk.', 'error');
            switchAuthTab('login');
            return;
        }
        const newUser = { name, email, password };
        usersDB.push(newUser);
        localStorage.setItem('ne_users_db', JSON.stringify(usersDB));
        setLoggedInUser({ name, email });
        showToast(`Selamat datang, ${name}! Akun berhasil dibuat.`);
    } else {
        const found = usersDB.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if (found) {
            setLoggedInUser({ name: found.name, email: found.email });
            showToast(`Selamat datang kembali, ${found.name}!`);
        } else {
            const fallbackName = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            setLoggedInUser({ name: fallbackName, email });
            showToast(`Berhasil masuk sebagai ${fallbackName}!`);
        }
    }

    e.target.reset();
    closeAuthModal();
});

function loginDemoAccount() {
    const demoUser = { name: 'Traveler Nusantara', email: 'demo@nusantaraescape.id', role: 'user' };
    setLoggedInUser(demoUser);
    closeAuthModal();
    showToast('Masuk menggunakan Akun Demo Traveler!');
}

function loginAdminAccount() {
    const adminUser = { name: 'Admin Nusantara', email: 'admin@nusantaraescape.id', role: 'admin' };
    setLoggedInUser(adminUser);
    closeAuthModal();
    showToast('Masuk sebagai Admin! Membuka Dashboard Admin...');
    openAdminModal();
}

function openAdminDemoShortcut() {
    if (!currentUser || currentUser.role !== 'admin') {
        loginAdminAccount();
    } else {
        openAdminModal();
    }
}

function setLoggedInUser(user) {
    currentUser = user;
    localStorage.setItem('ne_user', JSON.stringify(user));
    renderAuthUI();
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('ne_user');
    renderAuthUI();
    closeAdminModal();
    document.getElementById('mobile-menu')?.classList.add('hidden');
    showToast('Anda telah keluar dari akun.');
}

function renderAuthUI() {
    const desktopContainer = document.getElementById('auth-desktop-container');
    const mobileContainer = document.getElementById('auth-mobile-container');
    if (!desktopContainer || !mobileContainer) return;

    if (currentUser) {
        const initial = currentUser.name.charAt(0).toUpperCase();
        const isAdmin = currentUser.role === 'admin';
        desktopContainer.innerHTML = `
            <div class="flex items-center gap-2">
                ${isAdmin ? `
                    <button onclick="openAdminModal()" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm">
                        <i data-lucide="layout-dashboard" class="w-3.5 h-3.5 text-emerald-400"></i>
                        <span>Admin</span>
                    </button>
                ` : ''}
                <div class="flex items-center gap-2 pl-2.5 pr-1.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div class="w-7 h-7 rounded-lg ${isAdmin ? 'bg-slate-900' : 'bg-emerald-600'} text-white font-bold text-xs flex items-center justify-center">
                        ${initial}
                    </div>
                    <span class="text-xs font-bold text-slate-800 max-w-[100px] truncate">${escapeHtml(currentUser.name)}</span>
                    <button onclick="logoutUser()" title="Keluar Akun" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-white transition-colors">
                        <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
            </div>
        `;

        mobileContainer.innerHTML = `
            <div class="space-y-2">
                ${isAdmin ? `
                    <button onclick="openAdminModal()" class="w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-2">
                        <i data-lucide="layout-dashboard" class="w-4 h-4 text-emerald-400"></i>
                        <span>Buka Dashboard Admin</span>
                    </button>
                ` : ''}
                <div class="flex items-center justify-between px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                    <div class="flex items-center gap-2.5">
                        <div class="w-8 h-8 rounded-lg ${isAdmin ? 'bg-slate-900' : 'bg-emerald-600'} text-white font-bold text-sm flex items-center justify-center">
                            ${initial}
                        </div>
                        <div>
                            <div class="text-sm font-bold text-slate-900">${escapeHtml(currentUser.name)}</div>
                            <div class="text-[11px] text-slate-500">${escapeHtml(currentUser.email)}</div>
                        </div>
                    </div>
                    <button onclick="logoutUser()" class="px-3 py-1.5 rounded-lg bg-white text-rose-600 border border-rose-200 text-xs font-bold">
                        Keluar
                    </button>
                </div>
            </div>
        `;
    } else {
        desktopContainer.innerHTML = `
            <button onclick="openAuthModal('login')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm shadow-emerald-600/20 transition-all flex items-center gap-2">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Masuk</span>
            </button>
        `;

        mobileContainer.innerHTML = `
            <button onclick="openAuthModal('login')" class="w-full py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-sm font-semibold flex items-center justify-center gap-2">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Masuk / Daftar Akun</span>
            </button>
        `;
    }
    if (window.lucide) window.lucide.createIcons();
}

// ==========================================
// 8B. MINI DASHBOARD ADMIN
// ==========================================
function openAdminModal() {
    document.getElementById('mobile-menu')?.classList.add('hidden');
    renderAdminDashboard();
    switchAdminTab('destinasi');
    const modal = document.getElementById('admin-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    if (window.lucide) window.lucide.createIcons();
}

function closeAdminModal() {
    const modal = document.getElementById('admin-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function switchAdminTab(tab) {
    ['destinasi', 'transaksi', 'ulasan'].forEach(name => {
        const panel = document.getElementById(`admin-panel-${name}`);
        const btn = document.getElementById(`admin-tab-btn-${name}`);
        const isActive = name === tab;
        if (panel) {
            panel.classList.toggle('hidden', !isActive);
        }
        if (btn) {
            btn.className = isActive
                ? 'admin-tab-btn flex-1 min-w-[130px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white shadow-sm transition-all flex items-center justify-center gap-2'
                : 'admin-tab-btn flex-1 min-w-[130px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-100 transition-all flex items-center justify-center gap-2';
        }
    });
    if (window.lucide) window.lucide.createIcons();
}

function renderAdminDashboard() {
    const totalRevenue = bookedTickets.reduce((sum, t) => sum + Number(t.totalPrice || 0), 0);
    const totalUserReviews = Object.values(userReviews).reduce((sum, list) => sum + (Array.isArray(list) ? list.length : 0), 0);
    const totalDefaultReviews = Object.values(defaultReviewsData).reduce((sum, list) => sum + list.length, 0);

    const statDest = document.getElementById('admin-stat-dest');
    const statTickets = document.getElementById('admin-stat-tickets');
    const statRev = document.getElementById('admin-stat-revenue');
    const statComm = document.getElementById('admin-stat-community');

    if (statDest) statDest.textContent = String(destinationsData.length);
    if (statTickets) statTickets.textContent = String(bookedTickets.length);
    if (statRev) statRev.textContent = formatRupiah(totalRevenue);
    if (statComm) statComm.textContent = String(totalDefaultReviews + totalUserReviews + customPackages.length);

    // Tab 1: Daftar Destinasi
    const destList = document.getElementById('admin-dest-list');
    const destCount = document.getElementById('admin-dest-table-count');
    if (destCount) destCount.textContent = `${destinationsData.length} destinasi`;
    if (destList) {
        destList.innerHTML = destinationsData.map(dest => `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <img src="${dest.image}" onerror="this.src='${dest.fallbackImage}'" alt="${escapeHtml(dest.name)}" class="w-11 h-11 rounded-lg object-cover shrink-0">
                    <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                            <span class="font-display font-bold text-xs sm:text-sm text-slate-900 truncate">${escapeHtml(dest.name)}</span>
                            ${dest.isAdminAdded
                                ? '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold shrink-0">Baru</span>'
                                : '<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-semibold shrink-0">Bawaan</span>'}
                        </div>
                        <div class="text-[11px] text-slate-500 truncate">${escapeHtml(dest.category)} • ${escapeHtml(dest.location)}</div>
                    </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <span class="text-xs font-extrabold text-emerald-700">${formatRupiah(dest.price)}</span>
                    ${dest.isAdminAdded ? `
                        <button type="button" onclick="adminDeleteDestination('${dest.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors" title="Hapus destinasi">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    // Tab 2: Transaksi & E-Tiket
    const txList = document.getElementById('admin-tx-list');
    const txCount = document.getElementById('admin-tx-count');
    if (txCount) txCount.textContent = `${bookedTickets.length} transaksi`;
    if (txList) {
        if (bookedTickets.length === 0) {
            txList.innerHTML = `<div class="text-center py-8 text-slate-400 text-xs sm:text-sm border border-dashed border-slate-200 rounded-2xl">Belum ada transaksi E-Tiket yang masuk.</div>`;
        } else {
            txList.innerHTML = bookedTickets.map((t, idx) => {
                const status = t.paymentStatus || 'LUNAS';
                const method = t.paymentMethod || 'QRIS';
                const isPaid = status === 'LUNAS';
                return `
                    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">${escapeHtml(t.code)}</span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${isPaid ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-800'}">${escapeHtml(method)} • ${escapeHtml(status)}</span>
                            </div>
                            <div class="font-display font-bold text-sm text-slate-900 mt-1">${escapeHtml(t.destinationName)}</div>
                            <div class="text-xs text-slate-500">${escapeHtml(t.buyerName)} • ${escapeHtml(t.visitDate)} • ${t.qty} item</div>
                        </div>
                        <div class="flex items-center justify-between sm:justify-end gap-2">
                            <span class="font-display font-extrabold text-sm text-slate-900">${formatRupiah(t.totalPrice)}</span>
                            ${!isPaid ? `
                                <button type="button" onclick="adminMarkTicketPaid(${idx})" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors">
                                    Tandai Lunas
                                </button>
                            ` : ''}
                            <button type="button" onclick="adminDeleteTicket(${idx})" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors" title="Hapus transaksi">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }

    // Tab 3: Moderasi Ulasan Pengunjung Baru
    const revList = document.getElementById('admin-rev-list');
    const revCount = document.getElementById('admin-rev-count');
    const allUserReviews = [];
    Object.entries(userReviews).forEach(([destId, list]) => {
        if (!Array.isArray(list)) return;
        const dest = destinationsData.find(d => d.id === destId);
        list.forEach(rev => {
            allUserReviews.push({
                ...rev,
                destId,
                destName: dest ? dest.name : destId
            });
        });
    });

    if (revCount) revCount.textContent = `${allUserReviews.length} ulasan pengunjung`;
    if (revList) {
        if (allUserReviews.length === 0) {
            revList.innerHTML = `<div class="text-center py-8 text-slate-400 text-xs sm:text-sm border border-dashed border-slate-200 rounded-2xl">Belum ada ulasan baru dari pengunjung. Ulasan yang dikirim di modal detail akan muncul di sini.</div>`;
        } else {
            revList.innerHTML = allUserReviews.map(rev => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                    <div>
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="font-display font-bold text-sm text-slate-900">${escapeHtml(rev.author)}</span>
                            <span class="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">${escapeHtml(rev.destName)}</span>
                            <span class="text-xs font-bold text-amber-600">★ ${rev.rating}/5</span>
                            <span class="text-[11px] text-slate-400">${escapeHtml(rev.date)}</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 mt-1">${escapeHtml(rev.comment)}</p>
                    </div>
                    <button type="button" onclick="adminDeleteReview('${rev.destId}', '${rev.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0" title="Hapus ulasan">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            `).join('');
        }
    }

    if (window.lucide) window.lucide.createIcons();
}

document.getElementById('admin-add-dest-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('admin-dest-name')?.value.trim();
    const location = document.getElementById('admin-dest-location')?.value.trim();
    const price = Math.max(0, Number(document.getElementById('admin-dest-price')?.value || 50000));
    const category = document.getElementById('admin-dest-category')?.value || 'Hidden Gems';
    const imageUrl = document.getElementById('admin-dest-image')?.value.trim();
    const description = document.getElementById('admin-dest-desc')?.value.trim();

    if (!name || !location || !description) return;

    const fallbackImg = 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80';
    const newDest = {
        id: 'admin-' + Date.now(),
        name,
        location,
        category,
        rating: '5.0',
        price,
        coords: [-2.5489, 118.0149],
        image: imageUrl || fallbackImg,
        fallbackImage: fallbackImg,
        description,
        isAdminAdded: true
    };

    adminDestinations.unshift(newDest);
    destinationsData.unshift(newDest);
    localStorage.setItem('ne_admin_destinations', JSON.stringify(adminDestinations));

    e.target.reset();
    document.getElementById('admin-dest-price').value = '75000';

    const keyword = document.getElementById('hero-search-input')?.value || '';
    applyCategoryAndSearch(currentCategoryFilter, keyword);
    renderPackageDestinationPicker();
    renderAdminDashboard();
    showToast(`Destinasi "${name}" berhasil ditambahkan ke katalog!`);
});

function adminDeleteDestination(destId) {
    adminDestinations = adminDestinations.filter(d => d.id !== destId);
    localStorage.setItem('ne_admin_destinations', JSON.stringify(adminDestinations));
    const idx = destinationsData.findIndex(d => d.id === destId);
    if (idx !== -1) destinationsData.splice(idx, 1);
    selectedPackageDestIds = selectedPackageDestIds.filter(id => id !== destId);

    const keyword = document.getElementById('hero-search-input')?.value || '';
    applyCategoryAndSearch(currentCategoryFilter, keyword);
    renderPackageDestinationPicker();
    renderPackageSummary();
    renderAdminDashboard();
    showToast('Destinasi dihapus dari katalog.');
}

function adminMarkTicketPaid(index) {
    if (!bookedTickets[index]) return;
    bookedTickets[index].paymentStatus = 'LUNAS';
    localStorage.setItem('ne_tickets', JSON.stringify(bookedTickets));
    renderAdminDashboard();
    showToast(`Tiket ${bookedTickets[index].code} ditandai LUNAS.`);
}

function adminDeleteTicket(index) {
    if (!bookedTickets[index]) return;
    const code = bookedTickets[index].code;
    bookedTickets.splice(index, 1);
    localStorage.setItem('ne_tickets', JSON.stringify(bookedTickets));
    updateTicketBadges();
    renderAdminDashboard();
    showToast(`Transaksi ${code} dihapus.`);
}

function adminDeleteReview(destId, reviewId) {
    deleteUserReview(destId, reviewId);
    renderAdminDashboard();
}

// ==========================================
// 9. EKSPOS GLOBAL & INISIALISASI
// ==========================================
window.executeQuickSearch = executeQuickSearch;
window.openDetailModal = openDetailModal;
window.closeDetailModal = closeDetailModal;
window.setReviewRating = setReviewRating;
window.deleteUserReview = deleteUserReview;
window.addDestinationToItinerary = addDestinationToItinerary;
window.removeItineraryItem = removeItineraryItem;
window.clearItinerary = clearItinerary;
window.filterItineraryDay = filterItineraryDay;
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;
window.backToBookingForm = backToBookingForm;
window.copyVirtualAccount = copyVirtualAccount;
window.confirmSimulatedPayment = confirmSimulatedPayment;
window.togglePackageDestination = togglePackageDestination;
window.applyPackagePreset = applyPackagePreset;
window.resetPackageBuilder = resetPackageBuilder;
window.saveCurrentPackage = saveCurrentPackage;
window.addCurrentPackageToItinerary = addCurrentPackageToItinerary;
window.bookCurrentPackage = bookCurrentPackage;
window.bookSavedPackage = bookSavedPackage;
window.addSavedPackageToItinerary = addSavedPackageToItinerary;
window.deleteSavedPackage = deleteSavedPackage;
window.openMyTicketsModal = openMyTicketsModal;
window.closeMyTicketsModal = closeMyTicketsModal;
window.openBlogModal = openBlogModal;
window.closeBlogModal = closeBlogModal;
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthTab = switchAuthTab;
window.loginDemoAccount = loginDemoAccount;
window.loginAdminAccount = loginAdminAccount;
window.openAdminDemoShortcut = openAdminDemoShortcut;
window.openAdminModal = openAdminModal;
window.closeAdminModal = closeAdminModal;
window.switchAdminTab = switchAdminTab;
window.adminDeleteDestination = adminDeleteDestination;
window.adminMarkTicketPaid = adminMarkTicketPaid;
window.adminDeleteTicket = adminDeleteTicket;
window.adminDeleteReview = adminDeleteReview;
window.logoutUser = logoutUser;

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu?.classList.add('hidden'));
});

document.addEventListener('DOMContentLoaded', () => {
    renderDestinations(destinationsData);
    renderPackageDestinationPicker();
    renderPackageSummary();
    renderSavedPackages();
    renderItinerary();
    renderBlog();
    updateTicketBadges();
    renderAuthUI();
    if (window.lucide) {
        window.lucide.createIcons();
    }
});