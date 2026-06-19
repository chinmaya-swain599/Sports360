import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Sports360 — Premium Wholesale Sports Equipment",
  description:
    "Sports360 is a leading wholesale sports brand supplying premium cricket kits, football gear, gym accessories, jerseys, basketball, volleyball and more.",
  keywords: "sports equipment, wholesale sports, cricket kits, football kits, gym accessories, sports360",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        style={{
          backgroundColor: "#0f0f0f",
          color: "#ffffff",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          margin: 0,
          fontFamily: "'Inter', sans-serif",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
