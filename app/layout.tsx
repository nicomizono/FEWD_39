import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LabQC — Compliance, captured by the lab itself",
  description:
    "LabQC connects to your analyzers, LIS, and fridge sensors so compliance evidence is captured automatically, not typed in after the work is done.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
