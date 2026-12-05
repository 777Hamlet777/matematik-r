
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Geist, Geist_Mono } from "next/font/google";

import Nav_menu from "./navigation/navigation";
import "./globals.css";
import Footer from "@/app/footer/footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Հավանականություն և վիճակագրություն",
  description: "Կրթական կայք",
  icons: {
    icon: "/imges/85c8003e-9893-4277-8f21-8af59dbea614.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="hy"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <Nav_menu />

        <main>
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
