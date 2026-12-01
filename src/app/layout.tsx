import type { Metadata } from "next";
import { Geist, Geist_Mono, Special_Elite, Courier_Prime } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-special",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier",
});

export const metadata: Metadata = {
  title: "The Crimson Files | Murder Mystery Nights",
  description:
    "Book a seat at the city's most immersive murder-mystery dinner game. Examine dossiers, follow the red string, and unmask the killer.",
  keywords: ["murder mystery", "dinner game", "booking", "immersive theatre", "whodunit"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "The Crimson Files | Murder Mystery Nights",
    description: "One body. Six suspects. One night to unmask the killer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${specialElite.variable} ${courierPrime.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
