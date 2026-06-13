"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { serviceItems } from "@/data/services";

type BookingForm = {
  name: string;
  phone: string;
  motorType: string;
  serviceSlug: string;
  date: string;
  note: string;
};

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

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);

      const selectedService = serviceItems.find(
        (item) => item.slug === form.serviceSlug,
      );

      const serviceName = selectedService?.name || "Layanan bengkel";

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
Tanggal booking: ${form.date}
Catatan: ${form.note || "-"}`;

      const whatsappUrl = `https://wa.me/6282250526055?text=${encodeURIComponent(
        message,
      )}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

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
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
        <div className="absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-10 right-0 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl sm:h-72 sm:w-72" />

        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 sm:text-sm">
              Booking servis
            </p>

            <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Booking servis motor di{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Gilar Garage
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              Isi data booking dengan lengkap, pilih layanan yang kamu butuhkan,
              lalu data akan dikirim ke sistem dan pesan akan otomatis diarahkan
              ke WhatsApp Gilar Garage.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-blue-500/20 bg-slate-900/70 p-5">
                <p className="text-2xl font-black text-blue-300">01</p>
                <p className="mt-2 text-sm text-slate-400">Isi data</p>
              </div>

              <div className="rounded-3xl border border-blue-500/20 bg-slate-900/70 p-5">
                <p className="text-2xl font-black text-blue-300">02</p>
                <p className="mt-2 text-sm text-slate-400">Kirim ke API</p>
              </div>

              <div className="rounded-3xl border border-blue-500/20 bg-slate-900/70 p-5">
                <p className="text-2xl font-black text-blue-300">03</p>
                <p className="mt-2 text-sm text-slate-400">Buka WhatsApp</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/40 sm:p-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-black text-white">Form booking</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Pastikan data yang kamu isi sudah benar sebelum dikirim.
              </p>
            </div>

            <div className="grid gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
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
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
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
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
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
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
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

              <div>
                <label
                  htmlFor="date"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
                  Tanggal booking
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                />
              </div>

              <div>
                <label
                  htmlFor="note"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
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
                className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isSubmitting
                  ? "Mengirim booking..."
                  : "Kirim booking ke WhatsApp"}
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}