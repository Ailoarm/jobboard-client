import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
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
    default: "JobBoard — Temukan Pekerjaan Impianmu",
    template: "%s | JobBoard",
  },
  description: "Platform lowongan kerja terpercaya. Temukan ribuan lowongan dari perusahaan terbaik atau rekrut kandidat terbaik untuk tim kamu.",
  keywords: ["lowongan kerja", "job board", "karir", "rekrutmen", "pekerjaan"],
  openGraph: {
    title: "JobBoard — Temukan Pekerjaan Impianmu",
    description: "Platform lowongan kerja terpercaya untuk pencari kerja dan perusahaan.",
    type: "website",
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
      <body className="min-h-full flex flex-col">
          {children}
          <Toaster richColors position="top-right" />
        </body>
    </html>
  );
}
