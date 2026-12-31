import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Pioneer Utility Desk",
    template: "%s | Pioneer Utility Desk",
  },
  description:
    "A practical digital workspace for PDF, image, OCR, invoice, receipt, and QR utilities.",
  applicationName: "Pioneer Utility Desk",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
