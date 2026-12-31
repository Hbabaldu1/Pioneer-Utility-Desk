"use client";

import { PDFDocument } from "pdf-lib";
import { useEffect, useMemo, useState } from "react";
import { fitPageToImage, IMAGE_TO_PDF_LIMITS, isWithinPixelLimit, validateImageFiles } from "@/lib/image-to-pdf";

export function ImageToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");

  const previews = useMemo(
    () => files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [files],
  );

  useEffect(() => {
    return () => {
      previews.forEach(({ url }) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  useEffect(() => {
    return () => {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    };
  }, [downloadUrl]);

  function selectFiles(selected: FileList | null) {
    const next = Array.from(selected ?? []);
    const result = validateImageFiles(next);
    setDownloadUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return "";
    });
    if (!result.valid) {
      setFiles([]);
      setError(result.reason);
      return;
    }
    setFiles(next);
    setError("");
  }

  async function convert() {
    const validation = validateImageFiles(files);
    if (!validation.valid) {
      setError(validation.reason);
      return;
    }

    setWorking(true);
    setError("");
    try {
      const pdf = await PDFDocument.create();
      for (const file of files) {
        const bitmap = await createImageBitmap(file);
        const withinPixelLimit = isWithinPixelLimit(bitmap.width, bitmap.height);
        bitmap.close();
        if (!withinPixelLimit) {
          throw new Error(`Image exceeds the ${IMAGE_TO_PDF_LIMITS.maxPixelsPerImage.toLocaleString()} pixel limit.`);
        }
        const bytes = await file.arrayBuffer();
        const embedded = file.type === "image/png"
          ? await pdf.embedPng(bytes)
          : await pdf.embedJpg(bytes);
        const pageSize = fitPageToImage(embedded.width, embedded.height);
        const page = pdf.addPage([pageSize.width, pageSize.height]);
        page.drawImage(embedded, {
          x: 0,
          y: 0,
          width: pageSize.width,
          height: pageSize.height,
        });
      }

      const output = await pdf.save();
      const pdfBytes = new ArrayBuffer(output.byteLength);
      new Uint8Array(pdfBytes).set(output);
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setDownloadUrl((current) => {
        if (current) URL.revokeObjectURL(current);
        return url;
      });
    } catch {
      setError("The images could not be converted. Check the JPG/PNG format and image dimensions, then try again.");
    } finally {
      setWorking(false);
    }
  }

  return (
    <section className="mt-10 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
      <label htmlFor="image-files" className="block text-sm font-semibold">Choose images</label>
      <input
        id="image-files"
        type="file"
        accept="image/jpeg,image/png"
        multiple
        onChange={(event) => selectFiles(event.target.files)}
        className="mt-3 block w-full rounded-xl border border-[var(--border)] p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-[var(--background)] file:px-4 file:py-2 file:font-semibold"
      />

      {files.length > 0 ? (
        <>
          <div className="mt-6 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{files.length} image{files.length === 1 ? "" : "s"} selected</p>
            <button type="button" onClick={() => { setFiles([]); setError(""); setDownloadUrl(""); }} className="text-sm font-medium text-[var(--primary)] hover:underline">Clear</button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {previews.map(({ file, url }) => (
              <figure key={`${file.name}-${file.lastModified}-${file.size}`} className="overflow-hidden rounded-xl border border-[var(--border)]">
                {/* Local object URLs are used only for previews and never leave this browser. */}
                <img src={url} alt={file.name} className="h-32 w-full bg-[var(--background)] object-contain" />
                <figcaption className="truncate px-2 py-2 text-xs text-[var(--muted)]">{file.name}</figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-4 text-sm text-[var(--muted)]">No images selected yet.</p>
      )}

      {error ? <p role="alert" className="mt-5 text-sm text-red-600">{error}</p> : null}
      <button
        type="button"
        onClick={convert}
        disabled={files.length === 0 || working}
        className="mt-7 w-full rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {working ? "Creating PDF…" : "Convert to PDF"}
      </button>
      {downloadUrl ? (
        <a href={downloadUrl} download="pioneer-images.pdf" className="mt-4 inline-flex rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--background)]">
          Download PDF
        </a>
      ) : null}
    </section>
  );
}
