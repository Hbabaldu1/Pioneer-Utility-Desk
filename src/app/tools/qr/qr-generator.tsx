"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export function QrGenerator() {
  const [value, setValue] = useState("");
  const [size, setSize] = useState("320");
  const [submittedValue, setSubmittedValue] = useState("");
  const [error, setError] = useState("");
  const imageUrl = useMemo(() => {
    if (!submittedValue) return "";
    const params = new URLSearchParams({ text: submittedValue, size });
    return `/api/tools/qr?${params.toString()}`;
  }, [submittedValue, size]);

  function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = value.trim();
    if (!normalized) {
      setError("Enter text or a URL to continue.");
      setSubmittedValue("");
      return;
    }
    if (normalized.length > 2_000) {
      setError("Input must be 2,000 characters or fewer.");
      setSubmittedValue("");
      return;
    }
    setError("");
    setSubmittedValue(normalized);
  }

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <form onSubmit={generate} className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8">
        <label htmlFor="qr-value" className="block text-sm font-semibold">Website URL or text</label>
        <textarea
          id="qr-value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://example.com"
          rows={5}
          maxLength={2_000}
          required
          className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-white p-4 text-sm outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-blue-100"
        />
        <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
          <span>Links, contact details, or plain text</span>
          <span>{value.length}/2,000</span>
        </div>
        <label htmlFor="qr-size" className="mt-6 block text-sm font-semibold">Image size</label>
        <select id="qr-size" value={size} onChange={(event) => setSize(event.target.value)} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-white p-3 text-sm">
          <option value="256">Small — 256 px</option>
          <option value="320">Standard — 320 px</option>
          <option value="512">Large — 512 px</option>
          <option value="768">Extra large — 768 px</option>
        </select>
        {error ? <p role="alert" className="mt-4 text-sm text-red-600">{error}</p> : null}
        <button type="submit" className="mt-7 w-full rounded-xl bg-[var(--primary)] px-5 py-3 font-semibold text-white transition hover:opacity-90">
          Generate QR code
        </button>
      </form>

      <section aria-live="polite" className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-white p-6 text-center shadow-sm sm:p-8">
        {imageUrl ? (
          <>
            <div className="rounded-2xl border border-[var(--border)] bg-white p-3">
              {/* The endpoint returns a generated SVG image, not user-supplied markup. */}
              <Image unoptimized src={imageUrl} alt="Generated QR code" width={320} height={320} className="h-auto w-full max-w-64" />
            </div>
            <p className="mt-4 max-w-full break-all text-xs text-[var(--muted)]">{submittedValue}</p>
            <a href={`/api/tools/qr?${new URLSearchParams({ text: submittedValue, size, download: "1" }).toString()}`} className="mt-5 inline-flex rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold hover:bg-[var(--background)]">
              Download SVG
            </a>
          </>
        ) : (
          <>
            <span className="grid size-16 place-items-center rounded-2xl bg-[var(--background)] text-[var(--muted)]">QR</span>
            <h2 className="mt-4 font-semibold">Your QR code appears here</h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-[var(--muted)]">Enter a link or text, then select Generate QR code.</p>
          </>
        )}
      </section>
    </div>
  );
}
