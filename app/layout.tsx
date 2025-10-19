import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Vijay Talsangi | Full Stack Developer",
  description: "Portfolio of Vijay Talsangi, a passionate Full Stack Developer creating modern and scalable web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "min-h-screen bg-black font-sans antialiased",
          inter.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
