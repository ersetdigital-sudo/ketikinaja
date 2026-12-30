import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

import { situs } from "@/config/situs";

const figtree = localFont({ src: "../huruf/figtree.woff2", weight: "300 900", variable: "--huruf-utama" });
/* Caveat dipangkas ke huruf dasar dan ketebalan 600 sampai 700, karena cuma itu yang dipakai */
const caveat = localFont({ src: "../huruf/caveat.woff2", weight: "600 700", variable: "--huruf-tangan", preload: false, adjustFontFallback: false });

/* Ikon tab ditulis langsung di sini supaya browser tidak perlu mengambil berkas lagi */
const ikon =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#f7567c"/><g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 15.5v33" stroke="#fffae3"/><path d="M45 19.5L31.5 32 45 44.5" stroke="#fff"/></g></svg>',
  );

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: situs.judul,
  description: situs.deskripsi,
  applicationName: situs.nama,
  alternates: { canonical: "/" },
  verification: { google: "Kbfrq4H8UqepvzCv6itq-6j8QpmfrewB9VG_t4vPDOw" },
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  icons: { icon: { url: ikon, type: "image/svg+xml" } },
  openGraph: { url: "/", siteName: situs.nama, title: situs.judul, description: situs.deskripsi, locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fcfcfc" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${figtree.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
