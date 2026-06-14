import Link from "next/link";
import {
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  Clock,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceIcon from "@/components/ServiceIcon";
import { serviceItems } from "@/data/services";

type PromoItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type HighlightItem = {
  value: string;
  label: string;
  icon: LucideIcon;
};

type WhyChooseUsItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const promos: PromoItem[] = [
  {
    title: "Booking cepat",
    description:
      "Pelanggan bisa memilih layanan, mengisi data, dan booking servis langsung dari website.",
    icon: CalendarCheck,
  },
  {
    title: "Layanan lengkap",
    description:
      "Mulai dari servis ringan, ganti oli, tune up, rem, aki, sampai cek kelistrikan motor.",
    icon: BadgeCheck,
  },
  {
    title: "Admin terkelola",
    description:
      "Data booking tersimpan rapi dan dapat dikelola melalui dashboard admin.",
    icon: ClipboardList,
  },
];

const openingHours = [
  { day: "Senin - Jumat", time: "08.00 - 17.00" },
  { day: "Sabtu", time: "08.00 - 15.00" },
  { day: "Minggu", time: "Tutup" },
];

const highlights: HighlightItem[] = [
  { value: "6+", label: "Layanan Bengkel", icon: BadgeCheck },
  { value: "24/7", label: "Booking Online", icon: CalendarCheck },
  { value: "Rapi", label: "Data Admin", icon: LayoutDashboard },
];

const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Cepat",
    description:
      "Pelanggan bisa melakukan booking tanpa harus datang langsung ke bengkel.",
    icon: CalendarCheck,
  },
  {
    title: "Aman",
    description:
      "Layanan fokus pada pengecekan komponen penting seperti rem, mesin, aki, dan kelistrikan.",
    icon: ShieldCheck,
  },
  {
    title: "Terkelola",
    description:
      "Admin dapat memantau booking, mengubah status, dan memberi notifikasi ke pelanggan.",
    icon: LayoutDashboard,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.25),transparent_35%),linear-gradient(135deg,#020617,#0f172a_45%,#082f49)]" />
        <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl sm:right-10 sm:h-80 sm:w-80" />

        <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
          <div className="text-center lg:text-left">
            <p className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300 lg:mx-0">
              <Sparkles className="h-4 w-4" />
              Bengkel motor modern
            </p>

            <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              Servis motor jadi lebih{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                mudah
              </span>{" "}
              dan terkelola.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0">
              Gilar Garage membantu pelanggan melihat layanan bengkel, melakukan
              booking servis, dan mendapatkan informasi status servis dengan
              lebih cepat.
            </p>

            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
              >
                <CalendarCheck className="h-5 w-5" />
                Booking Servis
              </Link>

              <Link
                href="/layanan"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 px-7 py-3.5 text-center text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
              >
                <BadgeCheck className="h-5 w-5" />
                Lihat Layanan
              </Link>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur"
                  >
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20 lg:mx-0">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="text-2xl font-black text-blue-300">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-blue-500/20 bg-white/[0.04] p-4 shadow-2xl shadow-blue-950/40 backdrop-blur sm:p-5">
            <div
              className="relative flex min-h-[28rem] items-end overflow-hidden rounded-[1.5rem] bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(2, 6, 23, 0.96), rgba(15, 23, 42, 0.1)), url('/images/hero-garage.jpg')",
              }}
            >
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/10 px-4 py-2 text-xs font-bold text-green-300 backdrop-blur">
                <Clock className="h-4 w-4" />
                Buka hari ini
              </div>

              <div className="p-6 sm:p-8">
                <p className="mb-3 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-200 backdrop-blur">
                  <ShieldCheck className="h-4 w-4" />
                  Gilar Garage
                </p>

                <h3 className="max-w-md text-2xl font-black leading-tight text-white sm:text-4xl">
                  Perawatan motor harian lebih praktis.
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
                  Pilih layanan, isi data booking, dan admin bengkel dapat
                  mengelola pesanan langsung dari dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
            Keunggulan
          </p>

          <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Dibuat untuk pelanggan dan admin bengkel
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Website ini membantu proses booking servis menjadi lebih cepat,
            rapi, dan profesional.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {promos.map((promo) => {
            const Icon = promo.icon;

            return (
              <div
                key={promo.title}
                className="group rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-6 shadow-sm shadow-blue-950/30 transition hover:-translate-y-1 hover:border-blue-400/50 hover:bg-slate-900"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20 transition group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-black text-white">
                  {promo.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {promo.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="layanan"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
              Layanan bengkel
            </p>

            <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Pilih layanan sesuai kebutuhan motor
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Mulai dari servis ringan, ganti oli, tune up, rem, aki, sampai
              pengecekan kelistrikan.
            </p>
          </div>

          <Link
            href="/layanan"
            className="w-full rounded-full border border-blue-500 px-6 py-3 text-center text-sm font-bold text-blue-300 transition hover:bg-blue-500/10 sm:w-auto"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceItems.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-[2rem] border border-blue-500/20 bg-slate-900/80 shadow-sm shadow-blue-950/30 transition hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-blue-500/20"
            >
              <div
                className="relative flex h-48 items-end bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(2, 6, 23, 0.95), rgba(15, 23, 42, 0.15)), url('${item.image}')`,
                }}
              >
                <div className="absolute right-4 top-4 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-200 backdrop-blur">
                  Rp {item.price.toLocaleString("id-ID")}
                </div>

                <div className="p-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/30 backdrop-blur transition group-hover:scale-110">
                    <ServiceIcon name={item.icon} className="h-7 w-7" />
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="mb-2 text-sm font-bold text-blue-400">
                  {item.category}
                </p>

                <h3 className="text-xl font-black text-white">{item.name}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/layanan/${item.slug}`}
                    className="rounded-full border border-blue-500 px-4 py-2.5 text-center text-sm font-bold text-blue-300 transition hover:bg-blue-500/10 sm:flex-1"
                  >
                    Detail
                  </Link>

                  <Link
                    href="/booking"
                    className="rounded-full bg-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-500 sm:flex-1"
                  >
                    Booking
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="tentang"
        className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
              Tentang kami
            </p>

            <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Bengkel motor dengan layanan praktis dan tampilan digital modern
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Gilar Garage adalah website bengkel motor yang membantu pelanggan
              melihat layanan, melakukan booking, dan memudahkan admin dalam
              mengelola data servis.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-blue-500/20 bg-slate-950/60 p-6"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-2xl font-black text-blue-300">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="kontak"
        className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_0.9fr]"
      >
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
            Jam buka & lokasi
          </p>

          <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Datang langsung atau booking dulu dari website
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Hubungi Gilar Garage melalui WhatsApp atau isi form booking agar
            admin dapat menyiapkan layanan servis sesuai kebutuhan motor kamu.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
            >
              <CalendarCheck className="h-5 w-5" />
              Booking Sekarang
            </Link>

            <a
              href="https://wa.me/6282250526055"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 px-6 py-3 text-center text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
            >
              <MessageCircle className="h-5 w-5" />
              Chat WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/30 sm:p-6">
          <h3 className="text-2xl font-black text-white">
            Informasi Bengkel
          </h3>

          <div className="mt-6 space-y-4">
            {openingHours.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between gap-4 rounded-2xl border border-blue-500/10 bg-slate-950/60 px-4 py-4"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-slate-300">
                  <Clock className="h-5 w-5 text-blue-300" />
                  {item.day}
                </span>
                <span className="text-sm font-black text-blue-300">
                  {item.time}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-blue-500/10 bg-slate-950/60 p-5">
            <p className="flex items-center gap-3 text-sm font-black text-white">
              <MapPin className="h-5 w-5 text-blue-300" />
              Alamat
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Desa Tanjung Lay
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}