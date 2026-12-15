import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const MAX_TIMESTAMP_DRIFT_SEC = 300;

/**
 * Verify FlowAPI's HMAC-SHA256 webhook signature:
 *   FlowAPI-Webhook-Signature: v1=<base64(HMAC-SHA256(secret, timestamp + "." + id + "." + rawBody))>
 *
 * Docs: https://useflowapi.com/docs/webhooks
 */
export function verifyFlowApiWebhook(
  secret: string,
  headers: Headers,
  rawBody: string
): boolean {
  const id = headers.get("FlowAPI-Webhook-Id") ?? "";
  const ts = headers.get("FlowAPI-Webhook-Timestamp") ?? "";
  const sig = headers.get("FlowAPI-Webhook-Signature") ?? "";

  if (!id || !ts || !sig) return false;

  const tsNum = Number(ts);
  if (!Number.isFinite(tsNum)) return false;

  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - tsNum) > MAX_TIMESTAMP_DRIFT_SEC) return false;

  const expected = `v1=${createHmac("sha256", secret)
    .update(`${ts}.${id}.${rawBody}`)
    .digest("base64")}`;

  return sig
    .split(/\s+/)
    .some(
      (candidate) =>
        candidate.length === expected.length &&
        timingSafeEqual(Buffer.from(candidate), Buffer.from(expected))
    );
}

/**
 * POST /api/flowapi/webhook
 *
 * Receives terminal FlowAPI job events:
 *   - job.succeeded
 *   - job.failed      (100% refunded automatically to FlowAPI balance)
 *   - job.cancelled   (100% refunded automatically to FlowAPI balance)
 */
export async function POST(req: NextRequest) {
  const secret = process.env.FLOWAPI_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "FLOWAPI_WEBHOOK_SECRET is not configured" },
      { status: 500 }
    );
  }

  // Always read the raw request body BEFORE JSON.parse so the HMAC matches
  const rawBody = await req.text();

  if (!verifyFlowApiWebhook(secret, req.headers, rawBody)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const deliveryId = req.headers.get("FlowAPI-Webhook-Id")!;
  const event = JSON.parse(rawBody) as {
    type: "job.succeeded" | "job.failed" | "job.cancelled";
    created_at: number;
    data: {
      id: string;
      status: string;
      result?: { files?: { url: string; content_type?: string }[] };
      error?: { code?: string; message?: string };
    };
  };

  // Deduplicate by deliveryId (whd_...) in your database because FlowAPI
  // retries non-2xx responses with exponential backoff for up to 24 hours.
  switch (event.type) {
    case "job.succeeded":
      console.log("[flowapi] job succeeded", {
        deliveryId,
        jobId: event.data.id,
        files: event.data.result?.files?.length ?? 0,
      });
      break;
    case "job.failed":
    case "job.cancelled":
      console.log("[flowapi] job terminal (auto-refunded)", {
        deliveryId,
        type: event.type,
        jobId: event.data.id,
      });
      break;
  }

  return NextResponse.json({ received: true });
}
