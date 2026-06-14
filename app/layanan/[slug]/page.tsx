import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  MessageCircle,
  Sparkles,
  WalletCards,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceIcon from "@/components/ServiceIcon";
import { serviceItems } from "@/data/services";

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return serviceItems.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;

  const service = serviceItems.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = serviceItems
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Halo Gilar Garage, saya ingin booking layanan ${service.name}.`,
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.25),transparent_35%),linear-gradient(135deg,#020617,#0f172a_45%,#082f49)]" />
        <div className="absolute right-0 top-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute bottom-10 left-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/layanan"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-500/40 bg-white/[0.03] px-5 py-2.5 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke layanan
            </Link>

            <Link
              href="/booking"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
            >
              <CalendarCheck className="h-4 w-4" />
              Booking Sekarang
            </Link>
          </div>

          <section className="overflow-hidden rounded-[2rem] border border-blue-500/20 bg-slate-900/80 shadow-2xl shadow-blue-950/40">
            <div
              className="relative flex min-h-[28rem] items-end bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(2, 6, 23, 0.98), rgba(15, 23, 42, 0.14)), url('${service.image}')`,
              }}
            >
              <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-200 backdrop-blur">
                <BadgeCheck className="h-4 w-4" />
                {service.category}
              </div>

              <div className="p-5 sm:p-8 lg:p-10">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/30 backdrop-blur">
                  <ServiceIcon name={service.icon} className="h-8 w-8" />
                </div>

                <p className="mb-3 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300 backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  Detail layanan
                </p>

                <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  {service.name}
                </h1>
              </div>
            </div>

            <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_340px] lg:p-10">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-blue-400">
                  <ClipboardList className="h-4 w-4" />
                  Deskripsi layanan
                </p>

                <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base sm:leading-8">
                  {service.detail}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl border border-blue-500/10 bg-slate-950/60 p-5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                      <BadgeCheck className="h-5 w-5" />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                      Kategori
                    </p>
                    <p className="mt-3 text-sm font-black text-blue-300">
                      {service.category}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-blue-500/10 bg-slate-950/60 p-5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                      <WalletCards className="h-5 w-5" />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                      Harga
                    </p>
                    <p className="mt-3 text-sm font-black text-blue-300">
                      Mulai Rp {service.price.toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-blue-500/10 bg-slate-950/60 p-5">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                      <CalendarCheck className="h-5 w-5" />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                      Booking
                    </p>
                    <p className="mt-3 text-sm font-black text-blue-300">
                      Online
                    </p>
                  </div>
                </div>
              </div>

              <aside className="h-fit rounded-[2rem] border border-blue-500/20 bg-slate-950/70 p-5">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>

                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-400">
                  Ringkasan
                </p>

                <h2 className="mt-4 text-2xl font-black text-white">
                  {service.name}
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {service.description}
                </p>

                <div className="mt-5 rounded-2xl border border-blue-500/10 bg-slate-900/70 p-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                    <WalletCards className="h-4 w-4" />
                    Estimasi harga
                  </p>
                  <p className="mt-2 text-2xl font-black text-blue-300">
                    Rp {service.price.toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="mt-6 grid gap-3">
                  <Link
                    href="/booking"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
                  >
                    <CalendarCheck className="h-5 w-5" />
                    Isi Form Booking
                  </Link>

                  <a
                    href={`https://wa.me/6282250526055?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-400/40 px-6 py-3 text-center text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat WhatsApp
                  </a>
                </div>
              </aside>
            </div>
          </section>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              Layanan lainnya
            </p>

            <h2 className="text-3xl font-black tracking-tight">
              Rekomendasi layanan
            </h2>
          </div>

          <Link
            href="/layanan"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-500 px-5 py-2.5 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
          >
            <BadgeCheck className="h-4 w-4" />
            Lihat semua layanan
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((item) => (
            <Link
              key={item.id}
              href={`/layanan/${item.slug}`}
              className="group overflow-hidden rounded-[2rem] border border-blue-500/20 bg-slate-900/80 transition hover:-translate-y-1 hover:border-blue-400/50"
            >
              <div
                className="flex h-40 items-end bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(2, 6, 23, 0.95), rgba(15, 23, 42, 0.12)), url('${item.image}')`,
                }}
              >
                <div className="p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/30 backdrop-blur transition group-hover:scale-110">
                    <ServiceIcon name={item.icon} className="h-6 w-6" />
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="text-sm font-bold text-blue-400">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-black text-white">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}