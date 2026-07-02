import { NextResponse } from "next/server";
import { getProviderStatus } from "@/services";

export async function GET() {
  const status = getProviderStatus();
  return NextResponse.json({ status });
}
