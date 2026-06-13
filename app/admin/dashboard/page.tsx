"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Booking = {
  id: string;
  name: string;
  phone: string;
  motorType: string;
  serviceName: string;
  date: string;
  note: string;
  status: string;
  createdAt: string;
  updatedAt?: string | null;
};

function getStatusStyle(status: string) {
  if (status === "baru") {
    return "border-blue-500/20 bg-blue-500/10 text-blue-300";
  }

  if (status === "diproses") {
    return "border-yellow-500/20 bg-yellow-500/10 text-yellow-300";
  }

  if (status === "selesai") {
    return "border-green-500/20 bg-green-500/10 text-green-300";
  }

  if (status === "dibatalkan") {
    return "border-red-500/20 bg-red-500/10 text-red-300";
  }

  return "border-slate-500/20 bg-slate-500/10 text-slate-300";
}

export default function AdminDashboardPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const getBookings = async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch("/api/bookings", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.message || "Gagal mengambil data booking.");
        return;
      }

      setBookings(result.data || []);
    } catch (error) {
      console.error("Get dashboard bookings error:", error);
      setErrorMessage("Terjadi kesalahan saat mengambil data dashboard.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  const stats = useMemo(() => {
    const total = bookings.length;
    const baru = bookings.filter((booking) => booking.status === "baru").length;
    const diproses = bookings.filter(
      (booking) => booking.status === "diproses",
    ).length;
    const selesai = bookings.filter(
      (booking) => booking.status === "selesai",
    ).length;
    const dibatalkan = bookings.filter(
      (booking) => booking.status === "dibatalkan",
    ).length;

    return {
      total,
      baru,
      diproses,
      selesai,
      dibatalkan,
    };
  }, [bookings]);

  const recentBookings = bookings.slice(0, 5);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Logout admin gagal.");
        return;
      }

      router.push("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      alert("Terjadi kesalahan saat logout.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />
        <div className="absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute bottom-10 right-0 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl sm:h-72 sm:w-72" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 sm:text-sm">
                Dashboard admin
              </p>

              <h1 className="text-3xl font-black leading-tight sm:text-5xl">
                Ringkasan{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Gilar Garage
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Pantau jumlah booking, status layanan, dan data pelanggan
                terbaru dari satu halaman admin.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admin/bookings"
                className="rounded-full bg-blue-600 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                Kelola booking
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="rounded-full border border-red-500/40 bg-red-500/10 px-6 py-3 text-center text-sm font-bold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoggingOut ? "Logout..." : "Logout admin"}
              </button>
            </div>
          </div>

          {isLoading && (
            <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-8 text-center text-slate-400">
              Mengambil data dashboard...
            </div>
          )}

          {!isLoading && errorMessage && (
            <div className="rounded-[2rem] border border-red-500/20 bg-red-500/10 p-8 text-center text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          {!isLoading && !errorMessage && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-5 shadow-lg shadow-blue-950/30">
                  <p className="text-sm font-semibold text-slate-400">
                    Total booking
                  </p>
                  <p className="mt-4 text-4xl font-black text-white">
                    {stats.total}
                  </p>
                </div>

                <div className="rounded-[2rem] border border-blue-500/20 bg-blue-500/10 p-5 shadow-lg shadow-blue-950/30">
                  <p className="text-sm font-semibold text-blue-300">
                    Booking baru
                  </p>
                  <p className="mt-4 text-4xl font-black text-blue-300">
                    {stats.baru}
                  </p>
                </div>

                <div className="rounded-[2rem] border border-yellow-500/20 bg-yellow-500/10 p-5 shadow-lg shadow-blue-950/30">
                  <p className="text-sm font-semibold text-yellow-300">
                    Diproses
                  </p>
                  <p className="mt-4 text-4xl font-black text-yellow-300">
                    {stats.diproses}
                  </p>
                </div>

                <div className="rounded-[2rem] border border-green-500/20 bg-green-500/10 p-5 shadow-lg shadow-blue-950/30">
                  <p className="text-sm font-semibold text-green-300">
                    Selesai
                  </p>
                  <p className="mt-4 text-4xl font-black text-green-300">
                    {stats.selesai}
                  </p>
                </div>

                <div className="rounded-[2rem] border border-red-500/20 bg-red-500/10 p-5 shadow-lg shadow-blue-950/30">
                  <p className="text-sm font-semibold text-red-300">
                    Dibatalkan
                  </p>
                  <p className="mt-4 text-4xl font-black text-red-300">
                    {stats.dibatalkan}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/40 sm:p-6 lg:col-span-2">
                  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-black">Booking terbaru</h2>
                      <p className="mt-2 text-sm text-slate-400">
                        Menampilkan 5 data booking terbaru.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={getBookings}
                      className="rounded-full border border-blue-500 px-5 py-2 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10"
                    >
                      Refresh
                    </button>
                  </div>

                  {recentBookings.length === 0 && (
                    <div className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-8 text-center">
                      <p className="text-lg font-bold text-white">
                        Belum ada booking
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        Data terbaru akan muncul setelah pelanggan mengisi form.
                      </p>
                    </div>
                  )}

                  {recentBookings.length > 0 && (
                    <div className="grid gap-4">
                      {recentBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-5"
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <div className="flex flex-wrap items-center gap-3">
                                <h3 className="text-lg font-black text-white">
                                  {booking.name}
                                </h3>

                                <span
                                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                    booking.status,
                                  )}`}
                                >
                                  {booking.status}
                                </span>
                              </div>

                              <p className="mt-2 text-sm text-slate-400">
                                {booking.serviceName}
                              </p>
                            </div>

                            <p className="rounded-full border border-blue-500/20 bg-slate-900 px-4 py-2 text-sm font-semibold text-blue-300">
                              {booking.date}
                            </p>
                          </div>

                          <div className="mt-4 grid gap-3 sm:grid-cols-3">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                                WhatsApp
                              </p>
                              <p className="mt-2 text-sm font-semibold text-slate-200">
                                {booking.phone}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                                Motor
                              </p>
                              <p className="mt-2 text-sm font-semibold text-slate-200">
                                {booking.motorType}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                                Dibuat
                              </p>
                              <p className="mt-2 text-sm font-semibold text-slate-200">
                                {new Date(booking.createdAt).toLocaleString(
                                  "id-ID",
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/40 sm:p-6">
                  <h2 className="text-2xl font-black">Aksi cepat</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Gunakan menu ini untuk berpindah ke fitur admin.
                  </p>

                  <div className="mt-6 grid gap-3">
                    <Link
                      href="/admin/bookings"
                      className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-4 text-sm font-bold text-blue-300 transition hover:bg-blue-500/20"
                    >
                      Kelola semua booking
                    </Link>

                    <Link
                      href="/booking"
                      className="rounded-2xl border border-blue-500/20 bg-slate-950/70 px-5 py-4 text-sm font-bold text-slate-200 transition hover:bg-blue-500/10 hover:text-blue-300"
                    >
                      Tambah booking manual
                    </Link>

                    <Link
                      href="/"
                      className="rounded-2xl border border-blue-500/20 bg-slate-950/70 px-5 py-4 text-sm font-bold text-slate-200 transition hover:bg-blue-500/10 hover:text-blue-300"
                    >
                      Lihat website utama
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}