import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Path Yoga Center | Movement, Breath & Recovery in Canggu",
  description:
    "Daily yoga, breathwork, recovery, workshops and teacher training in Pererenan, Canggu, Bali.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
