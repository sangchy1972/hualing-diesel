import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jiujiang Hualing — Diesel Fuel Injection Systems Manufacturer",
    template: "%s | Jiujiang Hualing",
  },
  description:
    "Professional manufacturer of diesel fuel pumps, fuel injection pumps, and components. Serving global markets with OEM-grade quality since 2020.",
  keywords:
    "diesel fuel pump, fuel injection pump, VE pump, OEM parts, Cummins, IVECO, New Holland, diesel engine parts",
  metadataBase: new URL("https://www.hualing-diesel.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Jiujiang Hualing",
    title: "Jiujiang Hualing — Diesel Fuel Injection Systems Manufacturer",
    description:
      "Professional manufacturer of diesel fuel pumps, fuel injection pumps, and components. Serving global markets with OEM-grade quality since 2020.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.hualing-diesel.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
