"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  ClipboardList,
  KeyRound,
  LockKeyhole,
  LogIn,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.message || "Login admin gagal.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Admin login error:", error);
      setErrorMessage("Terjadi kesalahan saat login.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_35%),linear-gradient(135deg,#020617,#0f172a_45%,#082f49)]" />
      <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-blue-950/50 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden border-r border-white/10 bg-slate-950/40 p-8 lg:flex lg:flex-col lg:justify-between">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-600/25">
                <Wrench className="h-6 w-6" strokeWidth={2.5} />
              </div>

              <div>
                <p className="text-2xl font-black">
                  Gilar<span className="text-blue-400">Garage</span>
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
                  Admin Panel
                </p>
              </div>
            </Link>

            <div className="mt-14">
              <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                <ShieldCheck className="h-4 w-4" />
                Dashboard bengkel
              </p>

              <h1 className="text-4xl font-black leading-tight">
                Kelola booking servis dengan lebih rapi.
              </h1>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                Masuk sebagai admin untuk melihat data pelanggan, mengubah
                status servis, mengirim notifikasi WhatsApp, dan mengelola
                booking Gilar Garage.
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="rounded-3xl border border-blue-500/10 bg-slate-900/70 p-5">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20">
                <ClipboardList className="h-5 w-5" />
              </div>

              <p className="text-sm font-bold text-blue-300">Fitur admin</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Dashboard, status booking, edit data, export CSV, dan notifikasi
                pelanggan.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-white/[0.03] px-4 py-2 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke beranda
          </Link>

          <div className="mb-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300 ring-1 ring-blue-400/20 lg:hidden">
              <LockKeyhole className="h-7 w-7" />
            </div>

            <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
              <LockKeyhole className="h-4 w-4" />
              Admin login
            </p>

            <h1 className="text-3xl font-black leading-tight sm:text-4xl">
              Masuk ke panel{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                Gilar Garage
              </span>
            </h1>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Login terlebih dahulu untuk melihat dan mengelola data booking
              pelanggan.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div>
              <label
                htmlFor="username"
                className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
              >
                <UserRound className="h-4 w-4 text-blue-300" />
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                placeholder="Masukkan username admin"
                className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
              >
                <KeyRound className="h-4 w-4 text-blue-300" />
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Masukkan password admin"
                className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
              />
            </div>

            {errorMessage && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-300">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <LogIn className="h-5 w-5" />
              {isLoading ? "Memproses login..." : "Login Admin"}
            </button>

            <p className="flex items-center justify-center gap-2 text-center text-xs leading-6 text-slate-500">
              <BadgeCheck className="h-4 w-4 text-blue-400" />
              Halaman ini hanya untuk admin Gilar Garage.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}