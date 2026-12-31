import QRCode from "qrcode";
import { NextRequest, NextResponse } from "next/server";
import { parseQrSize, validateQrText } from "@/lib/qr";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const text = params.get("text") ?? "";
  const validationError = validateQrText(text);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const svg = await QRCode.toString(text.trim(), {
      type: "svg",
      width: parseQrSize(params.get("size")),
      margin: 2,
      errorCorrectionLevel: "M",
    });
    const headers = new Headers({
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
    });

    if (params.get("download") === "1") {
      headers.set("Content-Disposition", 'attachment; filename="pioneer-qr-code.svg"');
    }

    return new NextResponse(svg, { status: 200, headers });
  } catch {
    return NextResponse.json(
      { error: "The QR code could not be generated. Check the input and try again." },
      { status: 422 },
    );
  }
}
