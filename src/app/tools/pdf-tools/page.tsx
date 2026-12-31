import type { Metadata } from "next";
import Link from "next/link";
import { PdfTools } from "./pdf-tools";

export const metadata: Metadata = {
  title: "PDF Merge & Split",
  description: "Merge multiple PDF files or extract selected pages into a new PDF, directly in your browser.",
};

export default function PdfToolsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 sm:px-10">
      <Link href="/" className="text-sm font-semibold text-[var(--primary)] hover:underline">← Pioneer Utility Desk</Link>
      <section className="mt-12 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">Document utility</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">PDF Merge & Split</h1>
        <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
          Combine PDF documents in your chosen order, or extract selected pages into a separate PDF. Your files stay in this browser.
        </p>
      </section>
      <PdfTools />
      <p className="mt-8 text-xs leading-6 text-[var(--muted)]">
        Limits: up to 10 files for merging, 20 MB per file, 50 MB combined, and 200 pages per operation. Encrypted or damaged PDFs may not be supported.
      </p>
    </main>
  );
}
