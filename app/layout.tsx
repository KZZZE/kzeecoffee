import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kze Coffe - Kopi yang Bikin Ketagihan",
  description: "Kopi Arabica premium, dikirim 24/7 dengan cara yang ramah lingkungan. Setiap gelas itu perjalanan yang worth it banget!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

