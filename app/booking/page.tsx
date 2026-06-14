"use client";

import { useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  FileText,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceIcon from "@/components/ServiceIcon";
import { serviceItems } from "@/data/services";

type BookingForm = {
  name: string;
  phone: string;
  motorType: string;
  serviceSlug: string;
  date: string;
  note: string;
};

type BookingStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const bookingSteps: BookingStep[] = [
  {
    number: "01",
    title: "Isi data",
    description: "Lengkapi nama, nomor WhatsApp, motor, dan tanggal booking.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Masuk admin",
    description: "Data booking otomatis tersimpan ke dashboard admin.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Konfirmasi",
    description: "Pesan booking akan terbuka melalui WhatsApp Gilar Garage.",
    icon: MessageCircle,
  },
];

function formatDateForMessage(date: string) {
  if (!date) {
    return "-";
  }

  return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function BookingPage() {
  const [form, setForm] = useState<BookingForm>({
    name: "",
    phone: "",
    motorType: "",
    serviceSlug: serviceItems[0]?.slug || "",
    date: "",
    note: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const selectedService = useMemo(() => {
    return (
      serviceItems.find((item) => item.slug === form.serviceSlug) ||
      serviceItems[0]
    );
  }, [form.serviceSlug]);

  const minBookingDate = new Date().toISOString().split("T")[0];

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setSuccessMessage("");

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setSuccessMessage("");

      const serviceName = selectedService?.name || "Layanan bengkel";
      const formattedDate = formatDateForMessage(form.date);

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          motorType: form.motorType,
          serviceName,
          date: form.date,
          note: form.note,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Booking gagal dikirim.");
        return;
      }

      const message = `Halo Gilar Garage, saya ingin booking servis.

Nama: ${form.name}
Nomor WhatsApp: ${form.phone}
Jenis motor: ${form.motorType}
Layanan: ${serviceName}
Tanggal booking: ${formattedDate}
Catatan: ${form.note || "-"}`;

      const whatsappUrl = `https://wa.me/6282250526055?text=${encodeURIComponent(
        message,
      )}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setSuccessMessage(
        "Booking berhasil dikirim. Data sudah masuk ke sistem admin Gilar Garage.",
      );

      setForm({
        name: "",
        phone: "",
        motorType: "",
        serviceSlug: serviceItems[0]?.slug || "",
        date: "",
        note: "",
      });
    } catch (error) {
      console.error("Booking submit error:", error);
      alert("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.25),transparent_35%),linear-gradient(135deg,#020617,#0f172a_45%,#082f49)]" />
        <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl sm:h-80 sm:w-80" />

        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="mb-5 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
              <Sparkles className="h-4 w-4" />
              Booking servis
            </p>

            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Booking servis motor di{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                Gilar Garage
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Isi data booking dengan lengkap, pilih layanan yang kamu butuhkan,
              lalu data akan tersimpan ke sistem admin dan pesan akan diarahkan
              ke WhatsApp Gilar Garage.
            </p>

            <div className="mt-8 grid gap-4">
              {bookingSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className="rounded-[2rem] border border-blue-500/20 bg-white/[0.04] p-5 backdrop-blur"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div>
                        <p className="mb-1 text-xs font-black uppercase tracking-[0.22em] text-blue-400">
                          {step.number}
                        </p>
                        <h3 className="font-black text-white">{step.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-[2rem] border border-blue-500/20 bg-slate-900/70 p-5">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-blue-400">
                <Phone className="h-4 w-4" />
                Kontak cepat
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Butuh tanya dulu sebelum booking? Hubungi admin Gilar Garage
                melalui WhatsApp.
              </p>

              <a
                href="https://wa.me/6282250526055"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-400/40 px-5 py-2.5 text-sm font-bold text-blue-200 transition hover:bg-blue-500/10"
              >
                <MessageCircle className="h-5 w-5" />
                Chat WhatsApp
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-blue-500/20 bg-slate-900/85 p-5 shadow-2xl shadow-blue-950/40 backdrop-blur sm:p-6 lg:p-8"
          >
            <div className="mb-6">
              <p className="mb-3 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                <ClipboardList className="h-4 w-4" />
                Form pelanggan
              </p>

              <h2 className="text-2xl font-black text-white sm:text-3xl">
                Lengkapi data booking
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Pastikan data yang kamu isi sudah benar agar admin mudah
                menghubungi kamu.
              </p>
            </div>

            {successMessage && (
              <div className="mb-6 flex gap-3 rounded-3xl border border-green-500/20 bg-green-500/10 p-4 text-sm leading-6 text-green-300">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0" />
                <p>{successMessage}</p>
              </div>
            )}

            <div className="grid gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                >
                  <UserRound className="h-4 w-4 text-blue-300" />
                  Nama pelanggan
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Contoh: Kalvin"
                  className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                >
                  <Phone className="h-4 w-4 text-blue-300" />
                  Nomor WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="Contoh: 082250526055"
                  className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                />
              </div>

              <div>
                <label
                  htmlFor="motorType"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                >
                  <Wrench className="h-4 w-4 text-blue-300" />
                  Jenis motor
                </label>
                <input
                  id="motorType"
                  name="motorType"
                  type="text"
                  value={form.motorType}
                  onChange={handleChange}
                  required
                  placeholder="Contoh: Honda Beat, Vario, Mio, NMAX"
                  className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                />
              </div>

              <div>
                <label
                  htmlFor="serviceSlug"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                >
                  <CalendarCheck className="h-4 w-4 text-blue-300" />
                  Pilih layanan
                </label>
                <select
                  id="serviceSlug"
                  name="serviceSlug"
                  value={form.serviceSlug}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                >
                  {serviceItems.map((item) => (
                    <option key={item.id} value={item.slug}>
                      {item.name} - Mulai Rp{" "}
                      {item.price.toLocaleString("id-ID")}
                    </option>
                  ))}
                </select>
              </div>

              {selectedService && (
                <div className="rounded-3xl border border-blue-500/10 bg-slate-950/70 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                    Layanan dipilih
                  </p>

                  <div className="mt-4 flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                      <ServiceIcon
                        name={selectedService.icon}
                        className="h-7 w-7"
                      />
                    </div>

                    <div>
                      <h3 className="font-black text-white">
                        {selectedService.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {selectedService.description}
                      </p>
                      <p className="mt-3 text-sm font-black text-blue-300">
                        Mulai Rp {selectedService.price.toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="date"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                >
                  <CalendarDays className="h-4 w-4 text-blue-300" />
                  Tanggal booking
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={minBookingDate}
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label
                  htmlFor="note"
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                >
                  <FileText className="h-4 w-4 text-blue-300" />
                  Catatan tambahan
                </label>
                <textarea
                  id="note"
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Contoh: Motor susah distarter, rem kurang pakem, atau ingin ganti oli."
                  className="w-full resize-none rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <Send className="h-5 w-5" />
                {isSubmitting
                  ? "Mengirim booking..."
                  : "Kirim Booking Sekarang"}
              </button>

              <p className="text-center text-xs leading-6 text-slate-500">
                Setelah booking berhasil, WhatsApp akan terbuka untuk
                konfirmasi pesan ke admin Gilar Garage.
              </p>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}