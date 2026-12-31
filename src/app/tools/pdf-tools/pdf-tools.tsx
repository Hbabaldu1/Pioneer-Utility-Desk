"use client";

import { PDFDocument } from "pdf-lib";
import { useEffect, useState } from "react";
import { PDF_TOOL_LIMITS, parsePageRanges, validatePdfFiles } from "@/lib/pdf-tools";

type Mode = "merge" | "split";

export function PdfTools() {
  const [mode, setMode] = useState<Mode>("merge");
  const [files, setFiles] = useState<File[]>([]);
  const [pageRange, setPageRange] = useState("1");
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");

  useEffect(() => () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  }, [downloadUrl]);

  function clearOutput() {
    setDownloadUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return "";
    });
  }

  function selectMode(nextMode: Mode) {
    setMode(nextMode);
    setFiles([]);
    setPageCount(null);
    setPageRange("1");
    setError("");
    clearOutput();
  }

  async function selectFiles(selection: FileList | null) {
    const selected = Array.from(selection ?? []);
    const validation = validatePdfFiles(selected, mode);
    clearOutput();
    setPageCount(null);
    if (!validation.valid) {
      setFiles([]);
      setError(validation.reason);
      return;
    }
    setFiles(selected);
    setError("");
    if (mode === "split") {
      try {
        const bytes = await selected[0].arrayBuffer();
        const signature = new TextDecoder().decode(bytes.slice(0, 5));
        if (signature !== "%PDF-") throw new Error("This file does not have a valid PDF signature.");
        const document = await PDFDocument.load(bytes);
        if (document.getPageCount() > PDF_TOOL_LIMITS.maxPages) {
          throw new Error(`This tool supports up to ${PDF_TOOL_LIMITS.maxPages} pages per operation.`);
        }
        setPageCount(document.getPageCount());
        setPageRange(`1-${document.getPageCount()}`);
      } catch (caught) {
        setFiles([]);
        setError(caught instanceof Error ? caught.message : "The PDF could not be opened.");
      }
    }
  }

  async function processPdfs() {
    const validation = validatePdfFiles(files, mode);
    if (!validation.valid) {
      setError(validation.reason);
      return;
    }
    setWorking(true);
    setError("");
    clearOutput();
    try {
      const output = await PDFDocument.create();
      if (mode === "merge") {
        let totalPages = 0;
        for (const file of files) {
          const bytes = await file.arrayBuffer();
          if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
            throw new Error(`"${file.name}" is not a valid PDF file.`);
          }
          const source = await PDFDocument.load(bytes);
          totalPages += source.getPageCount();
          if (totalPages > PDF_TOOL_LIMITS.maxPages) {
            throw new Error(`The merged document cannot exceed ${PDF_TOOL_LIMITS.maxPages} pages.`);
          }
          const pages = await output.copyPages(source, source.getPageIndices());
          pages.forEach((page) => output.addPage(page));
        }
      } else {
        const bytes = await files[0].arrayBuffer();
        if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
          throw new Error("This file does not have a valid PDF signature.");
        }
        const source = await PDFDocument.load(bytes);
        const count = source.getPageCount();
        if (count > PDF_TOOL_LIMITS.maxPages) {
          throw new Error(`This tool supports up to ${PDF_TOOL_LIMITS.maxPages} pages per operation.`);
        }
        const indexes = parsePageRanges(pageRange, count);
        const pages = await output.copyPages(source, indexes);
        pages.forEach((page) => output.addPage(page));
      }

      const bytes = await output.save();
      const pdfBytes = new ArrayBuffer(bytes.byteLength);
      new Uint8Array(pdfBytes).set(bytes);
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      setDownloadUrl(URL.createObjectURL(blob));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The PDF operation failed. Check the files and try again.");
    } finally {
      setWorking(false);
    }
  }

  return (
    <section className="mt-10 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap gap-2" aria-label="PDF operation">
        <button type="button" onClick={() => selectMode("merge")} aria-pressed={mode === "merge"} className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${mode === "merge" ? "bg-[var(--primary)] text-white" : "border border-[var(--border)] text-[var(--muted)]"}`}>Merge PDFs</button>
        <button type="button" onClick={() => selectMode("split")} aria-pressed={mode === "split"} className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${mode === "split" ? "bg-[var(--primary)] text-white" : "border border-[var(--border)] text-[var(--muted)]"}`}>Extract pages</button>
      </div>

      <label htmlFor="pdf-files" className="mt-7 block text-sm font-semibold">
        {mode === "merge" ? "Choose two or more PDF files (selection order is preserved)" : "Choose one PDF file"}
      </label>
      <input id="pdf-files" type="file" accept="application/pdf,.pdf" multiple={mode === "merge"} onChange={(event) => void selectFiles(event.target.files)} className="mt-3 block w-full rounded-xl border border-[var(--border)] p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-[var(--background)] file:px-4 file:py-2 file:font-semibold" />

      {files.length > 0 ? <p className="mt-4 text-sm text-[var(--muted)]">{files.length} PDF{files.length === 1 ? "" : "s"} selected · {(files.reduce((sum, file) => sum + file.size, 0) / (1024 * 1024)).toFixed(1)} MB</p> : null}

      {mode === "split" && pageCount !== null ? (
        <div className="mt-6">
          <label htmlFor="page-range" className="block text-sm font-semibold">Pages to extract (1–{pageCount})</label>
          <input id="page-range" value={pageRange} onChange={(event) => setPageRange(event.target.value)} placeholder="Example: 1-3, 5, 8-10" className="mt-2 w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm" />
          <p className="mt-2 text-xs text-[var(--muted)]">Use commas for separate pages and hyphens for ranges. The selected pages become one new PDF.</p>
        </div>
      ) : null}

      {error ? <p role="alert" className="mt-5 text-sm text-red-600">{error}</p> : null}
      <div className="mt-7 flex flex-wrap gap-3">
        <button type="button" onClick={() => void processPdfs()} disabled={files.length === 0 || working || (mode === "split" && pageCount === null)} className="rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
          {working ? "Processing…" : mode === "merge" ? "Merge PDFs" : "Extract selected pages"}
        </button>
        {files.length > 0 ? <button type="button" onClick={() => { setFiles([]); setPageCount(null); setError(""); clearOutput(); }} className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--muted)]">Clear</button> : null}
      </div>
      {downloadUrl ? <a href={downloadUrl} download={mode === "merge" ? "pioneer-merged.pdf" : "pioneer-extracted-pages.pdf"} className="mt-4 inline-flex rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--background)]">Download PDF</a> : null}
      <p className="mt-6 text-xs leading-5 text-[var(--muted)]">Files are read and processed locally in your browser. Pioneer Utility Desk does not upload or store these PDFs.</p>
    </section>
  );
}
