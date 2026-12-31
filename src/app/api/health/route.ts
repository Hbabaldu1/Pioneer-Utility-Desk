import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getHealthStatus } from "@/lib/health";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      { status: getHealthStatus(true), service: "pioneer-utility-desk" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { status: getHealthStatus(false), service: "pioneer-utility-desk" },
      { status: 503 },
    );
  }
}
