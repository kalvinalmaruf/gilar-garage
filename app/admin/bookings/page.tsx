"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Download,
  Edit3,
  FileText,
  Filter,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Phone,
  PlusCircle,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  Trash2,
  UserRound,
  Wrench,
  X,
  XCircle,
  type LucideIcon,
} from "lucide-react";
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

type StatKey = "total" | "baru" | "diproses" | "selesai" | "dibatalkan";

const statusOptions = ["baru", "diproses", "selesai", "dibatalkan"];
const notificationStatusOptions = ["diproses", "selesai", "dibatalkan"];

const filterStatusOptions = [
  "semua",
  "baru",
  "diproses",
  "selesai",
  "dibatalkan",
];

const statCards: {
  key: StatKey;
  label: string;
  icon: LucideIcon;
  className: string;
}[] = [
  {
    key: "total",
    label: "Total booking",
    icon: ClipboardList,
    className: "border-blue-500/20 bg-blue-500/10 text-blue-300",
  },
  {
    key: "baru",
    label: "Booking baru",
    icon: CalendarCheck,
    className: "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",
  },
  {
    key: "diproses",
    label: "Diproses",
    icon: Wrench,
    className: "border-yellow-500/20 bg-yellow-500/10 text-yellow-300",
  },
  {
    key: "selesai",
    label: "Selesai",
    icon: CheckCircle2,
    className: "border-green-500/20 bg-green-500/10 text-green-300",
  },
  {
    key: "dibatalkan",
    label: "Dibatalkan",
    icon: XCircle,
    className: "border-red-500/20 bg-red-500/10 text-red-300",
  },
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

function getStatusIcon(status: string) {
  if (status === "baru") {
    return CalendarCheck;
  }

  if (status === "diproses") {
    return Wrench;
  }

  if (status === "selesai") {
    return CheckCircle2;
  }

  if (status === "dibatalkan") {
    return XCircle;
  }

  return BadgeCheck;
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

function getStatusNotificationMessage(booking: Booking, status: string) {
  const formattedDate = formatDateForMessage(booking.date);

  if (status === "diproses") {
    return `Halo ${booking.name}, booking servis motor Anda di Gilar Garage sedang diproses.

Detail booking:
Layanan: ${booking.serviceName}
Jenis motor: ${booking.motorType}
Tanggal booking: ${formattedDate}
Status: Diproses

Terima kasih sudah mempercayakan servis motor Anda kepada Gilar Garage.`;
  }

  if (status === "selesai") {
    return `Halo ${booking.name}, servis motor Anda di Gilar Garage sudah selesai.

Detail booking:
Layanan: ${booking.serviceName}
Jenis motor: ${booking.motorType}
Tanggal booking: ${formattedDate}
Status: Selesai

Silakan datang ke bengkel untuk pengambilan atau konfirmasi lebih lanjut.

Terima kasih.`;
  }

  if (status === "dibatalkan") {
    return `Halo ${booking.name}, kami ingin menginformasikan bahwa booking servis motor Anda di Gilar Garage dibatalkan.

Detail booking:
Layanan: ${booking.serviceName}
Jenis motor: ${booking.motorType}
Tanggal booking: ${formattedDate}
Status: Dibatalkan

Silakan hubungi admin Gilar Garage untuk informasi lebih lanjut.

Terima kasih.`;
  }

  return `Halo ${booking.name}, berikut informasi terbaru booking servis motor Anda di Gilar Garage.

Layanan: ${booking.serviceName}
Jenis motor: ${booking.motorType}
Tanggal booking: ${formattedDate}
Status: ${status}

Terima kasih.`;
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

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      baru: bookings.filter((booking) => booking.status === "baru").length,
      diproses: bookings.filter((booking) => booking.status === "diproses")
        .length,
      selesai: bookings.filter((booking) => booking.status === "selesai")
        .length,
      dibatalkan: bookings.filter((booking) => booking.status === "dibatalkan")
        .length,
    };
  }, [bookings]);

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

  const handleSendStatusNotification = (booking: Booking, status: string) => {
    const phoneNumber = formatPhoneForWhatsApp(booking.phone);

    if (!phoneNumber) {
      alert("Nomor WhatsApp pelanggan tidak valid.");
      return;
    }

    const message = getStatusNotificationMessage(booking, status);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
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
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.25),transparent_35%),linear-gradient(135deg,#020617,#0f172a_45%,#082f49)]" />
        <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/25 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                <LayoutDashboard className="h-4 w-4" />
                Admin panel
              </p>

              <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Kelola data{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                  booking
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Lihat data pelanggan, ubah status servis, kirim notifikasi
                WhatsApp, edit data, hapus booking, dan export laporan CSV.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 px-6 py-3 text-center text-sm font-black text-blue-300 transition hover:bg-blue-500/10"
              >
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </Link>

              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-center text-sm font-black text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40"
              >
                <PlusCircle className="h-5 w-5" />
                Tambah Booking
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-6 py-3 text-center text-sm font-black text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogOut className="h-5 w-5" />
                {isLoggingOut ? "Logout..." : "Logout Admin"}
              </button>
            </div>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.key}
                  className={`rounded-[2rem] border p-5 shadow-lg shadow-blue-950/30 ${card.className}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-bold">{card.label}</p>
                    <Icon className="h-6 w-6" />
                  </div>

                  <p className="mt-5 text-4xl font-black">
                    {stats[card.key]}
                  </p>
                </div>
              );
            })}
          </div>

          {editingBooking && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur">
              <form
                onSubmit={handleSubmitEdit}
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-blue-500/20 bg-slate-900 p-5 shadow-2xl shadow-blue-950/60 sm:p-6"
              >
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="mb-3 flex w-fit items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                      <Edit3 className="h-4 w-4" />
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
                    className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-300 transition hover:bg-red-500/20"
                  >
                    <X className="h-4 w-4" />
                    Tutup
                  </button>
                </div>

                <div className="grid gap-5">
                  <div>
                    <label
                      htmlFor="editName"
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                    >
                      <UserRound className="h-4 w-4 text-blue-300" />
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
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                    >
                      <Phone className="h-4 w-4 text-blue-300" />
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
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                    >
                      <Wrench className="h-4 w-4 text-blue-300" />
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
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                    >
                      <ClipboardList className="h-4 w-4 text-blue-300" />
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
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                    >
                      <CalendarDays className="h-4 w-4 text-blue-300" />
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
                      className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                    >
                      <FileText className="h-4 w-4 text-blue-300" />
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
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Save className="h-5 w-5" />
                      {isSavingEdit ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCloseEdit}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 px-6 py-3 text-sm font-black text-blue-300 transition hover:bg-blue-500/10"
                    >
                      <X className="h-5 w-5" />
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
                <h2 className="flex items-center gap-2 text-2xl font-black">
                  <ClipboardList className="h-6 w-6 text-blue-300" />
                  Daftar booking
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Total booking: {bookings.length} | Ditampilkan:{" "}
                  {filteredBookings.length}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-5 py-2.5 text-sm font-bold text-green-300 transition hover:bg-green-500/20"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </button>

                <button
                  type="button"
                  onClick={getBookings}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 px-5 py-2.5 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh Data
                </button>
              </div>
            </div>

            <div className="mb-6 rounded-[2rem] border border-blue-500/20 bg-slate-950/70 p-5">
              <div className="grid gap-4 lg:grid-cols-[1fr_220px_auto] lg:items-end">
                <div>
                  <label
                    htmlFor="searchKeyword"
                    className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                  >
                    <Search className="h-4 w-4 text-blue-300" />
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
                    className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-300"
                  >
                    <Filter className="h-4 w-4 text-blue-300" />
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
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 px-5 py-3 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Filter
                </button>
              </div>
            </div>

            {isLoading && (
              <div className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-8 text-center text-slate-400">
                Mengambil data booking...
              </div>
            )}

            {!isLoading && errorMessage && (
              <div className="flex items-center justify-center gap-3 rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center text-sm text-red-300">
                <AlertCircle className="h-5 w-5" />
                {errorMessage}
              </div>
            )}

            {!isLoading && !errorMessage && bookings.length === 0 && (
              <div className="rounded-3xl border border-blue-500/20 bg-slate-950/70 p-8 text-center">
                <Inbox className="mx-auto h-10 w-10 text-blue-300" />
                <p className="mt-4 text-lg font-black text-white">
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
                  <Search className="mx-auto h-10 w-10 text-yellow-300" />
                  <p className="mt-4 text-lg font-black text-yellow-300">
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
                <div className="grid gap-5">
                  {filteredBookings.map((booking) => {
                    const CurrentStatusIcon = getStatusIcon(booking.status);

                    return (
                      <div
                        key={booking.id}
                        className="rounded-[2rem] border border-blue-500/20 bg-slate-950/70 p-5 transition hover:border-blue-400/40"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <h3 className="text-xl font-black text-white">
                                {booking.name}
                              </h3>

                              <span
                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${getStatusStyle(
                                  booking.status,
                                )}`}
                              >
                                <CurrentStatusIcon className="h-4 w-4" />
                                {booking.status}
                              </span>
                            </div>

                            <p className="mt-2 text-sm text-slate-400">
                              {booking.serviceName}
                            </p>
                          </div>

                          <p className="flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-slate-900 px-4 py-2 text-sm font-bold text-blue-300">
                            <CalendarDays className="h-4 w-4" />
                            {formatDateForMessage(booking.date)}
                          </p>
                        </div>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          <div className="rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                              <Phone className="h-4 w-4" />
                              WhatsApp
                            </p>
                            <p className="mt-2 text-sm font-semibold text-slate-200">
                              {booking.phone}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                              <Wrench className="h-4 w-4" />
                              Jenis motor
                            </p>
                            <p className="mt-2 text-sm font-semibold text-slate-200">
                              {booking.motorType}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                              <FileText className="h-4 w-4" />
                              Catatan
                            </p>
                            <p className="mt-2 text-sm font-semibold leading-6 text-slate-200">
                              {booking.note || "-"}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4">
                            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                              <Clock3 className="h-4 w-4" />
                              Dibuat
                            </p>
                            <p className="mt-2 text-sm font-semibold leading-6 text-slate-200">
                              {new Date(booking.createdAt).toLocaleString(
                                "id-ID",
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 grid gap-5 lg:grid-cols-2">
                          <div className="rounded-2xl border border-blue-500/10 bg-slate-900/60 p-4">
                            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                              <RefreshCw className="h-4 w-4" />
                              Ubah status
                            </p>

                            <div className="grid gap-3 sm:grid-cols-2">
                              {statusOptions.map((status) => {
                                const StatusIcon = getStatusIcon(status);

                                return (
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
                                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${getStatusStyle(
                                      status,
                                    )}`}
                                  >
                                    <StatusIcon className="h-4 w-4" />
                                    {updatingId === booking.id
                                      ? "Memproses..."
                                      : status}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="rounded-2xl border border-green-500/10 bg-green-500/5 p-4">
                            <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                              <MessageCircle className="h-4 w-4" />
                              Notifikasi WhatsApp
                            </p>

                            <p className="mb-4 text-sm leading-6 text-slate-400">
                              Kirim informasi status booking ke pelanggan.
                            </p>

                            <div className="grid gap-3 sm:grid-cols-3">
                              {notificationStatusOptions.map((status) => {
                                const StatusIcon = getStatusIcon(status);

                                return (
                                  <button
                                    key={status}
                                    type="button"
                                    onClick={() =>
                                      handleSendStatusNotification(
                                        booking,
                                        status,
                                      )
                                    }
                                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition hover:scale-[1.02] ${getStatusStyle(
                                      status,
                                    )}`}
                                  >
                                    <StatusIcon className="h-4 w-4" />
                                    Info {status}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                          <a
                            href={`https://wa.me/${formatPhoneForWhatsApp(
                              booking.phone,
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-center text-sm font-bold text-white transition hover:bg-blue-500"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Hubungi Pelanggan
                          </a>

                          <button
                            type="button"
                            onClick={() => handleOpenEdit(booking)}
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-5 py-2.5 text-center text-sm font-bold text-yellow-300 transition hover:bg-yellow-500/20"
                          >
                            <Edit3 className="h-4 w-4" />
                            Edit Booking
                          </button>

                          <Link
                            href="/booking"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-500 px-5 py-2.5 text-center text-sm font-bold text-blue-300 transition hover:bg-blue-500/10"
                          >
                            <PlusCircle className="h-4 w-4" />
                            Buat Booking Baru
                          </Link>

                          <button
                            type="button"
                            disabled={deletingId === booking.id}
                            onClick={() =>
                              handleDeleteBooking(booking.id, booking.name)
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-5 py-2.5 text-center text-sm font-bold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                            {deletingId === booking.id
                              ? "Menghapus..."
                              : "Hapus Booking"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}