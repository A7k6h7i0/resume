import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RScard — Material Design Resume & CV",
  description:
    "A modern Material Design resume, CV and portfolio vCard theme built with Next.js, React, Tailwind CSS and Framer Motion.",
  keywords: [
    "resume",
    "cv",
    "vcard",
    "portfolio",
    "material design",
    "personal website",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
