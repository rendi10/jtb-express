export const SITE = {
  brand: 'JTB EXPRESS',
  brandFull: 'Jasa Tukang Bangunan Express',
  tagline: 'Cepat · Rapi · Amanah',
  owner: 'Jebbul Darsito',
  city: 'Se-Indonesia',
  whatsappNumber: '6282322290036',
  whatsappDisplay: '0823-2229-0036',
  email: 'darsitojebul024@gmail.com',
  hours: 'Senin – Minggu · Konsultasi Cepat',
  address: 'Jl. Bayangkara No. 19, Purwokerto, Banyumas, Jawa Tengah',
};

export function waLink(message) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const STATS = [
  { value: '9 Layanan', label: 'Konstruksi Lengkap' },
  { value: 'Se-Indonesia', label: 'Area Jangkauan' },
  { value: 'Cepat & Rapi', label: 'Tukang Berpengalaman' },
  { value: 'Amanah', label: 'Jujur & Transparan' },
];

export const SERVICES = [
  {
    id: 'bangun-baru',
    code: '01',
    name: 'Bangun Baru',
    price: 'RAB Sesuai Desain',
    unit: 'Rumah, Ruko, Kos, Gudang',
    desc: 'Pembangunan dari nol mulai pondasi, struktur, dinding, atap, hingga finishing siap huni.',
    icon: 'home',
  },
  {
    id: 'perbaikan',
    code: '02',
    name: 'Perbaikan',
    price: 'Survey & Estimasi',
    unit: 'Harian / Borongan',
    desc: 'Penanganan cepat dinding retak, rembesan air, atap bocor, pintu, keramik pecah, dan kerusakan rumah.',
    icon: 'wrench',
  },
  {
    id: 'renovasi',
    code: '03',
    name: 'Renovasi',
    price: 'RAB Transparan',
    unit: 'Ringan hingga Total',
    desc: 'Tambah ruangan, renovasi dapur, kamar mandi, fasad depan, atau peremajaan bangunan lama.',
    icon: 'hammer',
  },
  {
    id: 'pengaspalan',
    code: '04',
    name: 'Pengaspalan',
    price: 'Cek Luas & Lokasi',
    unit: 'Hotmix / Penambalan',
    desc: 'Pengaspalan jalan lingkungan, halaman kantor, area parkir, carport, dan perbaikan jalan berlubang.',
    icon: 'road',
  },
  {
    id: 'keramik',
    code: '05',
    name: 'Pasang Keramik',
    price: 'Presisi & Siku',
    unit: 'Lantai / Dinding / Granit',
    desc: 'Pemasangan keramik dan granit lantai, kamar mandi, teras, maupun backsplash dengan nat rapi & rata.',
    icon: 'grid',
  },
  {
    id: 'pengecatan',
    code: '06',
    name: 'Pengecatan',
    price: 'Finishing Bersih',
    unit: 'Interior & Eksterior',
    desc: 'Cat ulang dinding, plamir halus, penanganan dinding lembap/jamur, serta cat pagar dan kusen.',
    icon: 'paint',
  },
  {
    id: 'plafon',
    code: '07',
    name: 'Plafon',
    price: 'Rapi & Kokoh',
    unit: 'Gypsum / PVC / GRC',
    desc: 'Pemasangan plafon datar, drop ceiling dengan lampu LED, partisi ruangan, hingga perbaikan plafon rusak.',
    icon: 'layers',
  },
  {
    id: 'baja-ringan',
    code: '08',
    name: 'Baja Ringan',
    price: 'Kuat & Tahan Karat',
    unit: 'Rangka Atap & Kanopi',
    desc: 'Instalasi rangka atap baja ringan, kanopi rumah/carport, spandek, alderon, dan penggantian atap lama.',
    icon: 'shield',
  },
  {
    id: 'listrik-air',
    code: '09',
    name: 'Instalasi Listrik & Air',
    price: 'Aman & Standar',
    unit: 'Instalasi & Perbaikan',
    desc: 'Pemasangan jalur pipa air bersih/kotor, kran, kloset, tandon, titik lampu, stop kontak, dan saklar.',
    icon: 'zap',
  },
];

export const VISION =
  'Menjadi Jasa Konstruksi Terpercaya, Cepat, Rapi dan Amanah di Seluruh Indonesia.';

export const MISSIONS = [
  {
    no: '01',
    text: 'Memberikan Hasil Kerja Berkualitas, Rapi dan Tepat Waktu',
  },
  {
    no: '02',
    text: 'Mengutamakan Kepuasan dan Kepercayaan Pelanggan',
  },
  {
    no: '03',
    text: 'Menggunakan Tukang Berpengalaman dan Material Terbaik',
  },
  {
    no: '04',
    text: 'Membangun dengan Jujur, Transparan dan Bertanggung Jawab',
  },
];

