import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenLoop | Smart Waste Collection",
  description: "Request waste collection and support responsible recycling.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
