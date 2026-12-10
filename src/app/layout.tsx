import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Short-Circuit | NIT Rourkela",
  description:
    "Official electronics and hardware systems club of NIT Rourkela — building from circuit to silicon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#040c18] text-[#f4f7fa] antialiased selection:bg-[#7BC4FA]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
