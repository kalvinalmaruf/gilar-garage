"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Beranda", href: "/" },
    { label: "Layanan", href: "/layanan" },
    { label: "Tentang", href: "/#tentang" },
    { label: "Kontak", href: "/#kontak" },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-blue-500/20 bg-slate-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="/"
          className="text-lg font-black tracking-wide text-white sm:text-xl"
        >
          Gilar<span className="text-blue-400">Garage</span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://wa.me/6282250526055"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 md:inline-block"
        >
          Booking
        </a>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-blue-500/30 px-3 py-2 text-sm font-bold text-white md:hidden"
          aria-label="Buka menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-blue-500/20 bg-slate-950 px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-blue-500/10 hover:text-blue-300"
              >
                {link.label}
              </a>
            ))}

            <a
              href="https://wa.me/6282250526055"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Booking via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}