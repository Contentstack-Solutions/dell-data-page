import { Geist, Geist_Mono } from "next/font/google";
import { layoutCopy } from "@/lib/localeTexts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: layoutCopy.title,
  description: layoutCopy.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-zinc-900`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
