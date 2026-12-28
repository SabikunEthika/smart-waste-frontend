import type { Metadata } from "next";
import "./globals.css";
import Chatbot from "../components/chatbot";

export const metadata: Metadata = {
  title: "GreenLoop | Smart Waste Collection",
  description: "Request waste collection and support responsible recycling.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<Chatbot /></body>
    </html>
  );
}
