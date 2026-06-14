"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarCheck,
  Home,
  Info,
  ListChecks,
  Menu,
  Phone,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

type NavLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const navLinks: NavLink[] = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Layanan", href: "/layanan", icon: ListChecks },
  { label: "Tentang", href: "/#tentang", icon: Info },
  { label: "Kontak", href: "/#kontak", icon: Phone },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (href === "/layanan") {
      return pathname.startsWith("/layanan");
    }

    return false;
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/85 text-white shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-600/25 transition group-hover:scale-105">
            <Wrench className="h-6 w-6" strokeWidth={2.5} />
          </div>

          <div>
            <p className="text-lg font-black leading-none tracking-wide sm:text-xl">
              Gilar<span className="text-blue-400">Garage</span>
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              Motor Service
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActiveLink(link.href)
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-300 hover:bg-white/5 hover:text-blue-300"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:shadow-blue-500/40"
          >
            <CalendarCheck className="h-5 w-5" />
            Booking Servis
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/30 bg-white/[0.03] text-white transition hover:bg-blue-500/10 md:hidden"
          aria-label="Buka menu"
        >
          {isOpen ? (
            <X className="h-6 w-6" strokeWidth={2.5} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={2.5} />
          )}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActiveLink(link.href)
                      ? "bg-blue-600 text-white"
                      : "text-slate-200 hover:bg-blue-500/10 hover:text-blue-300"
                  }`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/10 bg-blue-500/10 text-blue-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/booking"
              onClick={() => setIsOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/25"
            >
              <CalendarCheck className="h-5 w-5" />
              Booking Servis Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}