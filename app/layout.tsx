import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KING LONG | Investment Portfolio",
  description: "KING LONG investment portfolio, holdings allocation, and performance information."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
