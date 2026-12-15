import { NextRequest, NextResponse } from "next/server";

const FLOWAPI_BASE = "https://useflowapi.com/v1";

interface GenerateBody {
  orderId: string;
  model: string;
  prompt: string;
  parameters?: Record<string, unknown>;
  webhookUrl?: string;
  quoteOnly?: boolean;
}

/**
 * POST /api/flowapi/generate
 *
 * Server-side proxy that keeps FLOWAPI_KEY off the browser, optionally returns a
 * $0 pre-flight quote, and derives a deterministic Idempotency-Key from orderId
 * so client retries never double-charge.
 */
export async function POST(req: NextRequest) {
  const apiKey = process.env.FLOWAPI_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "FLOWAPI_KEY is not configured" },
      { status: 500 }
    );
  }

  let body: GenerateBody;
  try {
    body = (await req.json()) as GenerateBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.orderId || !body.model || !body.prompt) {
    return NextResponse.json(
      { error: "orderId, model, and prompt are required" },
      { status: 400 }
    );
  }

  const payload: Record<string, unknown> = {
    model: body.model,
    input: { type: "text", prompt: body.prompt },
    parameters: body.parameters ?? {},
  };

  if (body.quoteOnly) {
    const quoteRes = await fetch(`${FLOWAPI_BASE}/quotes`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: body.model,
        parameters: body.parameters ?? {},
      }),
    });
    const quoteData = await quoteRes.json();
    return NextResponse.json(quoteData, { status: quoteRes.status });
  }

  const webhookUrl = body.webhookUrl ?? process.env.FLOWAPI_WEBHOOK_URL;
  if (webhookUrl) {
    payload.webhook_url = webhookUrl;
  }

  // Deterministic Idempotency-Key tied to your domain record (max 255 ASCII chars)
  const idempotencyKey = `gen-${body.orderId}`.slice(0, 255);

  const upstream = await fetch(`${FLOWAPI_BASE}/generations`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await upstream.json();
  return NextResponse.json(data, { status: upstream.status });
}
