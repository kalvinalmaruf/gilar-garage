import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  MessageCircle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceIcon from "@/components/ServiceIcon";
import { serviceItems } from "@/data/services";

type ServiceStat = {
  value: string;
  label: string;
  icon: LucideIcon;
};

const serviceStats: ServiceStat[] = [
  {
    value: `${serviceItems.length}+`,
    label: "Layanan tersedia",
    icon: BadgeCheck,
  },
  {
    value: "Online",
    label: "Booking servis",
    icon: CalendarCheck,
  },
  {
    value: "Rapi",
    label: "Data admin",
    icon: ClipboardList,
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_35%),linear-gradient(135deg,#020617,#0f172a_45%,#082f49)]" />
        <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
              <Sparkles className="h-4 w-4" />
              Layanan Gilar Garage
            </p>

            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
              Pilih layanan terbaik untuk{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                motor kamu
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Temukan layanan servis, perawatan, dan pengecekan motor sesuai
              kebutuhan. Kamu bisa melihat detail layanan atau langsung mengisi
              form booking online.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
              >
                <CalendarCheck className="h-5 w-5" />
                Booking Servis
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 px-7 py-3.5 text-center text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
              >
                <ArrowLeft className="h-5 w-5" />
                Kembali ke Beranda
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {serviceStats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                    <Icon className="h-6 w-6" />
                  </div>

                  <p className="text-2xl font-black text-blue-300">
                    {item.value}
                  </p>

                  <p className="mt-2 text-sm font-medium text-slate-400">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400 sm:text-sm">
              Semua layanan
            </p>

            <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Daftar layanan bengkel
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Harga dapat berubah sesuai kondisi motor dan kebutuhan spare part.
            Silakan booking terlebih dahulu untuk konsultasi layanan.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-[2rem] border border-blue-500/20 bg-slate-900/80 shadow-sm shadow-blue-950/30 transition hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-blue-500/20"
            >
              <div
                className="relative flex h-52 items-end bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(2, 6, 23, 0.96), rgba(15, 23, 42, 0.12)), url('${item.image}')`,
                }}
              >
                <div className="absolute right-4 top-4 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-200 backdrop-blur">
                  Mulai Rp {item.price.toLocaleString("id-ID")}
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
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-500 sm:flex-1"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Booking
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 text-center shadow-2xl shadow-blue-950/40 sm:p-10">
          <p className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
            <MessageCircle className="h-4 w-4" />
            Butuh bantuan?
          </p>

          <h2 className="mx-auto max-w-2xl text-2xl font-black leading-tight sm:text-4xl">
            Konsultasikan kebutuhan servis motor kamu sekarang.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Admin Gilar Garage siap membantu memilih layanan yang sesuai dengan
            kondisi motor kamu.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
            >
              <CalendarCheck className="h-5 w-5" />
              Isi Form Booking
            </Link>

            <a
              href="https://wa.me/6282250526055"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 px-7 py-3.5 text-center text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
            >
              <MessageCircle className="h-5 w-5" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}