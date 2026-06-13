const footerLinks = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Kontak", href: "/#kontak" },
];

const contactInfo = [
  { label: "WhatsApp", value: "0822-5052-6055" },
  { label: "Jam buka", value: "Senin - Sabtu, 08.00 - 17.00" },
  { label: "Alamat", value: "Desa Tanjung Lay" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-blue-500/20 bg-slate-950 px-4 py-12 text-white sm:px-6">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 rounded-[2rem] border border-blue-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="mb-3 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                Gilar Garage
              </p>

              <h2 className="max-w-2xl text-2xl font-black leading-tight sm:text-3xl">
                Motor bermasalah? Booking servis sekarang dengan cepat.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Pilih layanan bengkel yang kamu butuhkan, lalu hubungi kami
                melalui WhatsApp untuk konsultasi dan booking jadwal servis.
              </p>
            </div>

            <a
              href="https://wa.me/6282250526055"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:bg-blue-500 sm:w-auto"
            >
              Booking via WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-black tracking-wide">
              Gilar<span className="text-blue-400">Garage</span>
            </h3>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              Bengkel motor modern untuk servis, perawatan, dan pengecekan
              motor harian agar tetap nyaman, aman, dan bertenaga saat
              digunakan.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                Servis motor
              </span>
              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                Ganti oli
              </span>
              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                Tune up
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-blue-300">
              Navigasi
            </h4>

            <div className="mt-5 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group flex w-fit items-center gap-2 text-sm text-slate-400 transition hover:text-blue-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 opacity-60 transition group-hover:opacity-100" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-blue-300">
              Kontak
            </h4>

            <div className="mt-5 space-y-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-blue-500/20 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Gilar Garage. Semua hak dilindungi.</p>

          <p>
            Dibuat dengan{" "}
            <span className="font-semibold text-blue-400">Next.js</span> oleh
            Kalvin.
          </p>
        </div>
      </div>
    </footer>
  );
}