export const ESTIMATOR_JOBS = [
  {
    id: 'bangun-baru',
    label: 'Bangun Baru (Rumah / Ruko / Kos)',
    unit: 'm²',
    minArea: 20,
    maxArea: 300,
    defaultArea: 60,
    rates: {
      harian: { min: 220000, max: 300000, note: 'estimasi tenaga per hari (menyesuaikan jumlah tim)' },
      tenaga: { min: 1100000, max: 1650000 },
      lengkap: { min: 3200000, max: 4800000 },
    },
  },
  {
    id: 'renovasi',
    label: 'Renovasi Rumah / Dapur / Kamar Mandi',
    unit: 'm²',
    minArea: 6,
    maxArea: 150,
    defaultArea: 24,
    rates: {
      harian: { min: 200000, max: 280000, note: 'estimasi tenaga per hari' },
      tenaga: { min: 850000, max: 1350000 },
      lengkap: { min: 2400000, max: 3900000 },
    },
  },
  {
    id: 'keramik',
    label: 'Pasang Keramik / Granit',
    unit: 'm²',
    minArea: 5,
    maxArea: 200,
    defaultArea: 30,
    rates: {
      harian: { min: 200000, max: 250000, note: 'per hari (estimasi 10 m²/hari)' },
      tenaga: { min: 75000, max: 110000 },
      lengkap: { min: 220000, max: 360000 },
    },
  },
  {
    id: 'cat',
    label: 'Pengecatan Dinding & Finishing',
    unit: 'm²',
    minArea: 10,
    maxArea: 250,
    defaultArea: 60,
    rates: {
      harian: { min: 180000, max: 220000, note: 'per hari (estimasi 35 m²/hari)' },
      tenaga: { min: 25000, max: 40000 },
      lengkap: { min: 55000, max: 85000 },
    },
  },
  {
    id: 'plafon',
    label: 'Plafon Gypsum / PVC',
    unit: 'm²',
    minArea: 6,
    maxArea: 150,
    defaultArea: 25,
    rates: {
      harian: { min: 200000, max: 250000, note: 'per hari (estimasi 8 m²/hari)' },
      tenaga: { min: 55000, max: 80000 },
      lengkap: { min: 125000, max: 195000 },
    },
  },
  {
    id: 'baja-ringan',
    label: 'Baja Ringan & Kanopi',
    unit: 'm²',
    minArea: 10,
    maxArea: 200,
    defaultArea: 35,
    rates: {
      harian: { min: 210000, max: 260000, note: 'per hari (estimasi 15 m²/hari)' },
      tenaga: { min: 55000, max: 85000 },
      lengkap: { min: 145000, max: 260000 },
    },
  },
  {
    id: 'pengaspalan',
    label: 'Pengaspalan Jalan / Parkir',
    unit: 'm²',
    minArea: 20,
    maxArea: 500,
    defaultArea: 100,
    rates: {
      harian: { min: 250000, max: 350000, note: 'menyesuaikan kebutuhan alat & tim' },
      tenaga: { min: 45000, max: 75000 },
      lengkap: { min: 120000, max: 210000 },
    },
  },
];

export const PROCESS_STEPS = [
  {
    no: '01',
    title: 'Hubungi via WhatsApp',
    desc: 'Sampaikan kebutuhan bangunan, lokasi proyek, dan kirim foto kondisi awal ke tim kami.',
  },
  {
    no: '02',
    title: 'Konsultasi & Survey',
    desc: 'Kami cek ukuran, kondisi lapangan, dan berikan saran teknis serta material terbaik.',
  },
  {
    no: '03',
    title: 'RAB Jujur & Transparan',
    desc: 'Rincian biaya tertulis (Harian / Borongan) disepakati bersama sebelum pekerjaan dimulai.',
  },
  {
    no: '04',
    title: 'Pengerjaan Cepat & Rapi',
    desc: 'Dikerjakan tukang berpengalaman, tepat waktu, bertanggung jawab, dan bersih saat serah terima.',
  },
];

export const FAQS = [
  {
    q: 'Apakah melayani proyek di luar Purwokerto / Banyumas?',
    a: 'Ya! Kantor kami berlokasi di Jl. Bayangkara No. 19, Purwokerto, Banyumas, Jawa Tengah, dan kami melayani pekerjaan konstruksi serta renovasi di area SE-INDONESIA (menyesuaikan skala proyek dan jadwal tim).',
  },
  {
    q: 'Bisa pilih sistem harian atau borongan?',
    a: 'Bisa keduanya. Untuk perbaikan ringan biasanya lebih fleksibel harian, sedangkan untuk bangun baru, renovasi total, baja ringan, atau pengaspalan bisa memakai sistem borongan dengan RAB transparan.',
  },
  {
    q: 'Apakah bisa sekalian pengadaan material?',
    a: 'Bisa. Anda bebas memilih jasa tenaga saja (material disediakan pemilik) atau paket borongan + material terbaik sesuai spesifikasi yang disepakati di awal.',
  },
  {
    q: 'Bagaimana cara memulai konsultasi?',
    a: 'Langsung hubungi Owner Jebbul Darsito melalui WhatsApp 0823-2229-0036 atau email darsitojebul024@gmail.com beserta lokasi & deskripsi pekerjaan.',
  },
];
