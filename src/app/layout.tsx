import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SiteEffects } from "@/components/ui/SiteEffects";
import { profile } from "@/data/profile";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${profile.name} | Developer Portfolio`,
  description: "Portfolio for Kavya Katal: open-source contributor, full-stack developer, AI/ML explorer, and systems builder."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <div className="noise" />
        <Navbar />
        <SiteEffects />
        {children}
        <Footer />
      </body>
    </html>
  );
}
