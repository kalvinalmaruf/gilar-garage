"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { serviceItems } from "@/data/services";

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

type EditForm = {
  name: string;
  phone: string;
  motorType: string;
  serviceName: string;
  date: string;
  note: string;
};

const statusOptions = ["baru", "diproses", "selesai", "dibatalkan"];

const filterStatusOptions = [
  "semua",
  "baru",
  "diproses",
  "selesai",
  "dibatalkan",
];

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

function formatPhoneForWhatsApp(phone: string) {
  const cleanedPhone = phone.replace(/\D/g, "");

  if (cleanedPhone.startsWith("0")) {
    return `62${cleanedPhone.slice(1)}`;
  }

  if (cleanedPhone.startsWith("62")) {
    return cleanedPhone;
  }

  return cleanedPhone;
}

export default function AdminBookingsPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("semua");
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [editForm, setEditForm] = useState<EditForm>({
    name: "",
    phone: "",
    motorType: "",
    serviceName: "",
    date: "",
    note: "",
  });
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const filteredBookings = useMemo(() => {
    const keyword = searchKeyword.toLowerCase().trim();

    return bookings.filter((booking) => {
      const matchesKeyword =
        booking.name.toLowerCase().includes(keyword) ||
        booking.phone.toLowerCase().includes(keyword) ||
        booking.motorType.toLowerCase().includes(keyword) ||
        booking.serviceName.toLowerCase().includes(keyword) ||
        booking.note.toLowerCase().includes(keyword) ||
        booking.date.toLowerCase().includes(keyword);

      const matchesStatus =
        selectedStatus === "semua" || booking.status === selectedStatus;

      return matchesKeyword && matchesStatus;
    });
  }, [bookings, searchKeyword, selectedStatus]);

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
      console.error("Get bookings error:", error);
      setErrorMessage("Terjadi kesalahan saat mengambil data booking.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      setUpdatingId(id);

      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          status,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Gagal mengubah status booking.");
        return;
      }

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === id
            ? {
                ...booking,
                status,
                updatedAt: new Date().toISOString(),
              }
            : booking,
        ),
      );
    } catch (error) {
      console.error("Update status error:", error);
      alert("Terjadi kesalahan saat mengubah status.");
    } finally {
      setUpdatingId("");
    }
  };

  const handleDeleteBooking = async (id: string, name: string) => {
    const isConfirmed = window.confirm(
      `Yakin ingin menghapus booking atas nama ${name}?`,
    );

    if (!isConfirmed) {
      return;
    }

    try {
      setDeletingId(id);

      const response = await fetch("/api/bookings", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Gagal menghapus booking.");
        return;
      }

      setBookings((prevBookings) =>
        prevBookings.filter((booking) => booking.id !== id),
      );
    } catch (error) {
      console.error("Delete booking error:", error);
      alert("Terjadi kesalahan saat menghapus booking.");
    } finally {
      setDeletingId("");
    }
  };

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

  const handleResetFilter = () => {
    setSearchKeyword("");
    setSelectedStatus("semua");
  };

  const handleExportCsv = () => {
    if (filteredBookings.length === 0) {
      alert("Tidak ada data booking untuk diexport.");
      return;
    }

    const headers = [
      "Nama",
      "WhatsApp",
      "Jenis Motor",
      "Layanan",
      "Tanggal Booking",
      "Catatan",
      "Status",
      "Tanggal Dibuat",
    ];

    const rows = filteredBookings.map((booking) => [
      booking.name,
      booking.phone,
      booking.motorType,
      booking.serviceName,
      booking.date,
      booking.note,
      booking.status,
      new Date(booking.createdAt).toLocaleString("id-ID"),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => {
            const safeValue = String(value).replace(/"/g, '""');
            return `"${safeValue}"`;
          })
          .join(","),
      )
      .join("\n");

    const blob = new Blob([`\uFEFF${csvContent}`], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const today = new Date().toISOString().split("T")[0];

    link.href = url;
    link.download = `booking-gilar-garage-${today}.csv`;
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleOpenEdit = (booking: Booking) => {
    setEditingBooking(booking);
    setEditForm({
      name: booking.name,
      phone: booking.phone,
      motorType: booking.motorType,
      serviceName: booking.serviceName,
      date: booking.date,
      note: booking.note,
    });
  };

  const handleCloseEdit = () => {
    setEditingBooking(null);
    setEditForm({
      name: "",
      phone: "",
      motorType: "",
      serviceName: "",
      date: "",
      note: "",
    });
  };

  const handleEditFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setEditForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmitEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!editingBooking) {
      return;
    }

    try {
      setIsSavingEdit(true);

      const response = await fetch("/api/bookings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editingBooking.id,
          ...editForm,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Gagal mengubah data booking.");
        return;
      }

      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking.id === editingBooking.id
            ? {
                ...booking,
                ...editForm,
                updatedAt: new Date().toISOString(),
              }
            : booking,
        ),
      );

      handleCloseEdit();
    } catch (error) {
      console.error("Edit booking error:", error);
      alert("Terjadi kesalahan saat mengubah data booking.");
    } finally {
      setIsSavingEdit(false);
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
                Admin panel
              </p>

              <h1 className="text-3xl font-black leading-tight sm:text-5xl">
                Data booking{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Gilar Garage
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Halaman ini menampilkan data booking pelanggan yang sudah masuk
                dan tersimpan di MongoDB.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admin/dashboard"
                className="rounded-full border border-blue-500 px-6 py-3 text-center text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
              >
                Dashboard
              </Link>

              <Link
                href="/booking"
                className="rounded-full bg-blue-600 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                Tambah booking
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

          {editingBooking && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur">
              <form
                onSubmit={handleSubmitEdit}
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-blue-500/20 bg-slate-900 p-5 shadow-2xl shadow-blue-950/60 sm:p-6"
              >
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="mb-3 w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300">
                      Edit booking
                    </p>
                    <h2 className="text-2xl font-black text-white">
                      Ubah data pelanggan
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      Perbarui data booking, lalu klik simpan perubahan.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseEdit}
                    className="rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-300 transition hover:bg-red-500/20"
                  >
                    Tutup
                  </button>
                </div>

                <div className="grid gap-5">
                  <div>
                    <label
                      htmlFor="editName"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Nama pelanggan
                    </label>
                    <input
                      id="editName"
                      name="name"
                      type="text"
                      value={editForm.name}
                      onChange={handleEditFormChange}
                      required
                      className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="editPhone"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="editPhone"
                      name="phone"
                      type="text"
                      value={editForm.phone}
                      onChange={handleEditFormChange}
                      required
                      className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="editMotorType"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Jenis motor
                    </label>
                    <input
                      id="editMotorType"
                      name="motorType"
                      type="text"
                      value={editForm.motorType}
                      onChange={handleEditFormChange}
                      required
                      className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="editServiceName"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Layanan
                    </label>
                    <select
                      id="editServiceName"
                      name="serviceName"
                      value={editForm.serviceName}
                      onChange={handleEditFormChange}
                      required
                      className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                    >
                      {serviceItems.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="editDate"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Tanggal booking
                    </label>
                    <input
                      id="editDate"
                      name="date"
                      type="date"
                      value={editForm.date}
                      onChange={handleEditFormChange}
                      required
                      className="w-full rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="editNote"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Catatan
                    </label>
                    <textarea
                      id="editNote"
                      name="note"
                      value={editForm.note}
                      onChange={handleEditFormChange}
                      rows={4}
                      className="w-full resize-none rounded-2xl border border-blue-500/20 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      disabled={isSavingEdit}
                      className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSavingEdit ? "Menyimpan..." : "Simpan perubahan"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCloseEdit}
                      className="rounded-full border border-blue-500 px-6 py-3 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          <div className="rounded-[2rem] border border-blue-500/20 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/40 sm:p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-black">Daftar booking</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Total booking: {bookings.length} | Ditampilkan:{" "}
                  {filteredBookings.length}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="rounded-full border border-green-500/40 bg-green-500/10 px-5 py-2 text-sm font-semibold text-green-300 transition hover:bg-green-500/20"
                >
                  Export CSV
                </button>

                <button
                  type="button"
                  onClick={getBookings}
                  className="rounded-full border border-blue-500 px-5 py-2 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10"
                >
                  Refresh data
                </button>
              </div>
            </div>

            <div className="mb-6 rounded-3xl border border-blue-500/20 bg-slate-950/70 p-5">
              <div className="grid gap-4 lg:grid-cols-[1fr_220px_auto] lg:items-end">
                <div>
                  <label
                    htmlFor="searchKeyword"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Cari booking
                  </label>
                  <input
                    id="searchKeyword"
                    type="text"
                    value={searchKeyword}
                    onChange={(event) => setSearchKeyword(event.target.value)}
                    placeholder="Cari nama, WhatsApp, motor, layanan, catatan, atau tanggal..."
                    className="w-full rounded-2xl border border-blue-500/20 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="selectedStatus"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Filter status
                  </label>
                  <select
                    id="selectedStatus"
                    value={selectedStatus}
                    onChange={(event) => setSelectedStatus(event.target.value)}
                    className="w-full rounded-2xl border border-blue-500/20 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                  >
                    {filterStatusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status === "semua" ? "Semua status" : status}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleResetFilter}
                  className="rounded-full border border-blue-500 px-5 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10"
                >
                  Reset filter
                </button>
              </div>
            </div>

            {isLoading && (
              <div className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-8 text-center text-slate-400">
                Mengambil data booking...
              </div>
            )}

            {!isLoading && errorMessage && (
              <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center text-sm text-red-300">
                {errorMessage}
              </div>
            )}

            {!isLoading && !errorMessage && bookings.length === 0 && (
              <div className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-8 text-center">
                <p className="text-lg font-bold text-white">
                  Belum ada booking
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Data booking akan muncul di sini setelah pelanggan mengisi
                  form booking.
                </p>
              </div>
            )}

            {!isLoading &&
              !errorMessage &&
              bookings.length > 0 &&
              filteredBookings.length === 0 && (
                <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/10 p-8 text-center">
                  <p className="text-lg font-bold text-yellow-300">
                    Data tidak ditemukan
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    Coba ubah kata kunci pencarian atau pilih status lain.
                  </p>
                </div>
              )}

            {!isLoading &&
              !errorMessage &&
              bookings.length > 0 &&
              filteredBookings.length > 0 && (
                <div className="grid gap-4">
                  {filteredBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-5"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-xl font-black text-white">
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

                      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                            Jenis motor
                          </p>
                          <p className="mt-2 text-sm font-semibold text-slate-200">
                            {booking.motorType}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                            Catatan
                          </p>
                          <p className="mt-2 text-sm font-semibold text-slate-200">
                            {booking.note}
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

                      <div className="mt-5 rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                          Ubah status
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          {statusOptions.map((status) => (
                            <button
                              key={status}
                              type="button"
                              disabled={
                                updatingId === booking.id ||
                                booking.status === status
                              }
                              onClick={() =>
                                handleUpdateStatus(booking.id, status)
                              }
                              className={`rounded-full border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${getStatusStyle(
                                status,
                              )}`}
                            >
                              {updatingId === booking.id
                                ? "Memproses..."
                                : status}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <a
                          href={`https://wa.me/${formatPhoneForWhatsApp(
                            booking.phone,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-blue-600 px-5 py-2 text-center text-sm font-bold text-white transition hover:bg-blue-500"
                        >
                          Hubungi pelanggan
                        </a>

                        <button
                          type="button"
                          onClick={() => handleOpenEdit(booking)}
                          className="rounded-full border border-yellow-500/40 bg-yellow-500/10 px-5 py-2 text-center text-sm font-semibold text-yellow-300 transition hover:bg-yellow-500/20"
                        >
                          Edit booking
                        </button>

                        <Link
                          href="/booking"
                          className="rounded-full border border-blue-500 px-5 py-2 text-center text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10"
                        >
                          Buat booking baru
                        </Link>

                        <button
                          type="button"
                          disabled={deletingId === booking.id}
                          onClick={() =>
                            handleDeleteBooking(booking.id, booking.name)
                          }
                          className="rounded-full border border-red-500/40 bg-red-500/10 px-5 py-2 text-center text-sm font-semibold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === booking.id
                            ? "Menghapus..."
                            : "Hapus booking"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}