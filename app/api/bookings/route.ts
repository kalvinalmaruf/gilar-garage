import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type BookingPayload = {
  name?: string;
  phone?: string;
  motorType?: string;
  serviceName?: string;
  date?: string;
  note?: string;
};

type UpdateStatusPayload = {
  id?: string;
  status?: string;
};

type UpdateBookingPayload = BookingPayload & {
  id?: string;
};

type DeleteBookingPayload = {
  id?: string;
};

const allowedStatuses = ["baru", "diproses", "selesai", "dibatalkan"];

export async function GET() {
  try {
    const db = await getDatabase();

    const bookings = await db
      .collection("bookings")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedBookings = bookings.map((booking) => ({
      id: booking._id.toString(),
      name: booking.name || "",
      phone: booking.phone || "",
      motorType: booking.motorType || "",
      serviceName: booking.serviceName || "",
      date: booking.date || "",
      note: booking.note || "-",
      status: booking.status || "baru",
      createdAt: booking.createdAt
        ? new Date(booking.createdAt).toISOString()
        : new Date().toISOString(),
      updatedAt: booking.updatedAt
        ? new Date(booking.updatedAt).toISOString()
        : null,
    }));

    return NextResponse.json({
      success: true,
      data: formattedBookings,
    });
  } catch (error) {
    console.error("Get bookings error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data booking.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;

    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const motorType = body.motorType?.trim();
    const serviceName = body.serviceName?.trim();
    const date = body.date?.trim();
    const note = body.note?.trim() || "-";

    if (!name || !phone || !motorType || !serviceName || !date) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking belum lengkap.",
        },
        { status: 400 },
      );
    }

    const booking = {
      name,
      phone,
      motorType,
      serviceName,
      date,
      note,
      status: "baru",
      createdAt: new Date(),
      updatedAt: null,
    };

    const db = await getDatabase();
    const result = await db.collection("bookings").insertOne(booking);

    return NextResponse.json(
      {
        success: true,
        message: "Booking berhasil disimpan ke database.",
        data: {
          id: result.insertedId.toString(),
          ...booking,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Booking error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as UpdateBookingPayload;

    const id = body.id?.trim();
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const motorType = body.motorType?.trim();
    const serviceName = body.serviceName?.trim();
    const date = body.date?.trim();
    const note = body.note?.trim() || "-";

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking wajib diisi.",
        },
        { status: 400 },
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking tidak valid.",
        },
        { status: 400 },
      );
    }

    if (!name || !phone || !motorType || !serviceName || !date) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking belum lengkap.",
        },
        { status: 400 },
      );
    }

    const db = await getDatabase();

    const updatedBooking = {
      name,
      phone,
      motorType,
      serviceName,
      date,
      note,
      updatedAt: new Date(),
    };

    const result = await db.collection("bookings").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: updatedBooking,
      },
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Data booking berhasil diperbarui.",
      data: {
        id,
        ...updatedBooking,
        updatedAt: updatedBooking.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Update booking error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as UpdateStatusPayload;

    const id = body.id?.trim();
    const status = body.status?.trim();

    if (!id || !status) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking dan status wajib diisi.",
        },
        { status: 400 },
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking tidak valid.",
        },
        { status: 400 },
      );
    }

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Status booking tidak valid.",
        },
        { status: 400 },
      );
    }

    const db = await getDatabase();

    const result = await db.collection("bookings").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          status,
          updatedAt: new Date(),
        },
      },
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Status booking berhasil diperbarui.",
    });
  } catch (error) {
    console.error("Update booking status error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as DeleteBookingPayload;

    const id = body.id?.trim();

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking wajib diisi.",
        },
        { status: 400 },
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking tidak valid.",
        },
        { status: 400 },
      );
    }

    const db = await getDatabase();

    const result = await db.collection("bookings").deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Booking berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete booking error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}