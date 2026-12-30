import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Behavioral Anomaly Detector",
  description: "Educational timing-pattern lab for WAX account activity. Scores are soft signals, not labels.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white">{children}</body>
    </html>
  );
}
