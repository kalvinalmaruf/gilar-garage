import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gilar Garage | Bengkel Motor",
    template: "%s | Gilar Garage",
  },
  description:
    "Gilar Garage adalah website bengkel motor untuk melihat layanan, melakukan booking servis, dan mengelola data booking pelanggan secara online.",
  keywords: [
    "Gilar Garage",
    "bengkel motor",
    "booking servis motor",
    "servis motor",
    "ganti oli",
    "tune up motor",
    "servis rem",
  ],
  authors: [
    {
      name: "Kalvin Al Ma'ruf",
    },
  ],
  creator: "Kalvin Al Ma'ruf",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Gilar Garage | Bengkel Motor",
    description:
      "Website booking servis motor Gilar Garage dengan layanan servis ringan, ganti oli, tune up, servis rem, aki, dan kelistrikan.",
    type: "website",
    locale: "id_ID",
    siteName: "Gilar Garage",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-white">
        {children}
      </body>
    </html>
  );
}