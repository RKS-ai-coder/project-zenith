import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Short-Circuit | NIT Rourkela",
  description:
    "Official website of Short-Circuit Club of NIT Rourkela.",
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