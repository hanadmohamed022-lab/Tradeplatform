import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuuqBridge – B2B Trade Marketplace",
  description: "Connect buyers and suppliers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
