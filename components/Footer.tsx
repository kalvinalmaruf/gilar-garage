import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Home,
  Info,
  ListChecks,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import ServiceIcon from "@/components/ServiceIcon";
import type { ServiceIconName } from "@/data/services";

type FooterLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type ContactInfo = {
  label: string;
  value: string;
  icon: LucideIcon;
};

type ServiceTag = {
  label: string;
  icon: ServiceIconName;
};

const footerLinks: FooterLink[] = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Layanan", href: "/layanan", icon: ListChecks },
  { label: "Tentang", href: "/#tentang", icon: Info },
  { label: "Kontak", href: "/#kontak", icon: Phone },
];

const contactInfo: ContactInfo[] = [
  { label: "WhatsApp", value: "0822-5052-6055", icon: MessageCircle },
  { label: "Jam buka", value: "Senin - Sabtu, 08.00 - 17.00", icon: Clock },
  { label: "Alamat", value: "Desa Tanjung Lay", icon: MapPin },
];

const serviceTags: ServiceTag[] = [
  { label: "Servis ringan", icon: "wrench" },
  { label: "Ganti oli", icon: "oil" },
  { label: "Tune up", icon: "gauge" },
  { label: "Servis rem", icon: "brake" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 px-4 py-12 text-white sm:px-6">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 shadow-2xl shadow-blue-950/40 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                <Sparkles className="h-4 w-4" />
                Booking cepat
              </p>

              <h2 className="max-w-2xl text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">
                Motor bermasalah? Jadwalkan servis tanpa harus antre lama.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Pilih layanan bengkel, isi form booking, lalu data pelanggan
                akan masuk ke sistem admin Gilar Garage.
              </p>
            </div>

            <div className="grid gap-3">
              <Link
                href="/booking"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
              >
                <CalendarCheck className="h-5 w-5" />
                Booking Servis
              </Link>

              <a
                href="https://wa.me/6282250526055"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-400/40 px-6 py-3 text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
              >
                <MessageCircle className="h-5 w-5" />
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.7fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-600/25">
                <Wrench className="h-6 w-6" />
              </div>

              <div>
                <h3 className="text-2xl font-black tracking-wide">
                  Gilar<span className="text-blue-400">Garage</span>
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                  Motor Service
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Bengkel motor modern untuk servis, perawatan, dan pengecekan
              motor harian agar tetap nyaman, aman, dan bertenaga saat
              digunakan.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {serviceTags.map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-300"
                >
                  <ServiceIcon name={tag.icon} className="h-4 w-4" />
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.22em] text-blue-300">
              Navigasi
            </h4>

            <div className="mt-5 flex flex-col gap-3">
              {footerLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="group flex w-fit items-center gap-3 text-sm font-medium text-slate-400 transition hover:text-blue-300"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-500/10 bg-blue-500/10 text-blue-300 transition group-hover:scale-105 group-hover:border-blue-400/30">
                      <Icon className="h-4 w-4" />
                    </span>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.22em] text-blue-300">
              Kontak
            </h4>

            <div className="mt-5 space-y-3">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex gap-4 rounded-2xl border border-blue-500/10 bg-slate-900/70 p-4 transition hover:border-blue-400/30 hover:bg-slate-900"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-slate-200">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Gilar Garage. Semua hak dilindungi.</p>

          <p className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-blue-400" />
            Dibuat dengan{" "}
            <span className="font-semibold text-blue-400">Next.js</span> oleh
            Kalvin.
          </p>
        </div>
      </div>
    </footer>
  );
}