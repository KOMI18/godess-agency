import type { Metadata } from "next";
import { Cormorant_Garamond, Archivo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  style: ["normal", "italic"],
  weight: ["400", "600", "700"],
});

const inter = Archivo({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "GODDESS | Agence de Personal Branding d'Élite",
  description: "Nous façonnons l'image, vous construisez l'histoire. Accompagnement exclusif pour leaders et dirigeants panafricains.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable} antialiased scroll-smooth`}>
      <body className="bg-gd-black text-gd-platinum font-sans selection:bg-gd-bronze selection:text-gd-black">
      <Navbar/>
        {children}
      <Footer />
      </body>
    </html>
  );
}