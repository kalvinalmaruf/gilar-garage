import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { serviceItems } from "@/data/services";

const promos = [
  {
    title: "Paket servis hemat",
    description:
      "Servis ringan + cek rem + cek kelistrikan mulai dari harga terjangkau.",
    icon: "🔥",
  },
  {
    title: "Cek motor harian",
    description:
      "Cocok untuk motor yang digunakan setiap hari agar tetap aman dan nyaman.",
    icon: "🏍️",
  },
  {
    title: "Booking lebih mudah",
    description:
      "Pilih layanan dari website, lalu langsung booking melalui WhatsApp.",
    icon: "📲",
  },
];

const openingHours = [
  { day: "Senin - Jumat", time: "08.00 - 17.00" },
  { day: "Sabtu", time: "08.00 - 15.00" },
  { day: "Minggu", time: "Tutup" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
        <div className="absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-600/30 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-10 right-0 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl sm:right-10 sm:h-72 sm:w-72" />

        <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p className="mx-auto mb-4 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 sm:text-sm lg:mx-0">
              Bengkel motor terpercaya
            </p>

            <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Rawat motor kamu di{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Gilar Garage
              </span>
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
              Gilar Garage siap membantu perawatan, servis, dan pengecekan motor
              agar tetap nyaman, aman, dan bertenaga saat digunakan setiap hari.
            </p>

            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#layanan"
                className="rounded-full bg-blue-600 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                Lihat Layanan
              </a>

              <a
                href="https://wa.me/6282250526055"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-blue-400 px-6 py-3 text-center font-semibold text-blue-200 transition hover:bg-blue-500/10"
              >
                Booking via WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/70 p-5 shadow-2xl shadow-blue-950/40 backdrop-blur sm:p-6">
            <div
              className="relative flex min-h-72 items-end overflow-hidden rounded-[1.5rem] bg-cover bg-center sm:min-h-96"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(2, 6, 23, 0.95), rgba(15, 23, 42, 0.25)), url('/images/hero-garage.jpg')",
              }}
            >
              <div className="p-6">
                <p className="mb-2 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-200">
                  Gilar Garage
                </p>

                <h3 className="text-2xl font-black text-white sm:text-3xl">
                  Servis motor lebih mudah dan cepat
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
                  Pilih layanan, cek detail, lalu booking langsung melalui
                  WhatsApp.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl border border-blue-500/20 bg-slate-950/70 p-4">
                <p className="text-xl font-black text-blue-300">6+</p>
                <p className="mt-1 text-xs text-slate-400">Layanan</p>
              </div>

              <div className="rounded-2xl border border-blue-500/20 bg-slate-950/70 p-4">
                <p className="text-xl font-black text-blue-300">Cepat</p>
                <p className="mt-1 text-xs text-slate-400">Booking</p>
              </div>

              <div className="rounded-2xl border border-blue-500/20 bg-slate-950/70 p-4">
                <p className="text-xl font-black text-blue-300">Aman</p>
                <p className="mt-1 text-xs text-slate-400">Servis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
            Promo & kemudahan
          </p>

          <h2 className="text-2xl font-black sm:text-3xl md:text-4xl">
            Layanan lebih mudah untuk pelanggan
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Website ini dibuat agar pelanggan bisa melihat layanan bengkel dan
            melakukan booking dengan lebih cepat.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {promos.map((promo) => (
            <div
              key={promo.title}
              className="rounded-3xl border border-blue-500/20 bg-slate-900/80 p-5 shadow-sm shadow-blue-950/30 sm:p-6"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl ring-1 ring-blue-400/20">
                {promo.icon}
              </div>

              <h3 className="text-lg font-bold text-white">{promo.title}</h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {promo.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="layanan"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
            Layanan bengkel
          </p>

          <h2 className="text-2xl font-black sm:text-3xl md:text-4xl">
            Pilihan layanan Gilar Garage
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Pilih layanan sesuai kebutuhan motor kamu. Mulai dari servis ringan,
            ganti oli, tune up, rem, aki, sampai pengecekan kelistrikan.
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
                  className="relative flex h-44 items-end bg-cover bg-center"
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

        <div className="mt-10 text-center">
          <Link
            href="/layanan"
            className="inline-block rounded-full border border-blue-500 px-6 py-3 font-semibold text-blue-300 transition hover:bg-blue-500/10"
          >
            Lihat semua layanan
          </Link>
        </div>
      </section>

      <section
        id="tentang"
        className="bg-gradient-to-br from-slate-900 to-blue-950 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
            Tentang kami
          </p>

          <h2 className="text-2xl font-black sm:text-3xl md:text-4xl">
            Bengkel motor dengan pelayanan cepat dan rapi
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            Gilar Garage adalah bengkel motor yang melayani perawatan dan
            perbaikan motor harian. Website ini dibuat sebagai latihan belajar
            Next.js dengan studi kasus bengkel motor yang terlihat lebih modern
            dan profesional.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-blue-500/20 bg-slate-950/50 p-5 sm:p-6">
              <h3 className="text-xl font-black text-blue-300 sm:text-2xl">
                Cepat
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Layanan dibuat praktis agar pelanggan mudah memilih kebutuhan
                servis motor.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-500/20 bg-slate-950/50 p-5 sm:p-6">
              <h3 className="text-xl font-black text-blue-300 sm:text-2xl">
                Aman
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Fokus pada pengecekan komponen penting seperti rem, mesin, aki,
                dan kelistrikan.
              </p>
            </div>

            <div className="rounded-3xl border border-blue-500/20 bg-slate-950/50 p-5 sm:col-span-2 sm:p-6 lg:col-span-1">
              <h3 className="text-xl font-black text-blue-300 sm:text-2xl">
                Rapi
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Tampilan website dibuat modern agar cocok dijadikan bahan
                belajar dan portofolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="kontak"
        className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2"
      >
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
            Jam buka & lokasi
          </p>

          <h2 className="text-2xl font-black sm:text-3xl md:text-4xl">
            Datang langsung atau booking dulu lewat WhatsApp
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Untuk latihan project ini, alamat masih bisa kamu sesuaikan nanti.
            Bagian ini penting agar website bengkel terlihat seperti website
            bisnis yang lengkap.
          </p>

          <a
            href="https://wa.me/6282250526055"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block w-full rounded-full bg-blue-600 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 sm:w-auto"
          >
            Booking via WhatsApp
          </a>
        </div>

        <div className="rounded-3xl border border-blue-500/20 bg-slate-900/80 p-5 sm:p-6">
          <h3 className="text-xl font-black text-white">Informasi bengkel</h3>

          <div className="mt-5 space-y-4">
            {openingHours.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between rounded-2xl border border-blue-500/10 bg-slate-950/60 px-4 py-3"
              >
                <span className="text-sm text-slate-300">{item.day}</span>
                <span className="text-sm font-bold text-blue-300">
                  {item.time}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-blue-500/10 bg-slate-950/60 p-4">
            <p className="text-sm font-bold text-white">Alamat</p>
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