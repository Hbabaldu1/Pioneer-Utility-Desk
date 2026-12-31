import type { Metadata } from "next";
import Link from "next/link";
import { QrCode } from "lucide-react";
import { QrGenerator } from "./qr-generator";

export const metadata: Metadata = {
  title: "QR Code Generator",
  description: "Generate and download QR codes for links and text. No account required.",
};

export default function QrToolPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 sm:px-10">
      <Link href="/" className="text-sm font-semibold text-[var(--primary)] hover:underline">
        ← Pioneer Utility Desk
      </Link>
      <header className="mt-10 max-w-2xl">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-[var(--primary)]">
          <QrCode size={24} />
        </span>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Free utility</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">QR Code Generator</h1>
        <p className="mt-3 leading-7 text-[var(--muted)]">
          Turn a website link or plain text into a downloadable QR code. Your input is processed to create the image and is not saved by this tool.
        </p>
      </header>
      <QrGenerator />
    </main>
  );
}
