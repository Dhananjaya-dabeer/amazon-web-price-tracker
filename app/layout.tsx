import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotest = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
export const metadata: Metadata = {
  title: "AWPCT - Track and Save on Product Prices",
  description:
    "Effortlessly track product prices and save money every time you shop online.",
  keywords: [
    "price tracker",
    "online shopping",
    "save money",
    "product deals",
    "AWPCT",
    "amazon",
    "website",
    "price",
    "tracker",
  ],
  authors: [{ name: "Dhananjaya Dabeer" }],
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}  antialiased`}>
        <main className="max-w-10xl">
          <Navbar />
          {children}
        </main>
      </body>
    </html>
  );
}
