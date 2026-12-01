import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KING HOLDING | Long-term Capital",
  description: "A private investment holding company focused on long-term value creation."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
