import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { DONNA_INTAKE_PERSONA } from "@/lib/donna-persona";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IntakeMessage {
  role: "user" | "assistant";
  content: string;
}

interface IntakeBody {
  messages: IntakeMessage[];
}

const MODEL = "claude-sonnet-4-6";

export async function POST(req: NextRequest) {
  let body: IntakeBody;
  try {
    body = (await req.json()) as IntakeBody;
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  if (!body.messages || body.messages.length === 0) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return NextResponse.json({
      reply:
        "Donna is offline (no API key configured). Set ANTHROPIC_API_KEY to enable intake chat. You can still draft pleadings from the matter page — that flow uses templates with optional Claude polish.",
      offline: true,
    });
  }

  const client = new Anthropic({ apiKey: key });
  try {
    const resp = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: DONNA_INTAKE_PERSONA,
      messages: body.messages,
    });
    const reply = resp.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();
    return NextResponse.json({ reply, offline: false });
  } catch (err) {
    logger.error("intake failed", { err: String(err) });
    return NextResponse.json(
      { error: "intake step failed", detail: String(err) },
      { status: 500 },
    );
  }
}
