import { NextResponse } from "next/server";
import { fetchLumoraResponse, type LumoraProvider } from "@/services";

export async function POST(request: Request) {
  const body = await request.json();

  if (!body || typeof body.prompt !== "string" || !body.prompt.trim()) {
    return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
  }

  const provider = typeof body.provider === "string" ? (body.provider as LumoraProvider) : "auto";
  const result = await fetchLumoraResponse(body.prompt.trim(), provider);

  if (typeof result === "object" && result.error) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({ result });
}
