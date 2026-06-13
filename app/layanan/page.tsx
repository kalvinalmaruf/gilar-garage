import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { serviceItems } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
        <div className="absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-10 right-0 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl sm:h-72 sm:w-72" />

        <div className="relative mx-auto max-w-6xl text-center">
          <p className="mx-auto mb-4 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 sm:text-sm">
            Layanan Gilar Garage
          </p>

          <h1 className="mx-auto max-w-4xl text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Pilih layanan terbaik untuk{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              motor kamu
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            Temukan layanan servis, perawatan, dan pengecekan motor sesuai
            kebutuhan. Kamu bisa melihat detail layanan atau langsung booking
            melalui WhatsApp.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="rounded-full border border-blue-500 px-6 py-3 text-center font-semibold text-blue-300 transition hover:bg-blue-500/10"
            >
              Kembali ke beranda
            </Link>

            <a
              href="https://wa.me/6282250526055"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-600 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
            >
              Booking via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
              Semua layanan
            </p>

            <h2 className="text-2xl font-black sm:text-3xl md:text-4xl">
              Daftar layanan bengkel
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Harga dapat berubah sesuai kondisi motor dan kebutuhan spare part.
            Silakan booking terlebih dahulu untuk konsultasi layanan.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map((item) => {
            const whatsappMessage = encodeURIComponent(
              `Halo Gilar Garage, saya ingin booking layanan ${item.name}.`,
            );

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-blue-500/20 bg-slate-900/80 shadow-sm shadow-blue-950/30 transition hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-blue-500/20"
              >
                <div
                  className="relative flex h-48 items-end bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(2, 6, 23, 0.95), rgba(15, 23, 42, 0.15)), url('${item.image}')`,
                  }}
                >
                  <div className="p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-2xl ring-1 ring-blue-400/30 backdrop-blur">
                      {item.icon}
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="mb-2 text-sm font-medium text-blue-400">
                    {item.category}
                  </p>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>

                  <p className="mt-5 text-base font-bold text-blue-300 sm:text-lg">
                    Mulai Rp {item.price.toLocaleString("id-ID")}
                  </p>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href={`/layanan/${item.slug}`}
                      className="rounded-full border border-blue-500 px-4 py-2 text-center text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10 sm:flex-1"
                    >
                      Detail
                    </Link>

                    <a
                      href={`https://wa.me/6282250526055?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-500 sm:flex-1"
                    >
                      Booking
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}