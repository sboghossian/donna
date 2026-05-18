import { NextRequest, NextResponse } from "next/server";
import { draft, type DraftRequest } from "@/lib/draft";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: DraftRequest;
  try {
    body = (await req.json()) as DraftRequest;
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  if (
    !body.pleadingType ||
    !body.inputs?.petitionerName ||
    !body.inputs?.respondentName ||
    !body.inputs?.county
  ) {
    return NextResponse.json(
      {
        error:
          "pleadingType, inputs.petitionerName, inputs.respondentName, and inputs.county are required",
      },
      { status: 400 },
    );
  }
  const result = await draft(body);
  return NextResponse.json(result);
}
