import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Facelift Interiors",
  description: "Bangalore's Premier Interior Studio — Quick Delivery, Complete Customisation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
