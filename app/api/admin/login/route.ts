import { NextResponse } from "next/server";

type LoginPayload = {
  username?: string;
  password?: string;
};

const ADMIN_COOKIE_NAME = "gilar_admin_session";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginPayload;

    const username = body.username?.trim();
    const password = body.password?.trim();

    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminSessionSecret = process.env.ADMIN_SESSION_SECRET;

    if (!adminUsername || !adminPassword || !adminSessionSecret) {
      return NextResponse.json(
        {
          success: false,
          message: "Konfigurasi admin belum lengkap di .env.local.",
        },
        { status: 500 },
      );
    }

    if (username !== adminUsername || password !== adminPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Username atau password salah.",
        },
        { status: 401 },
      );
    }

    const response = NextResponse.json({
      success: true,
      message: "Login admin berhasil.",
    });

    response.cookies.set(ADMIN_COOKIE_NAME, adminSessionSecret, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}