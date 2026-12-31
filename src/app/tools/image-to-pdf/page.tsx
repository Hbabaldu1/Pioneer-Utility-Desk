import type { Metadata } from "next";
import Link from "next/link";
import { ImageToPdf } from "./image-to-pdf";

export const metadata: Metadata = {
  title: "Image to PDF Converter",
  description: "Convert JPG and PNG images into a downloadable PDF directly in your browser.",
};

export default function ImageToPdfPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 sm:px-10">
      <Link href="/" className="text-sm font-semibold text-[var(--primary)] hover:underline">← Pioneer Utility Desk</Link>
      <section className="mt-12 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">Document utility</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Image to PDF</h1>
        <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
          Combine JPG and PNG images into one PDF. Your images are processed locally in this browser and are not uploaded to a server.
        </p>
      </section>
      <ImageToPdf />
      <p className="mt-8 text-xs leading-6 text-[var(--muted)]">
        Current limits: 20 images, 10 MB per image, 50 MB combined. Supported formats: JPG and PNG.
      </p>
    </main>
  );
}
