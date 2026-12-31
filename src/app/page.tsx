import Link from "next/link";
import { ArrowRight, FileText, Image, ScanText, QrCode, Receipt, Layers3 } from "lucide-react";

const tools = [
  { name: "PDF Merge & Split", description: "Combine PDF files or extract selected pages.", icon: FileText, status: "Available now" },
  { name: "Image to PDF", description: "Turn images into a clean PDF document.", icon: Image, status: "Available now" },
  { name: "OCR & text extraction", description: "Extract readable text from supported files.", icon: ScanText, status: "Coming in the MVP" },
  { name: "Invoice & receipts", description: "Create professional, printable business documents.", icon: Receipt, status: "Coming in the MVP" },
  { name: "QR code generator", description: "Create QR codes for links and text.", icon: QrCode, status: "Available now" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 sm:px-10">
      <header className="flex items-center justify-between border-b border-[var(--border)] pb-6">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid size-10 place-items-center rounded-xl bg-[var(--primary)] text-white"><Layers3 size={21} /></span>
          <span>Pioneer <span className="text-[var(--primary)]">Utility Desk</span></span>
        </Link>
        <span className="rounded-full border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--muted)]">Early development</span>
      </header>

      <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">One desk. Everyday digital tasks.</p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Get your digital work done, <span className="text-[var(--primary)]">without the friction.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
            A focused workspace for documents, images, text extraction, business paperwork, and QR codes. Useful tools first; optional Pi-powered premium access later.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#tools" className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-sm transition hover:opacity-90">
              Explore tools <ArrowRight size={17} />
            </a>
            <Link href="/tools/image-to-pdf" className="rounded-xl border border-[var(--border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--background)]">Try Image to PDF</Link>
            <span className="text-sm text-[var(--muted)]">Free core utilities planned</span>
          </div>
        </div>
        <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 flex items-center justify-between">
            <div><p className="text-sm text-[var(--muted)]">Your workspace</p><h2 className="mt-1 text-xl font-semibold">Tools coming online</h2></div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[var(--primary)]">MVP build</span>
          </div>
          <div className="space-y-4">
            {tools.slice(0, 4).map(({ name, icon: Icon, status }) => (
              <div key={name} className="flex items-center gap-4 rounded-2xl bg-[var(--background)] p-4">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-[var(--primary)]"><Icon size={20} /></span>
                <div className="min-w-0 flex-1"><p className="font-semibold">{name}</p><p className="mt-1 text-xs text-[var(--muted)]">{status}</p></div>
                <ArrowRight size={16} className="text-[var(--muted)]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="border-t border-[var(--border)] py-12">
        <div className="mb-7"><p className="text-sm font-semibold uppercase tracking-wider text-[var(--primary)]">The utility suite</p><h2 className="mt-2 text-2xl font-bold tracking-tight">Built around real everyday needs</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ name, description, icon: Icon, status }) => (
            <article key={name} className="rounded-2xl border border-[var(--border)] bg-white p-5">
              <Icon size={22} className="text-[var(--primary)]" />
              <h3 className="mt-4 font-semibold">{name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-[var(--muted)]">{description}</p>
              {name === "PDF Merge & Split" ? <Link href="/tools/pdf-tools" className="mt-4 inline-flex text-xs font-semibold text-[var(--primary)] hover:underline">Open tool →</Link> : name === "Image to PDF" ? <Link href="/tools/image-to-pdf" className="mt-4 inline-flex text-xs font-semibold text-[var(--primary)] hover:underline">Open tool →</Link> : name === "QR code generator" ? <Link href="/tools/qr" className="mt-4 inline-flex text-xs font-semibold text-[var(--primary)] hover:underline">Open tool →</Link> : <p className="mt-4 text-xs font-medium text-[var(--primary)]">{status}</p>}
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[var(--border)] py-6 text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} Pioneer Utility Desk. Built for practical digital work.
      </footer>
    </main>
  );
}
