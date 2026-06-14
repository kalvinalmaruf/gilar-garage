export type ServiceIconName =
  | "wrench"
  | "oil"
  | "gauge"
  | "brake"
  | "battery"
  | "electric";

export type ServiceItem = {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  description: string;
  detail: string;
  icon: ServiceIconName;
  image: string;
};

export const serviceItems: ServiceItem[] = [
  {
    id: 1,
    name: "Servis Ringan",
    slug: "servis-ringan",
    category: "Perawatan Motor",
    price: 45000,
    description:
      "Pemeriksaan dasar untuk menjaga performa motor tetap nyaman digunakan.",
    detail:
      "Servis ringan meliputi pengecekan kondisi mesin, busi, rantai, rem, tekanan ban, dan komponen dasar lainnya. Layanan ini cocok untuk perawatan rutin agar motor tetap aman dan nyaman digunakan setiap hari.",
    icon: "wrench",
    image: "/images/servis-ringan.jpg",
  },
  {
    id: 2,
    name: "Ganti Oli Mesin",
    slug: "ganti-oli-mesin",
    category: "Oli & Pelumas",
    price: 55000,
    description:
      "Penggantian oli mesin untuk menjaga mesin tetap halus dan tahan lama.",
    detail:
      "Ganti oli mesin membantu menjaga performa mesin agar tetap halus, tidak cepat panas, dan lebih awet. Layanan ini cocok dilakukan secara rutin sesuai jarak tempuh atau kondisi penggunaan motor.",
    icon: "oil",
    image: "/images/ganti-oli.jpg",
  },
  {
    id: 3,
    name: "Tune Up Motor",
    slug: "tune-up-motor",
    category: "Performa Mesin",
    price: 85000,
    description:
      "Penyetelan dan pengecekan mesin agar tarikan motor lebih responsif.",
    detail:
      "Tune up motor berfokus pada penyetelan komponen mesin agar performa motor kembali optimal. Layanan ini cocok untuk motor yang mulai terasa berat, boros bahan bakar, atau kurang bertenaga.",
    icon: "gauge",
    image: "/images/tune-up.jpg",
  },
  {
    id: 4,
    name: "Servis Rem",
    slug: "servis-rem",
    category: "Keamanan",
    price: 40000,
    description:
      "Pemeriksaan dan perawatan rem agar pengereman lebih aman dan pakem.",
    detail:
      "Servis rem meliputi pengecekan kampas rem, minyak rem, kabel rem, serta kondisi pengereman secara keseluruhan. Layanan ini penting untuk menjaga keamanan saat berkendara.",
    icon: "brake",
    image: "/images/servis-rem.jpg",
  },
  {
    id: 5,
    name: "Ganti Aki",
    slug: "ganti-aki",
    category: "Kelistrikan",
    price: 180000,
    description:
      "Penggantian aki motor untuk menjaga sistem kelistrikan tetap normal.",
    detail:
      "Ganti aki diperlukan jika motor sulit distarter, lampu redup, atau sistem kelistrikan tidak stabil. Kami membantu pengecekan kondisi aki dan pemasangan aki baru sesuai kebutuhan motor.",
    icon: "battery",
    image: "/images/ganti-aki.jpg",
  },
  {
    id: 6,
    name: "Cek Kelistrikan",
    slug: "cek-kelistrikan",
    category: "Kelistrikan",
    price: 50000,
    description:
      "Pengecekan lampu, starter, klakson, dan jalur kelistrikan motor.",
    detail:
      "Cek kelistrikan dilakukan untuk menemukan masalah pada lampu, starter, klakson, kabel, sekring, atau komponen listrik lainnya. Layanan ini cocok untuk motor yang mengalami gangguan listrik.",
    icon: "electric",
    image: "/images/kelistrikan.jpg",
  },
];